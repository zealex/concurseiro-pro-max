import type { QuestaoTreino } from '../../../types';
import { QUESTOES_PROVA_01 } from './questoes-prova-01';

/** Todas as questões reais da disciplina (gerado por scripts/provas-medicina/emitir.ts). */
export const QUESTOES_PROVA: QuestaoTreino[] = [...QUESTOES_PROVA_01];
