import type { QuestaoTreino } from '../../../types';

/** Questões reais de provas de concurso (gabarito definitivo). Gerado por scripts/provas-medicina/emitir.ts — edite a transcrição, não este arquivo. */
export const QUESTOES_PROVA_01: QuestaoTreino[] = [
  {
    id: 'lg-direitos-humanos-qprova-0001',
    temaId: 'lg-direitos-humanos',
    formato: 'multipla',
    estilo: 'cebraspe',
    dificuldade: 1,
    enunciado: 'Lídia foi alvo de uma busca domiciliar pela polícia sem um mandado judicial e sem qualquer justificativa, apenas por suspeita de envolvimento em atividades ilícitas.\n\nNessa situação hipotética, conforme a Convenção Americana sobre Direitos Humanos, foi violado o direito de Lídia à',
    alternativas: [
      'privacidade.',
      'proteção judicial.',
      'vida.',
      'integridade pessoal.',
      'liberdade de expressão.',
    ],
    correta: 0,
    comentario: 'A Convenção Americana (Pacto de San José), art. 11, protege a honra e a dignidade e veda ingerências arbitrárias ou abusivas na vida privada, na família, no domicílio e na correspondência. Busca domiciliar sem mandado e sem justificativa atinge a privacidade. Proteção judicial (art. 25), vida (art. 4), integridade pessoal (art. 5) e liberdade de expressão (art. 13) protegem outros bens.',
    fundamento: 'Convenção Americana sobre Direitos Humanos (Decreto 678/1992), art. 11, 2',
    origem: { banca: 'Cebraspe', orgao: 'Companhia de Água e Esgotos da Paraíba (CAGEPA)', cargo: 'Médico do Trabalho', ano: 2024, numero: 19 },
  },
];
