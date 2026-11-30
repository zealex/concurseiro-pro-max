/** Lista os temas médicos (id: nome) para classificar questões: npx tsx scripts/provas-medicina/listar-temas.ts */
import { DISCIPLINAS } from '../../src/data/eixos';

for (const d of DISCIPLINAS.filter((x) => x.eixo !== 'basicos')) {
  console.log(`## ${d.id} — ${d.nome} (eixo ${d.eixo})`);
  for (const t of d.temas) console.log(`- ${t.id}: ${t.nome}`);
  console.log('');
}
