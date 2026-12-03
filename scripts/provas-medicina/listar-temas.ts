/**
 * Lista os temas (id: nome) para classificar questões de prova.
 *
 *   npx tsx scripts/provas-medicina/listar-temas.ts            # temas médicos (questoes.json)
 *   npx tsx scripts/provas-medicina/listar-temas.ts --gerais   # matérias básicas (questoes-gerais.json)
 *   npx tsx scripts/provas-medicina/listar-temas.ts --todos
 */
import { DISCIPLINAS } from '../../src/data/eixos';

const arg = process.argv[2];
const filtro = arg === '--todos' ? () => true : arg === '--gerais' ? (e: string) => e === 'basicos' : (e: string) => e !== 'basicos';

for (const d of DISCIPLINAS.filter((x) => filtro(x.eixo) && x.id !== 'basicas')) {
  console.log(`## ${d.id} — ${d.nome} (eixo ${d.eixo})`);
  for (const t of d.temas) console.log(`- ${t.id}: ${t.nome}`);
  console.log('');
}
