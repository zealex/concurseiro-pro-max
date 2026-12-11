import type { BancoConteudo } from '../../../types';
import { FLASHCARDS } from './flashcards';
import { QUESTOES_1 } from './questoes-1';
import { QUESTOES_2 } from './questoes-2';
import { QUESTOES_3 } from './questoes-3';
import { QUESTOES_4 } from './questoes-4';
import { QUESTOES_PROVA } from './questoes-prova';
import { RESUMOS } from './resumos';
import { TEXTOS } from './textos';
import { TEXTOS_PROVA } from './textos-prova';
import { RESUMOS_PROVA } from './resumos-provas';
import { FLASHCARDS_PROVA } from './flashcards-provas';

const banco: BancoConteudo = {
  disciplinaId: 'matematica',
  resumos: [...RESUMOS, ...RESUMOS_PROVA],
  questoes: [...QUESTOES_1, ...QUESTOES_2, ...QUESTOES_3, ...QUESTOES_4, ...QUESTOES_PROVA],
  textos: [...TEXTOS, ...TEXTOS_PROVA],
  flashcards: [...FLASHCARDS, ...FLASHCARDS_PROVA],
};
export default banco;
