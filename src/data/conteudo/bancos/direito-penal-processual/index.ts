import type { BancoConteudo } from '../../../types';
import { FLASHCARDS_MEDICINA } from './flashcards-medicina';
import { QUESTOES_PROVA } from './questoes-prova';
import { RESUMOS_MEDICINA } from './resumos-medicina';

// Questões reais de prova (gerado pelo fluxo de provas: scripts/provas-medicina). Resumos e flashcards: resumos-medicina.ts e flashcards-medicina.ts.
const banco: BancoConteudo = {
  disciplinaId: 'direito-penal-processual',
  resumos: RESUMOS_MEDICINA,
  questoes: QUESTOES_PROVA,
  textos: [],
  flashcards: FLASHCARDS_MEDICINA,
};
export default banco;
