/**
 * Extrai o texto das provas de Medicina baixadas.
 *
 *   npx tsx scripts/provas-medicina/extrair.ts            # todas as pastas de PROVAS MEDICINA/
 *   npx tsx scripts/provas-medicina/extrair.ts M017 F003  # só essas provas
 *
 * Cada subpasta de `PROVAS MEDICINA/<origem>/<id>/` é uma prova (caderno + gabarito).
 * Saída em `.cache/provas-medicina/<id>/`: um `.txt` por PDF (pdftotext -layout) e,
 * para páginas sem texto (PDF escaneado), um PNG por página (pdftoppm) para leitura visual.
 * O índice geral fica em `.cache/provas-medicina/indice.json`.
 *
 * Requer Poppler (pdftotext, pdftoppm, pdfinfo) no PATH.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, join, relative } from 'node:path';

const RAIZ = 'PROVAS MEDICINA';
const SAIDA = join('.cache', 'provas-medicina');
/** Abaixo disso, a página é tratada como imagem (escaneada). */
const MIN_CARACTERES_PAGINA = 200;

interface ArquivoExtraido {
  pdf: string;
  txt: string;
  paginas: number;
  paginasSemTexto: number[];
  imagens: string[];
}

interface ProvaExtraida {
  id: string;
  pasta: string;
  arquivos: ArquivoExtraido[];
}

function paginasDoPdf(pdf: string): number {
  const info = execFileSync('pdfinfo', [pdf], { encoding: 'latin1' });
  const m = info.match(/Pages:\s+(\d+)/);
  return m ? Number(m[1]) : 0;
}

function extrairPdf(pdf: string, destino: string): ArquivoExtraido {
  const nome = basename(pdf).replace(/\.pdf$/i, '');
  const txt = join(destino, `${nome}.txt`);
  execFileSync('pdftotext', ['-layout', '-enc', 'UTF-8', pdf, txt]);
  const paginas = paginasDoPdf(pdf);
  const texto = readFileSync(txt, 'utf8');
  const porPagina = texto.split('\f');
  const paginasSemTexto: number[] = [];
  porPagina.slice(0, paginas).forEach((p, i) => {
    if (p.replace(/\s+/g, '').length < MIN_CARACTERES_PAGINA) paginasSemTexto.push(i + 1);
  });
  const imagens: string[] = [];
  for (const pg of paginasSemTexto) {
    const prefixo = join(destino, `${nome}-p${String(pg).padStart(2, '0')}`);
    execFileSync('pdftoppm', ['-r', '110', '-png', '-singlefile', '-f', String(pg), '-l', String(pg), pdf, prefixo]);
    imagens.push(`${prefixo}.png`);
  }
  return { pdf, txt, paginas, paginasSemTexto, imagens };
}

function pastasDeProva(): string[] {
  if (!existsSync(RAIZ)) return [];
  const pastas: string[] = [];
  for (const origem of readdirSync(RAIZ)) {
    const dirOrigem = join(RAIZ, origem);
    if (!statSync(dirOrigem).isDirectory()) continue;
    for (const id of readdirSync(dirOrigem)) {
      const dir = join(dirOrigem, id);
      if (statSync(dir).isDirectory() && readdirSync(dir).some((f) => /\.pdf$/i.test(f))) pastas.push(dir);
    }
  }
  return pastas.sort();
}

function main(): void {
  const filtro = new Set(process.argv.slice(2));
  mkdirSync(SAIDA, { recursive: true });
  const indiceArq = join(SAIDA, 'indice.json');
  const indice: Record<string, ProvaExtraida> = existsSync(indiceArq) ? (JSON.parse(readFileSync(indiceArq, 'utf8')) as Record<string, ProvaExtraida>) : {};
  let n = 0;
  for (const pasta of pastasDeProva()) {
    const id = basename(pasta);
    if (filtro.size && !filtro.has(id)) continue;
    const destino = join(SAIDA, id);
    mkdirSync(destino, { recursive: true });
    const arquivos: ArquivoExtraido[] = [];
    for (const f of readdirSync(pasta).filter((x) => /\.pdf$/i.test(x)).sort()) {
      try {
        arquivos.push(extrairPdf(join(pasta, f), destino));
      } catch (e) {
        console.log(`✖ ${id}/${f}: ${(e as Error).message.split('\n')[0]}`);
      }
    }
    indice[id] = { id, pasta: relative('.', pasta), arquivos };
    const escaneadas = arquivos.reduce((s, a) => s + a.paginasSemTexto.length, 0);
    console.log(`✔ ${id}: ${arquivos.length} PDF(s), ${arquivos.reduce((s, a) => s + a.paginas, 0)} páginas${escaneadas ? `, ${escaneadas} sem texto (PNG gerado)` : ''}`);
    n += 1;
  }
  writeFileSync(indiceArq, JSON.stringify(indice, null, 1));
  console.log(`${n} prova(s) extraída(s). Índice: ${indiceArq}`);
}

main();
