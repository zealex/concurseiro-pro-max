/**
 * Gera os arquivos de questões de prova reais (todas as matérias) a partir das transcrições revisadas.
 *
 *   npx tsx scripts/provas-medicina/emitir.ts
 *
 * Entrada, por prova (formato em `TranscricaoProva`, abaixo):
 *   - `.cache/provas-medicina/<id>/questoes.json`: conhecimentos específicos (medicina, SUS, ética…);
 *   - `.cache/provas-medicina/<id>/questoes-gerais.json`: as demais seções (Português, RLM, Informática,
 *     legislação, conhecimentos gerais…), com os textos de apoio em `textos`.
 * Saída:
 *   - `src/data/conteudo/bancos/<disciplina>/questoes-prova.ts` (+ partes `questoes-prova-NN.ts`);
 *   - `src/data/conteudo/bancos/<disciplina>/textos-prova.ts`: textos de apoio usados pelas questões;
 *   - `scripts/provas-medicina/ids.json`: id permanente de cada questão (prova#número → id);
 *   - `docs/provas-medicina-catalogo.md`: provas usadas, questões aproveitadas, descartes e pendentes.
 *
 * Descartadas: anuladas, dependentes de imagem, desatualizadas, fora do escopo e duplicatas
 * (mesmo enunciado em outra prova: fica a mais recente).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { BANCAS } from '../../src/data/bancas';
import { conferirCalculo, DISCIPLINAS_DE_LEI } from '../../src/data/conteudo/validar';
import { DISCIPLINAS } from '../../src/data/eixos';
import type { QuestaoTreino } from '../../src/data/types';
import { montarTrechos, type OpcoesTrecho, type Trecho } from './trechos';

export type MotivoDescarte = 'anulada' | 'imagem' | 'desatualizada' | 'fora-do-escopo' | 'duplicada' | 'ilegivel' | 'gabarito-contestado';

export interface QuestaoTranscrita {
  numero: number;
  formato: 'multipla' | 'certo-errado';
  enunciado: string;
  alternativas?: string[];
  /** "A"–"E" (múltipla), "C"/"E" (certo-errado) ou "ANULADA". */
  gabarito: string;
  temaId?: string;
  dificuldade?: 1 | 2 | 3;
  comentario?: string;
  fundamento?: string;
  /** Id de um texto de apoio em `textos` da mesma transcrição ("T1"). */
  textoId?: string;
  /** Expressão aritmética que recalcula a resposta das questões de conta ("1500*1.02**3"). */
  verificar?: string;
  descarte?: MotivoDescarte;
  motivo?: string;
}

export interface TextoTranscrito {
  id: string;
  titulo?: string;
  autoria?: string;
  fonte?: string;
  /** Texto digitado. Para textos longos, prefira `trechos` (copiados do caderno por script). */
  texto: string;
  trechos?: Trecho[];
  quebras?: OpcoesTrecho['quebras'];
  substituir?: OpcoesTrecho['substituir'];
}

export interface CabecalhoProva {
  id: string;
  banca: string;
  orgao: string;
  cargo: string;
  ano: number;
  estilo?: string;
  fonte?: string;
  gabaritoPreliminar?: boolean;
  /** Arquivo de gabarito usado (ex.: "03-gabarito-candidato.txt"). */
  gabaritoArquivo?: string;
}

export interface TranscricaoProva {
  prova: CabecalhoProva;
  textos?: TextoTranscrito[];
  questoes: QuestaoTranscrita[];
}

/** Questão já com a parte da prova de onde veio. */
interface QuestaoLida extends QuestaoTranscrita {
  parte: 'especifica' | 'geral';
  texto?: TextoTranscrito;
}

interface ProvaLida {
  prova: CabecalhoProva;
  questoes: QuestaoLida[];
}

export const CACHE = join('.cache', 'provas-medicina');
const BANCOS = join('src', 'data', 'conteudo', 'bancos');
const ARQ_IDS = join('scripts', 'provas-medicina', 'ids.json');
const CATALOGO = join('docs', 'provas-medicina-catalogo.md');
const POR_ARQUIVO = 120;
/** Texto de apoio menor que isso vai junto do enunciado (o validador exige ≥ 300 num TextoBase). */
const MIN_TEXTO_BASE = 300;

export const TEMA_DISCIPLINA = new Map(DISCIPLINAS.flatMap((d) => d.temas.map((t) => [t.id, d.id] as const)));
const ESTILOS = new Set(BANCAS.map((b) => b.id));
/** Só aritmética: dígitos, operadores, parênteses e funções de Math. */
export const RE_VERIFICAR = /^(?:[\d\s.+\-*/%(),]|Math\.(?:sqrt|pow|round|floor|ceil|abs|max|min|log|log10|exp|PI))+$/;

/** Campos do cabeçalho que precisam ser iguais nos dois arquivos da mesma prova. */
const CAMPOS_CABECALHO = ['id', 'banca', 'orgao', 'cargo', 'ano', 'gabaritoPreliminar'] as const;

export function lerJson(arq: string): TranscricaoProva | null {
  return existsSync(arq) ? (JSON.parse(readFileSync(arq, 'utf8')) as TranscricaoProva) : null;
}

/** Junta específicas e gerais de uma pasta. Lança erro em conflito de número ou de cabeçalho. */
export function lerProva(pasta: string): ProvaLida | null {
  const esp = lerJson(join(pasta, 'questoes.json'));
  const ger = lerJson(join(pasta, 'questoes-gerais.json'));
  const base = esp ?? ger;
  if (!base) return null;
  if (esp && ger) {
    for (const c of CAMPOS_CABECALHO) {
      if ((esp.prova[c] ?? null) !== (ger.prova[c] ?? null)) {
        throw new Error(`${pasta}: cabeçalho diverge entre questoes.json e questoes-gerais.json no campo "${c}"`);
      }
    }
  }
  const textos = new Map(
    (ger?.textos ?? []).map((t) => {
      if (t.texto?.trim() || !t.trechos?.length) return [t.id, t];
      try {
        return [t.id, { ...t, texto: montarTrechos(pasta, t.trechos, t) }];
      } catch (e) {
        throw new Error(`${pasta}: texto ${t.id}: ${(e as Error).message}`);
      }
    }),
  );
  const questoes: QuestaoLida[] = [];
  const numeros = new Set<number>();
  for (const [parte, t] of [['especifica', esp], ['geral', ger]] as const) {
    for (const q of t?.questoes ?? []) {
      if (numeros.has(q.numero)) throw new Error(`${pasta}: questão ${q.numero} aparece duas vezes`);
      numeros.add(q.numero);
      questoes.push({ ...q, parte, texto: q.textoId ? textos.get(q.textoId) : undefined });
    }
  }
  return { prova: { ...base.prova, ...(esp ? esp.prova : {}) }, questoes };
}

function lerTranscricoes(): ProvaLida[] {
  if (!existsSync(CACHE)) return [];
  const out: ProvaLida[] = [];
  for (const id of readdirSync(CACHE)) {
    const p = lerProva(join(CACHE, id));
    if (p) out.push(p);
  }
  return out.sort((a, b) => b.prova.ano - a.prova.ano || a.prova.id.localeCompare(b.prova.id));
}

function normalizar(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

function chaveTexto(q: QuestaoLida): string {
  // Texto inteiro: itens do Cebraspe que dividem o mesmo caso clínico têm início igual e não podem colidir.
  // O texto de apoio entra na chave: "De acordo com o texto…" com alternativas iguais pode valer para textos diferentes.
  return normalizar(`${q.texto?.texto ?? ''} ${q.enunciado} ${(q.alternativas ?? []).join(' ')}`);
}

function str(s: string): string {
  return `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, '\\n')}'`;
}

interface QuestaoFinal {
  id: string;
  disciplinaId: string;
  q: QuestaoLida;
  prova: CabecalhoProva;
  /** Id do TextoBase emitido, quando o texto de apoio é longo. */
  textoBaseId?: string;
}

function enunciadoFinal(q: QuestaoLida): string {
  const t = q.texto;
  if (!t || t.texto.trim().length >= MIN_TEXTO_BASE) return q.enunciado.trim();
  const cab = [t.titulo, t.autoria && t.fonte ? `${t.autoria} (${t.fonte})` : (t.autoria ?? t.fonte)].filter(Boolean).join(' — ');
  return `${t.texto.trim()}${cab ? `\n(${cab})` : ''}\n\n${q.enunciado.trim()}`;
}

function tsQuestao(f: QuestaoFinal): string {
  const { q, prova } = f;
  const linhas = ['  {', `    id: ${str(f.id)},`, `    temaId: ${str(q.temaId!)},`, `    formato: ${str(q.formato)},`];
  if (prova.estilo && ESTILOS.has(prova.estilo)) linhas.push(`    estilo: ${str(prova.estilo)},`);
  linhas.push(`    dificuldade: ${q.dificuldade ?? 2},`);
  if (f.textoBaseId) linhas.push(`    textoBaseId: ${str(f.textoBaseId)},`);
  linhas.push(`    enunciado: ${str(enunciadoFinal(q))},`);
  if (q.formato === 'multipla') {
    linhas.push('    alternativas: [');
    for (const a of q.alternativas ?? []) linhas.push(`      ${str(a.trim())},`);
    linhas.push('    ],');
    linhas.push(`    correta: ${'ABCDE'.indexOf(q.gabarito.toUpperCase())},`);
  } else {
    linhas.push(`    gabaritoCE: ${q.gabarito.toUpperCase() === 'C'},`);
  }
  linhas.push(`    comentario: ${str((q.comentario ?? '').trim())},`);
  if (q.fundamento?.trim()) linhas.push(`    fundamento: ${str(q.fundamento.trim())},`);
  if (q.verificar?.trim()) linhas.push(`    verificar: () => ${q.verificar.trim()},`);
  linhas.push(
    `    origem: { banca: ${str(prova.banca)}, orgao: ${str(prova.orgao)}, cargo: ${str(prova.cargo)}, ano: ${prova.ano}, numero: ${q.numero} },`,
  );
  linhas.push('  },');
  return linhas.join('\n');
}

/** Confere uma questão transcrita antes de emitir. Devolve a mensagem de erro ou null. */
export function validaParaEmitir(q: QuestaoTranscrita & { texto?: TextoTranscrito }, ignorarTema = false): string | null {
  if (!ignorarTema && (!q.temaId || !TEMA_DISCIPLINA.has(q.temaId))) return `tema inválido (${q.temaId ?? '—'})`;
  if (!q.comentario || q.comentario.trim().length < 40) return 'sem comentário';
  const disc = q.temaId ? TEMA_DISCIPLINA.get(q.temaId) : undefined;
  if (disc && DISCIPLINAS_DE_LEI.has(disc) && !q.fundamento?.trim()) return 'questão de lei sem fundamento';
  if (q.textoId && !q.texto) return `textoId "${q.textoId}" inexistente em "textos"`;
  if (q.texto && !q.texto.texto?.trim()) return `texto ${q.textoId} vazio`;
  const g = q.gabarito.toUpperCase();
  if (q.formato === 'multipla') {
    const n = q.alternativas?.length ?? 0;
    if (n < 4 || n > 5) return `${n} alternativas`;
    const i = 'ABCDE'.indexOf(g);
    if (i < 0 || i >= n) return `gabarito "${q.gabarito}" fora das alternativas`;
    const semRuido = (x: string) => x.trim().replace(/\s+/g, ' ').toLowerCase();
    if (new Set((q.alternativas ?? []).map(semRuido)).size !== n) return 'alternativas repetidas';
    if (q.verificar?.trim()) {
      if (!RE_VERIFICAR.test(q.verificar.trim())) return `verificar com caracteres não aritméticos: ${q.verificar}`;
      // eslint-disable-next-line @typescript-eslint/no-implied-eval
      const fn = new Function(`return (${q.verificar.trim()});`) as () => number;
      const erro = conferirCalculo({ formato: 'multipla', alternativas: q.alternativas, correta: i, verificar: fn } as QuestaoTreino);
      if (erro) return erro;
    }
  } else if (g !== 'C' && g !== 'E') return `gabarito C/E inválido "${q.gabarito}"`;
  return null;
}

/** Motivo pelo qual a prova inteira fica fora do banco, ou null. */
export function motivoPendente(p: CabecalhoProva): string | null {
  // Plano aprovado: só entra no banco gabarito definitivo (pós-recursos). Preliminar fica pendente.
  if (p.gabaritoPreliminar) return 'aguardando gabarito definitivo';
  // Dados incompletos: não se inventa banca ou ano. Fica pendente até o dono preencher.
  if (!p.banca || /n[ãa]o identificad/i.test(p.banca)) return 'banca não identificada';
  if (!Number.isInteger(p.ano)) return 'ano não identificado';
  return null;
}

type Contagem = { total: number; aproveitadas: number };

function main(): void {
  const provas = lerTranscricoes();
  const ids = existsSync(ARQ_IDS) ? (JSON.parse(readFileSync(ARQ_IDS, 'utf8')) as Record<string, string>) : {};
  const usados = new Set(Object.values(ids));
  const proximo = new Map<string, number>();
  for (const id of usados) {
    const m = id.match(/^(.*)-qprova-(\d{4})$/);
    if (m) proximo.set(m[1]!, Math.max(proximo.get(m[1]!) ?? 0, Number(m[2])));
  }
  const vistos = new Set<string>();
  const finais: QuestaoFinal[] = [];
  const resumo: { prova: CabecalhoProva; esp: Contagem; ger: Contagem; descartes: Record<string, number> }[] = [];
  const problemas: string[] = [];
  const pendentes: { prova: CabecalhoProva; questoes: number; motivo: string }[] = [];
  /** Texto normalizado → id do TextoBase (o primeiro dono, que é a prova mais recente). */
  const idsTexto = new Map<string, string>();
  const textosEmitidos = new Map<string, { titulo: string; autoria: string; texto: string }>();

  for (const t of provas) {
    const pend = motivoPendente(t.prova);
    if (pend) {
      pendentes.push({ prova: t.prova, questoes: t.questoes.length, motivo: pend });
      continue;
    }
    const r = { prova: t.prova, esp: { total: 0, aproveitadas: 0 }, ger: { total: 0, aproveitadas: 0 }, descartes: {} as Record<string, number> };
    for (const q of t.questoes) {
      const cont = q.parte === 'especifica' ? r.esp : r.ger;
      cont.total += 1;
      let motivo: string | undefined = q.descarte ?? (q.gabarito.toUpperCase() === 'ANULADA' ? 'anulada' : undefined);
      if (!motivo) {
        const erro = validaParaEmitir(q);
        if (erro) {
          problemas.push(`${t.prova.id} q${q.numero}: ${erro}`);
          motivo = 'ilegivel';
        }
      }
      if (!motivo) {
        // A chave de duplicata só é registrada para questão válida: uma cópia ilegível não barra a boa.
        const k = chaveTexto(q);
        if (vistos.has(k)) motivo = 'duplicada';
        else vistos.add(k);
      }
      if (motivo) {
        r.descartes[motivo] = (r.descartes[motivo] ?? 0) + 1;
        continue;
      }
      const chave = `${t.prova.id}#${q.numero}`;
      let id = ids[chave];
      if (!id) {
        const n = (proximo.get(q.temaId!) ?? 0) + 1;
        proximo.set(q.temaId!, n);
        id = `${q.temaId}-qprova-${String(n).padStart(4, '0')}`;
        ids[chave] = id;
      }
      let textoBaseId: string | undefined;
      if (q.texto && q.texto.texto.trim().length >= MIN_TEXTO_BASE) {
        const kt = normalizar(q.texto.texto);
        textoBaseId = idsTexto.get(kt);
        if (!textoBaseId) {
          textoBaseId = `tx-prova-${t.prova.id.toLowerCase()}-${q.texto.id.toLowerCase().replace(/[^a-z0-9]+/g, '')}`;
          idsTexto.set(kt, textoBaseId);
          const autoria = [q.texto.autoria, q.texto.fonte].filter(Boolean).join(' — ');
          textosEmitidos.set(textoBaseId, {
            titulo: q.texto.titulo?.trim() || `Texto da prova ${t.prova.banca} · ${t.prova.orgao} · ${t.prova.ano}`,
            autoria: autoria || 'Autoria não informada no caderno de prova',
            texto: q.texto.texto.trim(),
          });
        }
      }
      finais.push({ id, disciplinaId: TEMA_DISCIPLINA.get(q.temaId!)!, q, prova: t.prova, textoBaseId });
      cont.aproveitadas += 1;
    }
    resumo.push(r);
  }

  // Arquivos por disciplina.
  const porDisc = new Map<string, QuestaoFinal[]>();
  for (const f of finais) porDisc.set(f.disciplinaId, [...(porDisc.get(f.disciplinaId) ?? []), f]);
  // Bancos que já têm questoes-prova.ts mas ficaram sem questões nesta emissão (ex.: questão mudou de matéria):
  // esvazia em vez de deixar as questões antigas no app. O index.ts continua válido.
  for (const d of readdirSync(BANCOS)) {
    if (porDisc.has(d) || !existsSync(join(BANCOS, d, 'questoes-prova.ts'))) continue;
    porDisc.set(d, []);
  }
  for (const [disc, lista] of porDisc) {
    const dir = join(BANCOS, disc);
    mkdirSync(dir, { recursive: true });
    for (const f of readdirSync(dir)) if (/^(questoes-prova(-\d+)?|textos-prova)\.ts$/.test(f)) unlinkSync(join(dir, f));
    lista.sort((a, b) => a.id.localeCompare(b.id));
    const partes: string[] = [];
    for (let i = 0; i < lista.length; i += POR_ARQUIVO) {
      const nn = String(i / POR_ARQUIVO + 1).padStart(2, '0');
      partes.push(nn);
      const corpo = lista.slice(i, i + POR_ARQUIVO).map(tsQuestao).join('\n');
      writeFileSync(
        join(dir, `questoes-prova-${nn}.ts`),
        `import type { QuestaoTreino } from '../../../types';\n\n/** Questões reais de provas de concurso (gabarito definitivo). Gerado por scripts/provas-medicina/emitir.ts — edite a transcrição, não este arquivo. */\nexport const QUESTOES_PROVA_${nn}: QuestaoTreino[] = [\n${corpo}\n];\n`,
      );
    }
    writeFileSync(
      join(dir, 'questoes-prova.ts'),
      `import type { QuestaoTreino } from '../../../types';\n${partes.map((nn) => `import { QUESTOES_PROVA_${nn} } from './questoes-prova-${nn}';`).join('\n')}\n\n/** Todas as questões reais da disciplina (gerado por scripts/provas-medicina/emitir.ts). */\nexport const QUESTOES_PROVA: QuestaoTreino[] = [${partes.map((nn) => `...QUESTOES_PROVA_${nn}`).join(', ')}];\n`,
    );
    const idsTextosDisc = [...new Set(lista.map((f) => f.textoBaseId).filter((x): x is string => !!x))].sort();
    // Sempre gerado (mesmo vazio), para todo index.ts importar QUESTOES_PROVA e TEXTOS_PROVA do mesmo jeito.
    const corpoTextos = idsTextosDisc
      .map((id) => {
        const tx = textosEmitidos.get(id)!;
        return `  {\n    id: ${str(id)},\n    titulo: ${str(tx.titulo)},\n    autoria: ${str(tx.autoria)},\n    dominioPublico: false,\n    texto: ${str(tx.texto)},\n  },\n`;
      })
      .join('');
    writeFileSync(
      join(dir, 'textos-prova.ts'),
      `import type { TextoBase } from '../../../types';\n\n/** Textos de apoio reproduzidos dos cadernos de prova (gerado por scripts/provas-medicina/emitir.ts). */\nexport const TEXTOS_PROVA: TextoBase[] = [\n${corpoTextos}];\n`,
    );
    console.log(`✔ ${disc}: ${lista.length} questões reais em ${partes.length} arquivo(s)${idsTextosDisc.length ? `, ${idsTextosDisc.length} texto(s)` : ''}`);
  }

  // ids.json nunca perde entradas: id publicado é permanente e não pode ser reaproveitado por outra questão.
  writeFileSync(ARQ_IDS, `${JSON.stringify(ids, null, 1)}\n`);

  // Catálogo.
  const soma = (f: (r: (typeof resumo)[number]) => number) => resumo.reduce((s, r) => s + f(r), 0);
  const desc: Record<string, number> = {};
  for (const r of resumo) for (const [k, v] of Object.entries(r.descartes)) desc[k] = (desc[k] ?? 0) + v;
  const L = [
    '# Catálogo das provas analisadas',
    '',
    'Gerado por `scripts/provas-medicina/emitir.ts`. Os PDFs ficam em `PROVAS MEDICINA/`, fora do git.',
    '"Específicas" são as questões de conhecimentos específicos (medicina, SUS, ética); "Gerais" são as demais seções do caderno (Português, RLM, Informática, legislação, conhecimentos gerais). Formato: aproveitadas/transcritas.',
    '',
    `**${resumo.length} provas no banco** · específicas ${soma((r) => r.esp.aproveitadas)}/${soma((r) => r.esp.total)} · gerais ${soma((r) => r.ger.aproveitadas)}/${soma((r) => r.ger.total)} · descartes: ${Object.entries(desc).map(([k, v]) => `${k} ${v}`).join(', ') || 'nenhum'}.`,
    '',
    '| Código | Ano | Banca | Órgão | Cargo | Específicas | Gerais | Descartes |',
    '|---|---|---|---|---|---|---|---|',
    ...resumo.map(
      (r) =>
        `| ${r.prova.id} | ${r.prova.ano} | ${r.prova.banca} | ${r.prova.orgao} | ${r.prova.cargo} | ${r.esp.aproveitadas}/${r.esp.total} | ${r.ger.total ? `${r.ger.aproveitadas}/${r.ger.total}` : '—'} | ${Object.entries(r.descartes).map(([k, v]) => `${k} ${v}`).join(', ')} |`,
    ),
    '',
    `## Provas fora do banco (${pendentes.length})`,
    '',
    'Transcritas, mas não emitidas até a pendência ser resolvida no `questoes.json`.',
    '',
    '| Código | Ano | Banca | Órgão | Cargo | Questões transcritas | Motivo |',
    '|---|---|---|---|---|---|---|',
    ...pendentes
      .sort((a, b) => a.prova.id.localeCompare(b.prova.id))
      .map(({ prova: p, questoes, motivo }) => `| ${p.id} | ${p.ano ?? '—'} | ${p.banca ?? '—'} | ${p.orgao} | ${p.cargo} | ${questoes} | ${motivo} |`),
    '',
  ];
  writeFileSync(CATALOGO, L.join('\n'));
  // Banco que recebeu questões de prova mas não as importa: as questões não apareceriam no app.
  const desligados = [...porDisc.keys()].filter((d) => {
    const idx = readFileSync(join(BANCOS, d, 'index.ts'), 'utf8');
    return !idx.includes("'./questoes-prova'") || !idx.includes("'./textos-prova'");
  });
  if (desligados.length) {
    console.log(`\n⚠ index.ts sem QUESTOES_PROVA/TEXTOS_PROVA (importe-os): ${desligados.join(', ')}`);
  }
  if (problemas.length) {
    console.log(`\n${problemas.length} questão(ões) com problema (descartadas como "ilegivel"):`);
    for (const p of problemas.slice(0, 80)) console.log(`  - ${p}`);
  }
  console.log(
    `\n${resumo.length} provas · específicas ${soma((r) => r.esp.aproveitadas)}/${soma((r) => r.esp.total)} · gerais ${soma((r) => r.ger.aproveitadas)}/${soma((r) => r.ger.total)} · ${pendentes.length} pendentes · catálogo em ${CATALOGO}`,
  );
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('provas-medicina/emitir.ts')) main();
