/**
 * Monta um texto de apoio copiando trechos do caderno extraído (`NN-prova.txt`), em vez de redigitá-lo.
 * Mais fiel, gasta menos tokens e evita reproduzir textos longos pela saída do modelo.
 *
 * Pré-visualização (o subagente confere o resultado aqui antes de gravar no JSON):
 *   npx tsx scripts/provas-medicina/trechos.ts <id> <arquivo> <de> <ate> [colIni] [colFim] [--linhas]
 *   ex.: npx tsx scripts/provas-medicina/trechos.ts C005 03-prova.txt 24 62 0 70
 *
 * No JSON, em vez de `texto`:
 *   "trechos": [{ "arquivo": "03-prova.txt", "de": 24, "ate": 62, "col": [0, 70] }, …],
 *   "quebras": "paragrafos" | "linhas",        // opcional; "linhas" preserva cada linha (texto com linhas numeradas)
 *   "substituir": [["de", "para"], …]           // opcional; correções pontuais (ex.: hifenização real "bem- estar")
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface Trecho {
  arquivo: string;
  /** Linhas do arquivo, 1-based, inclusivas (como o Read mostra). */
  de: number;
  ate: number;
  /** Fatia de colunas (índices de caractere, fim exclusivo) para o layout em duas colunas. */
  col?: [number, number?];
}

export interface OpcoesTrecho {
  quebras?: 'paragrafos' | 'linhas';
  substituir?: [string, string][];
}

const RE_MARCA = /pcimarkpci|www\.pciconcursos\.com\.br/i;

function linhasDoTrecho(pasta: string, t: Trecho): string[] {
  const todas = readFileSync(join(pasta, t.arquivo), 'utf8').split(/\r?\n/);
  if (t.de < 1 || t.ate < t.de || t.ate > todas.length) throw new Error(`trecho ${t.arquivo} ${t.de}-${t.ate} fora do arquivo (${todas.length} linhas)`);
  return todas
    .slice(t.de - 1, t.ate)
    .filter((l) => !RE_MARCA.test(l))
    .map((l) => (t.col ? l.slice(t.col[0], t.col[1]) : l).replace(/\s+$/, ''));
}

/** Junta as linhas em parágrafos: linha em branco ou recuo maior que o mínimo abre parágrafo novo. */
function emParagrafos(linhas: string[]): string {
  const recuo = (l: string) => l.length - l.trimStart().length;
  const cheias = linhas.filter((l) => l.trim());
  const minRecuo = cheias.length ? Math.min(...cheias.map(recuo)) : 0;
  const pars: string[] = [];
  let atual = '';
  for (const l of linhas) {
    if (!l.trim()) {
      if (atual) pars.push(atual);
      atual = '';
      continue;
    }
    const s = l.trim();
    if (atual && recuo(l) > minRecuo + 2) {
      pars.push(atual);
      atual = '';
    }
    if (!atual) atual = s;
    else if (/[A-Za-zÀ-ÿ]-$/.test(atual) && /^[a-zà-ÿ]/.test(s)) atual = atual.slice(0, -1) + s; // hifenização de fim de linha
    else atual = `${atual} ${s}`;
  }
  if (atual) pars.push(atual);
  return pars.map((p) => p.replace(/\s{2,}/g, ' ')).join('\n\n');
}

export function montarTrechos(pasta: string, trechos: Trecho[], op: OpcoesTrecho = {}): string {
  const linhas = trechos.flatMap((t) => linhasDoTrecho(pasta, t));
  let texto = op.quebras === 'linhas' ? linhas.map((l) => l.trim()).filter(Boolean).join('\n') : emParagrafos(linhas);
  for (const [de, para] of op.substituir ?? []) {
    if (!texto.includes(de)) throw new Error(`substituir: "${de}" não encontrado no trecho`);
    texto = texto.split(de).join(para);
  }
  return texto.replace(/ﬁ/g, 'fi').replace(/ﬂ/g, 'fl').trim();
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('provas-medicina/trechos.ts')) {
  const [id, arquivo, de, ate, ci, cf, ...resto] = process.argv.slice(2);
  if (!id || !arquivo || !de || !ate) {
    console.log('uso: trechos.ts <id> <arquivo> <de> <ate> [colIni] [colFim] [--linhas]');
    process.exit(1);
  }
  const col = ci !== undefined && ci !== '--linhas' ? ([Number(ci), cf !== undefined && cf !== '--linhas' ? Number(cf) : undefined] as [number, number?]) : undefined;
  const linhas = [ci, cf, ...resto].includes('--linhas');
  const texto = montarTrechos(join('.cache', 'provas-medicina', id), [{ arquivo, de: Number(de), ate: Number(ate), col }], { quebras: linhas ? 'linhas' : 'paragrafos' });
  console.log(texto);
  console.log(`\n--- ${texto.length} caracteres`);
}
