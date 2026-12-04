/**
 * Confere as transcrições das seções gerais (`questoes-gerais.json`) antes de emitir.
 *
 *   npx tsx scripts/provas-medicina/conferir-gerais.ts            # todas as provas
 *   npx tsx scripts/provas-medicina/conferir-gerais.ts P194 C001  # só estas
 *
 * Para cada prova verifica:
 *   - cabeçalho igual ao do `questoes.json` e nenhum número repetido entre os dois arquivos;
 *   - cobertura: os números vão de 1 ao último sem buracos (questão pulada entra com `descarte`);
 *   - cada questão aproveitável passa nas regras do emissor (tema, comentário, fundamento, gabarito, verificar);
 *   - textos de apoio referenciados existem e todos são usados;
 *   - fidelidade: as sequências de palavras do enunciado e das alternativas aparecem no caderno (`NN-prova.txt`).
 * Termina com a contagem de questões gerais por disciplina.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CACHE, lerJson, lerProva, motivoPendente, TEMA_DISCIPLINA, validaParaEmitir } from './emitir';

/** Fração mínima de trincas de palavras do enunciado encontradas no caderno. */
const MIN_FIDELIDADE = 0.6;

function palavras(s: string): string[] {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/pcimarkpci\S*/g, ' ')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function trincas(ws: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i + 2 < ws.length; i++) out.push(`${ws[i]} ${ws[i + 1]} ${ws[i + 2]}`);
  return out;
}

/** Conjunto de trincas do caderno, linha a linha (o layout em duas colunas embaralha linhas vizinhas). */
function trincasDoCaderno(pasta: string): Set<string> | null {
  const arqs = readdirSync(pasta).filter((f) => /-prova\.txt$/.test(f));
  if (!arqs.length) return null;
  const set = new Set<string>();
  for (const a of arqs) {
    const texto = readFileSync(join(pasta, a), 'utf8');
    // Junta hifenização de fim de linha e lê cada coluna do layout separadamente.
    const linhas = texto.replace(/-\s*\n\s*/g, '').split(/\n/);
    const colunas: string[][] = [[], []];
    for (const l of linhas) {
      const partes = l.split(/\s{6,}/).filter((p) => p.trim());
      if (partes.length >= 2) {
        colunas[0]!.push(partes[0]!);
        colunas[1]!.push(partes.slice(1).join(' '));
      } else colunas[0]!.push(l);
    }
    for (const fluxo of [linhas.join(' '), colunas[0]!.join(' '), colunas[1]!.join(' ')]) for (const t of trincas(palavras(fluxo))) set.add(t);
  }
  return set;
}

function fidelidade(texto: string | string[], caderno: Set<string>): number {
  // Alternativas: trincas de cada uma separadamente (no caderno, a letra "(B)" fica entre elas).
  const ts = (Array.isArray(texto) ? texto : [texto]).flatMap((t) => trincas(palavras(t)));
  if (ts.length < 3) return 1;
  return ts.filter((t) => caderno.has(t)).length / ts.length;
}

function main(): void {
  const filtro = new Set(process.argv.slice(2).map((s) => s.toUpperCase()));
  const pastas = readdirSync(CACHE)
    .filter((id) => existsSync(join(CACHE, id, 'questoes.json')) || existsSync(join(CACHE, id, 'questoes-gerais.json')))
    .filter((id) => !filtro.size || filtro.has(id.toUpperCase()))
    .sort();
  const porDisc = new Map<string, number>();
  const novosTemas = new Map<string, number>();
  const semGerais: string[] = [];
  let totalErros = 0;
  let totalAvisos = 0;

  for (const id of pastas) {
    const pasta = join(CACHE, id);
    const ger = lerJson(join(pasta, 'questoes-gerais.json'));
    if (!ger) {
      semGerais.push(id);
      continue;
    }
    const erros: string[] = [];
    const avisos: string[] = [];
    let prova;
    try {
      prova = lerProva(pasta)!;
    } catch (e) {
      console.log(`✘ ${id}: ${(e as Error).message}`);
      totalErros += 1;
      continue;
    }
    if (!ger.prova.gabaritoArquivo) avisos.push('cabeçalho sem "gabaritoArquivo"');
    else if (!existsSync(join(pasta, ger.prova.gabaritoArquivo))) erros.push(`gabaritoArquivo "${ger.prova.gabaritoArquivo}" não existe na pasta`);

    // Cobertura.
    const nums = prova.questoes.map((q) => q.numero).sort((a, b) => a - b);
    const max = nums[nums.length - 1] ?? 0;
    const presentes = new Set(nums);
    const buracos: number[] = [];
    for (let n = 1; n <= max; n++) if (!presentes.has(n)) buracos.push(n);
    // Buraco dentro da faixa das gerais é erro. Depois dela, são específicas que não entram nesta rodada: só aviso.
    const maxGerais = Math.max(0, ...prova.questoes.filter((x) => x.parte === 'geral').map((x) => x.numero));
    const buracosGerais = buracos.filter((n) => n <= maxGerais);
    const buracosEspecificos = buracos.filter((n) => n > maxGerais);
    if (buracosGerais.length) erros.push(`números ausentes nas gerais (transcreva ou marque descarte): ${buracosGerais.join(', ')}`);
    if (buracosEspecificos.length) avisos.push(`específicas fora desta rodada, não transcritas: ${buracosEspecificos.join(', ')}`);

    // Textos.
    const usados = new Set(ger.questoes.map((q) => q.textoId).filter(Boolean));
    for (const t of ger.textos ?? []) if (!usados.has(t.id)) avisos.push(`texto ${t.id} não é usado por nenhuma questão`);

    // Questões.
    const caderno = trincasDoCaderno(pasta);
    const pendente = motivoPendente(prova.prova);
    for (const q of prova.questoes.filter((x) => x.parte === 'geral')) {
      const onde = `q${q.numero}`;
      const novo = !!q.temaId?.startsWith('?novo:');
      if (novo) {
        novosTemas.set(q.temaId!, (novosTemas.get(q.temaId!) ?? 0) + 1);
        avisos.push(`${onde}: tema a criar "${q.temaId}"`);
      }
      if (q.descarte || q.gabarito.toUpperCase() === 'ANULADA') {
        if (q.descarte && q.descarte !== 'anulada' && !q.motivo?.trim() && q.descarte !== 'imagem') avisos.push(`${onde}: descarte "${q.descarte}" sem motivo`);
        continue;
      }
      // Tema "?novo": valida todo o resto (o tema é resolvido pelo coordenador antes de emitir).
      const erro = validaParaEmitir(q, novo);
      if (erro) erros.push(`${onde}: ${erro}`);
      else if (!pendente && !novo) {
        const d = TEMA_DISCIPLINA.get(q.temaId!)!;
        porDisc.set(d, (porDisc.get(d) ?? 0) + 1);
      }
      if (caderno) {
        const f = fidelidade(q.enunciado, caderno);
        if (f < MIN_FIDELIDADE) avisos.push(`${onde}: enunciado pouco fiel ao caderno (${Math.round(f * 100)}% das trincas) — confira (página escaneada?)`);
        const alts = q.alternativas ?? [];
        const fa = fidelidade(alts, caderno);
        if (alts.length && fa < MIN_FIDELIDADE) avisos.push(`${onde}: alternativas pouco fiéis ao caderno (${Math.round(fa * 100)}%)`);
        if (q.texto) {
          const ft = fidelidade(q.texto.texto, caderno);
          if (ft < MIN_FIDELIDADE) avisos.push(`${onde}: texto ${q.textoId} pouco fiel ao caderno (${Math.round(ft * 100)}%)`);
        }
      }
    }
    const nGer = ger.questoes.length;
    const marca = erros.length ? '✘' : avisos.length ? '!' : '✔';
    console.log(`${marca} ${id}: ${nGer} gerais, ${prova.questoes.length - nGer} específicas, 1–${max}${pendente ? ` (fora do banco: ${pendente})` : ''}`);
    for (const e of erros) console.log(`    ERRO  ${e}`);
    for (const a of avisos) console.log(`    aviso ${a}`);
    totalErros += erros.length;
    totalAvisos += avisos.length;
  }

  console.log('\nQuestões gerais aproveitáveis por disciplina (provas aptas):');
  for (const [d, n] of [...porDisc].sort((a, b) => b[1] - a[1])) console.log(`  ${d}: ${n}`);
  if (novosTemas.size) {
    console.log('\nTemas sugeridos (criar em src/data/eixos.ts ou reclassificar):');
    for (const [t, n] of [...novosTemas].sort((a, b) => b[1] - a[1])) console.log(`  ${t}: ${n}`);
  }
  if (!filtro.size) console.log(`\n${semGerais.length} prova(s) ainda sem questoes-gerais.json`);
  console.log(`\n${totalErros} erro(s), ${totalAvisos} aviso(s)`);
  if (totalErros) process.exitCode = 1;
}

main();
