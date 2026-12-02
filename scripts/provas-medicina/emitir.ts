/**
 * Gera os arquivos de questões de prova reais dos bancos médicos a partir das transcrições revisadas.
 *
 *   npx tsx scripts/provas-medicina/emitir.ts
 *
 * Entrada: `.cache/provas-medicina/<id>/questoes.json` (formato em `TranscricaoProva`, abaixo).
 * Saída:
 *   - `src/data/conteudo/bancos/<disciplina>/questoes-prova.ts` (+ partes `questoes-prova-NN.ts`);
 *   - `scripts/provas-medicina/ids.json`: id permanente de cada questão (prova#número → id);
 *   - `docs/provas-medicina-catalogo.md`: provas usadas, questões aproveitadas e descartes.
 *
 * Descartadas: anuladas, dependentes de imagem, desatualizadas, fora do escopo e duplicatas
 * (mesmo enunciado em outra prova: fica a mais recente).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { BANCAS } from '../../src/data/bancas';
import { DISCIPLINAS } from '../../src/data/eixos';

export type MotivoDescarte = 'anulada' | 'imagem' | 'desatualizada' | 'fora-do-escopo' | 'duplicada' | 'ilegivel';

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
  descarte?: MotivoDescarte;
  motivo?: string;
}

export interface TranscricaoProva {
  prova: { id: string; banca: string; orgao: string; cargo: string; ano: number; estilo?: string; fonte?: string; gabaritoPreliminar?: boolean };
  questoes: QuestaoTranscrita[];
}

const CACHE = join('.cache', 'provas-medicina');
const BANCOS = join('src', 'data', 'conteudo', 'bancos');
const ARQ_IDS = join('scripts', 'provas-medicina', 'ids.json');
const CATALOGO = join('docs', 'provas-medicina-catalogo.md');
const POR_ARQUIVO = 120;

const TEMA_DISCIPLINA = new Map(DISCIPLINAS.flatMap((d) => d.temas.map((t) => [t.id, d.id] as const)));
const ESTILOS = new Set(BANCAS.map((b) => b.id));

function lerTranscricoes(): TranscricaoProva[] {
  if (!existsSync(CACHE)) return [];
  const out: TranscricaoProva[] = [];
  for (const id of readdirSync(CACHE)) {
    const arq = join(CACHE, id, 'questoes.json');
    if (existsSync(arq)) out.push(JSON.parse(readFileSync(arq, 'utf8')) as TranscricaoProva);
  }
  return out.sort((a, b) => b.prova.ano - a.prova.ano || a.prova.id.localeCompare(b.prova.id));
}

function chaveTexto(q: QuestaoTranscrita): string {
  const base = `${q.enunciado} ${(q.alternativas ?? []).join(' ')}`;
  return base
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
  // Texto inteiro: itens do Cebraspe que dividem o mesmo caso clínico têm início igual e não podem colidir.
}

function str(s: string): string {
  return `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, '\\n')}'`;
}

interface QuestaoFinal {
  id: string;
  disciplinaId: string;
  q: QuestaoTranscrita;
  prova: TranscricaoProva['prova'];
}

function tsQuestao(f: QuestaoFinal): string {
  const { q, prova } = f;
  const linhas = [
    '  {',
    `    id: ${str(f.id)},`,
    `    temaId: ${str(q.temaId!)},`,
    `    formato: ${str(q.formato)},`,
  ];
  if (prova.estilo && ESTILOS.has(prova.estilo)) linhas.push(`    estilo: ${str(prova.estilo)},`);
  linhas.push(`    dificuldade: ${q.dificuldade ?? 2},`);
  linhas.push(`    enunciado: ${str(q.enunciado.trim())},`);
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
  linhas.push(
    `    origem: { banca: ${str(prova.banca)}, orgao: ${str(prova.orgao)}, cargo: ${str(prova.cargo)}, ano: ${prova.ano}, numero: ${q.numero} },`,
  );
  linhas.push('  },');
  return linhas.join('\n');
}

function validaParaEmitir(q: QuestaoTranscrita): string | null {
  if (!q.temaId || !TEMA_DISCIPLINA.has(q.temaId)) return `tema inválido (${q.temaId ?? '—'})`;
  if (!q.comentario || q.comentario.trim().length < 40) return 'sem comentário';
  const g = q.gabarito.toUpperCase();
  if (q.formato === 'multipla') {
    const n = q.alternativas?.length ?? 0;
    if (n < 4 || n > 5) return `${n} alternativas`;
    const i = 'ABCDE'.indexOf(g);
    if (i < 0 || i >= n) return `gabarito "${q.gabarito}" fora das alternativas`;
    const semRuido = (x: string) => x.trim().replace(/\s+/g, ' ').toLowerCase();
    if (new Set((q.alternativas ?? []).map(semRuido)).size !== n) return 'alternativas repetidas';
  } else if (g !== 'C' && g !== 'E') return `gabarito C/E inválido "${q.gabarito}"`;
  return null;
}

function main(): void {
  const provas = lerTranscricoes();
  const ids = existsSync(ARQ_IDS) ? (JSON.parse(readFileSync(ARQ_IDS, 'utf8')) as Record<string, string>) : {};
  const usados = new Set(Object.values(ids));
  const proximo = new Map<string, number>();
  for (const id of usados) {
    const m = id.match(/^(.*)-qprova-(\d{4})$/);
    if (m) proximo.set(m[1]!, Math.max(proximo.get(m[1]!) ?? 0, Number(m[2])));
  }
  const vistos = new Map<string, string>();
  const finais: QuestaoFinal[] = [];
  const resumo: { prova: TranscricaoProva['prova']; total: number; aproveitadas: number; descartes: Record<string, number> }[] = [];
  const problemas: string[] = [];

  const pendentes: { prova: TranscricaoProva['prova']; motivo: string }[] = [];
  for (const t of provas) {
    // Plano aprovado: só entra no banco gabarito definitivo (pós-recursos). Preliminar fica pendente.
    if (t.prova.gabaritoPreliminar) {
      pendentes.push({ prova: t.prova, motivo: 'aguardando gabarito definitivo' });
      continue;
    }
    // Dados incompletos: não se inventa banca ou ano. Fica pendente até o dono preencher.
    const bancaOk = !!t.prova.banca && !/n[ãa]o identificad/i.test(t.prova.banca);
    if (!bancaOk || !Number.isInteger(t.prova.ano)) {
      pendentes.push({ prova: t.prova, motivo: !bancaOk ? 'banca não identificada' : 'ano não identificado' });
      continue;
    }
    const r = { prova: t.prova, total: t.questoes.length, aproveitadas: 0, descartes: {} as Record<string, number> };
    for (const q of t.questoes) {
      let motivo: string | undefined = q.descarte ?? (q.gabarito.toUpperCase() === 'ANULADA' ? 'anulada' : undefined);
      if (!motivo) {
        const k = chaveTexto(q);
        const dono = vistos.get(k);
        if (dono) motivo = 'duplicada';
        else vistos.set(k, `${t.prova.id}#${q.numero}`);
      }
      if (!motivo) {
        const erro = validaParaEmitir(q);
        if (erro) {
          problemas.push(`${t.prova.id} q${q.numero}: ${erro}`);
          motivo = 'ilegivel';
        }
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
      finais.push({ id, disciplinaId: TEMA_DISCIPLINA.get(q.temaId!)!, q, prova: t.prova });
      r.aproveitadas += 1;
    }
    resumo.push(r);
  }

  // Arquivos por disciplina.
  const porDisc = new Map<string, QuestaoFinal[]>();
  for (const f of finais) porDisc.set(f.disciplinaId, [...(porDisc.get(f.disciplinaId) ?? []), f]);
  for (const [disc, lista] of porDisc) {
    const dir = join(BANCOS, disc);
    mkdirSync(dir, { recursive: true });
    for (const f of readdirSync(dir)) if (/^questoes-prova(-\d+)?\.ts$/.test(f)) unlinkSync(join(dir, f));
    lista.sort((a, b) => a.id.localeCompare(b.id));
    const partes: string[] = [];
    for (let i = 0; i < lista.length; i += POR_ARQUIVO) {
      const nn = String(i / POR_ARQUIVO + 1).padStart(2, '0');
      const nome = `QUESTOES_PROVA_${nn}`;
      partes.push(nn);
      const corpo = lista.slice(i, i + POR_ARQUIVO).map(tsQuestao).join('\n');
      writeFileSync(
        join(dir, `questoes-prova-${nn}.ts`),
        `import type { QuestaoTreino } from '../../../types';\n\n/** Questões reais de provas de concurso (gabarito definitivo). Gerado por scripts/provas-medicina/emitir.ts — edite a transcrição, não este arquivo. */\nexport const ${nome}: QuestaoTreino[] = [\n${corpo}\n];\n`,
      );
    }
    writeFileSync(
      join(dir, 'questoes-prova.ts'),
      `import type { QuestaoTreino } from '../../../types';\n${partes.map((nn) => `import { QUESTOES_PROVA_${nn} } from './questoes-prova-${nn}';`).join('\n')}\n\n/** Todas as questões reais da disciplina (gerado por scripts/provas-medicina/emitir.ts). */\nexport const QUESTOES_PROVA: QuestaoTreino[] = [${partes.map((nn) => `...QUESTOES_PROVA_${nn}`).join(', ')}];\n`,
    );
    console.log(`✔ ${disc}: ${lista.length} questões reais em ${partes.length} arquivo(s)`);
  }
  writeFileSync(ARQ_IDS, `${JSON.stringify(ids, null, 1)}\n`);

  // Catálogo.
  const linhasPendentes = pendentes.map(({ prova: p, motivo }) => `| ${p.id} | ${p.ano ?? '—'} | ${p.banca ?? '—'} | ${p.orgao} | ${p.cargo} | — | — | ${motivo} |`);
  const tot = resumo.reduce((s, r) => s + r.total, 0);
  const apr = resumo.reduce((s, r) => s + r.aproveitadas, 0);
  const desc: Record<string, number> = {};
  for (const r of resumo) for (const [k, v] of Object.entries(r.descartes)) desc[k] = (desc[k] ?? 0) + v;
  const L = [
    '# Catálogo das provas de Medicina analisadas',
    '',
    'Gerado por `scripts/provas-medicina/emitir.ts`. Os PDFs ficam em `PROVAS MEDICINA/`, fora do git.',
    '',
    `**${resumo.length} provas** · ${tot} questões específicas transcritas · **${apr} aproveitadas** · descartes: ${Object.entries(desc).map(([k, v]) => `${k} ${v}`).join(', ') || 'nenhum'}.`,
    '',
    '| Código | Ano | Banca | Órgão | Cargo | Questões | Aproveitadas | Descartes |',
    '|---|---|---|---|---|---|---|---|',
    ...resumo.map(
      (r) =>
        `| ${r.prova.id} | ${r.prova.ano} | ${r.prova.banca} | ${r.prova.orgao} | ${r.prova.cargo} | ${r.total} | ${r.aproveitadas} | ${Object.entries(r.descartes).map(([k, v]) => `${k} ${v}`).join(', ')} |`,
    ),
    '',
  ];
  writeFileSync(CATALOGO, L.join('\n'));
  if (problemas.length) {
    console.log(`\n${problemas.length} questão(ões) com problema (descartadas como "ilegivel"):`);
    for (const p of problemas.slice(0, 60)) console.log(`  - ${p}`);
  }
  console.log(`\n${resumo.length} provas · ${apr}/${tot} questões aproveitadas · catálogo em ${CATALOGO}`);
}

main();
