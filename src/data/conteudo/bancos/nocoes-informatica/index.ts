import type { BancoConteudo } from '../../../types';
import { FLASHCARDS } from './flashcards';
import { QUESTOES_1 } from './questoes-1';
import { QUESTOES_2 } from './questoes-2';
import { QUESTOES_3 } from './questoes-3';
import { QUESTOES_PROVA } from './questoes-prova';
import { RESUMOS_1 } from './resumos-1';
import { RESUMOS_2 } from './resumos-2';
import { TEXTOS } from './textos';
import { TEXTOS_PROVA } from './textos-prova';
import { RESUMOS_PROVA } from './resumos-provas';
import { FLASHCARDS_PROVA } from './flashcards-provas';

/**
 * Banco de Noções de Informática.
 * Atalhos e funções conferidos no suporte da Microsoft (Windows 11, Microsoft 365) e na ajuda do LibreOffice;
 * segurança pela Cartilha de Segurança para Internet (CERT.br); SEI pelo portal gov.br. Conferido em 2026-11-19.
 */
const banco: BancoConteudo = {
  disciplinaId: 'nocoes-informatica',
  resumos: [...RESUMOS_1, ...RESUMOS_2, ...RESUMOS_PROVA],
  questoes: [...QUESTOES_1, ...QUESTOES_2, ...QUESTOES_3, ...QUESTOES_PROVA],
  textos: [...TEXTOS, ...TEXTOS_PROVA],
  flashcards: [...FLASHCARDS, ...FLASHCARDS_PROVA],
};
export default banco;
