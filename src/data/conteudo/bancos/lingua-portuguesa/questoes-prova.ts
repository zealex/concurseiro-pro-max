import type { QuestaoTreino } from '../../../types';
import { QUESTOES_PROVA_01 } from './questoes-prova-01';
import { QUESTOES_PROVA_02 } from './questoes-prova-02';
import { QUESTOES_PROVA_03 } from './questoes-prova-03';
import { QUESTOES_PROVA_04 } from './questoes-prova-04';
import { QUESTOES_PROVA_05 } from './questoes-prova-05';
import { QUESTOES_PROVA_06 } from './questoes-prova-06';
import { QUESTOES_PROVA_07 } from './questoes-prova-07';
import { QUESTOES_PROVA_08 } from './questoes-prova-08';
import { QUESTOES_PROVA_09 } from './questoes-prova-09';
import { QUESTOES_PROVA_10 } from './questoes-prova-10';
import { QUESTOES_PROVA_11 } from './questoes-prova-11';
import { QUESTOES_PROVA_12 } from './questoes-prova-12';

/** Todas as questões reais da disciplina (gerado por scripts/provas-medicina/emitir.ts). */
export const QUESTOES_PROVA: QuestaoTreino[] = [...QUESTOES_PROVA_01, ...QUESTOES_PROVA_02, ...QUESTOES_PROVA_03, ...QUESTOES_PROVA_04, ...QUESTOES_PROVA_05, ...QUESTOES_PROVA_06, ...QUESTOES_PROVA_07, ...QUESTOES_PROVA_08, ...QUESTOES_PROVA_09, ...QUESTOES_PROVA_10, ...QUESTOES_PROVA_11, ...QUESTOES_PROVA_12];
