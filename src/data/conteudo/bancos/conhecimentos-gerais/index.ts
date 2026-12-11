import type { BancoConteudo } from '../../../types';
import { FLASHCARDS } from './flashcards';
import { QUESTOES_1 } from './questoes-1';
import { QUESTOES_PROVA } from './questoes-prova';
import { RESUMOS } from './resumos';
import { TEXTOS_PROVA } from './textos-prova';
import { RESUMOS_PROVA } from './resumos-provas';
import { FLASHCARDS_PROVA } from './flashcards-provas';

/**
 * Atualidades e conhecimentos gerais. Sem questões autorais (conteúdo datado envelhece rápido);
 * as questões vêm de provas reais, com a origem (banca e ano) visível no cartão.
 */
const banco: BancoConteudo = {
  disciplinaId: 'conhecimentos-gerais',
  resumos: [...RESUMOS, ...RESUMOS_PROVA],
  questoes: [...QUESTOES_1, ...QUESTOES_PROVA],
  textos: TEXTOS_PROVA,
  flashcards: [...FLASHCARDS, ...FLASHCARDS_PROVA],
};
export default banco;
