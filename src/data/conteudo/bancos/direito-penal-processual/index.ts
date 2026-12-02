import type { BancoConteudo } from '../../../types';
import { QUESTOES_PROVA } from './questoes-prova';

// Questões reais de prova (gerado pelo fluxo de provas: scripts/provas-medicina). Resumos e flashcards: a fazer.
const banco: BancoConteudo = {
  disciplinaId: 'direito-penal-processual',
  resumos: [],
  questoes: QUESTOES_PROVA,
  textos: [],
  flashcards: [],
};
export default banco;
