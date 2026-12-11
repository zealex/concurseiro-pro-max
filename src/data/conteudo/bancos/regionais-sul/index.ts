import type { BancoConteudo } from '../../../types';
import { FLASHCARDS } from './flashcards';
import { QUESTOES_1 } from './questoes-1';
import { QUESTOES_2 } from './questoes-2';
import { QUESTOES_PROVA } from './questoes-prova';
import { RESUMOS_1 } from './resumos-1';
import { RESUMOS_2 } from './resumos-2';
import { RESUMOS_3 } from './resumos-3';
import { TEXTOS } from './textos';
import { TEXTOS_PROVA } from './textos-prova';
import { RESUMOS_PROVA } from './resumos-provas';
import { FLASHCARDS_PROVA } from './flashcards-provas';

const resumos = [...RESUMOS_1, ...RESUMOS_2, ...RESUMOS_3, ...RESUMOS_PROVA];
const questoes = [...QUESTOES_1, ...QUESTOES_2, ...QUESTOES_PROVA];
const textos = [...TEXTOS, ...TEXTOS_PROVA];
const flashcards = [...FLASHCARDS, ...FLASHCARDS_PROVA];

const banco: BancoConteudo = { disciplinaId: 'regionais-sul', resumos, questoes, textos, flashcards };
export default banco;
