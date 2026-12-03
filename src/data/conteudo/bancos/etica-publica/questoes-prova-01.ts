import type { QuestaoTreino } from '../../../types';

/** Questões reais de provas de concurso (gabarito definitivo). Gerado por scripts/provas-medicina/emitir.ts — edite a transcrição, não este arquivo. */
export const QUESTOES_PROVA_01: QuestaoTreino[] = [
  {
    id: 'etp-lgpd-qprova-0001',
    temaId: 'etp-lgpd',
    formato: 'multipla',
    estilo: 'fgv',
    dificuldade: 2,
    enunciado: 'O Ministério Público do Estado do Espírito Santo, pelo órgão de execução com atribuição, pretende realizar operações de classificação e avaliação de dados pessoais de alguns investigados em procedimentos de investigação criminal que tramitam no âmbito da Instituição.\nAo decidir pela realização dessas atividades, o órgão de execução concluiu, corretamente, que',
    alternativas: [
      'a atividade desenvolvida configura tratamento da informação, logo, por tal razão, é exigida a observância da Lei Geral de Proteção de Dados Pessoais.',
      'o tratamento da informação, nas circunstâncias indicadas, pressupõe prévia autorização judicial, como é exigido pela Lei Geral de Proteção de Dados Pessoais.',
      'a atividade desenvolvida somente atrairia a aplicação da Lei Geral de Proteção de Dados Pessoais se houvesse tratamento de dados pessoais, o que não é o caso.',
      'a Lei Geral de Proteção de Dados Pessoais é aplicada indistintamente a qualquer atividade que tenha por objeto dados pessoais, independente da sua natureza.',
      'o tratamento de dados pessoais é realizado no âmbito de uma atividade de investigação de infração penal, o que afasta a incidência da Lei Geral de Proteção de Dados Pessoais.',
    ],
    correta: 4,
    comentario: 'A LGPD não se aplica ao tratamento de dados pessoais realizado para fins exclusivos de investigação e repressão de infrações penais (art. 4º, III, d), que deve ser regido por legislação específica. Classificar e avaliar dados é tratamento (art. 5º, X), por isso C erra ao negar o tratamento. A e D ignoram a exceção, e B inventa uma exigência de autorização judicial que a LGPD não traz.',
    fundamento: 'Lei 13.709/2018, art. 4º, III, d, e art. 5º, X',
    origem: { banca: 'FGV', orgao: 'Ministério Público do Estado do Espírito Santo', cargo: 'Agente Especializado – Médico do Trabalho', ano: 2026, numero: 18 },
  },
];
