import type { QuestaoTreino } from '../../../types';

/**
 * Questões autorais de Certo/Errado (cadeia de custódia e preservação do local).
 * Criadas para equilibrar o gabarito C/E do banco, que as questões reais de prova deixaram com maioria "Errado".
 */
export const QUESTOES_3: QuestaoTreino[] = [
  {
    id: 'crim-vestigios-q09',
    temaId: 'crim-vestigios',
    formato: 'certo-errado',
    estilo: 'cebraspe',
    dificuldade: 1,
    enunciado: 'Considera-se cadeia de custódia o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio, desde o seu reconhecimento até o descarte.',
    gabaritoCE: true,
    comentario:
      'Certo. É a definição do art. 158-A do CPP, incluído pela Lei 13.964/2019. Note que a cadeia começa no reconhecimento do vestígio, e não na coleta, e termina no descarte.',
    fundamento: 'CPP, art. 158-A',
  },
  {
    id: 'crim-vestigios-q10',
    temaId: 'crim-vestigios',
    formato: 'certo-errado',
    estilo: 'cebraspe',
    dificuldade: 2,
    enunciado:
      'A cadeia de custódia compreende o rastreamento do vestígio nas etapas de reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte.',
    gabaritoCE: true,
    comentario:
      'Certo. São as dez etapas listadas no art. 158-B do CPP. A ordem importa para a questão: o reconhecimento vem antes do isolamento, e o recebimento vem antes do processamento.',
    fundamento: 'CPP, art. 158-B, I a X',
  },
  {
    id: 'crim-vestigios-q11',
    temaId: 'crim-vestigios',
    formato: 'certo-errado',
    estilo: 'cebraspe',
    dificuldade: 2,
    enunciado:
      'A coleta dos vestígios deverá ser realizada preferencialmente por perito oficial, que dará o encaminhamento necessário para a central de custódia, mesmo quando for necessária a realização de exame de natureza pericial.',
    gabaritoCE: true,
    comentario:
      'Certo. O art. 158-C, caput, do CPP dá preferência ao perito oficial na coleta, e o encaminhamento à central de custódia é obrigatório mesmo quando houver perícia. O "preferencialmente" indica que a lei não exclui outros agentes em casos excepcionais.',
    fundamento: 'CPP, art. 158-C, caput',
  },
  {
    id: 'crim-vestigios-q12',
    temaId: 'crim-vestigios',
    formato: 'certo-errado',
    estilo: 'cebraspe',
    dificuldade: 2,
    enunciado: 'Após a realização da perícia, o material deverá ser devolvido à central de custódia, devendo nela permanecer.',
    gabaritoCE: true,
    comentario:
      'Certo. É o art. 158-F do CPP: depois da perícia, o material volta à central de custódia e permanece ali. Essa regra é a base da rastreabilidade, porque o vestígio nunca fica sem registro de guarda.',
    fundamento: 'CPP, art. 158-F',
  },
  {
    id: 'crim-local-q09',
    temaId: 'crim-local',
    formato: 'certo-errado',
    estilo: 'cebraspe',
    dificuldade: 1,
    enunciado:
      'Ao dirigir-se ao local de crime, a autoridade policial deve providenciar para que não se alterem o estado e a conservação das coisas até a chegada dos peritos criminais.',
    gabaritoCE: true,
    comentario:
      'Certo. É o que determina o art. 6º, I, do CPP. A preservação do local é a primeira providência policial, e a alteração do cenário antes da perícia compromete a prova.',
    fundamento: 'CPP, art. 6º, I',
  },
];
