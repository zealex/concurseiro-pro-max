import type { QuestaoTreino } from '../../../types';

/** Questões reais de provas de concurso (gabarito definitivo). Gerado por scripts/provas-medicina/emitir.ts — edite a transcrição, não este arquivo. */
export const QUESTOES_PROVA_01: QuestaoTreino[] = [
  {
    id: 'etp-lai-qprova-0001',
    temaId: 'etp-lai',
    formato: 'certo-errado',
    estilo: 'cebraspe',
    dificuldade: 1,
    enunciado: 'Considerando o disposto na legislação referente à segurança da informação e à proteção de dados, julgue os próximos itens.\nApesar de, nos termos da Lei de Acesso à Informação, o serviço de busca e fornecimento de informação ser gratuito, o órgão ou a entidade consultada poderá cobrar do solicitante o valor necessário ao ressarcimento de custos quando esse serviço demandar a reprodução de documentos.',
    gabaritoCE: true,
    comentario: 'Certo. O art. 12 da LAI estabelece que o serviço de busca e de fornecimento de informação é gratuito, ressalvada a cobrança do custo dos serviços e dos materiais utilizados quando houver reprodução de documentos pelo órgão ou entidade. Quem não puder pagar sem prejuízo do sustento próprio ou da família fica isento (parágrafo único).',
    fundamento: 'Lei 12.527/2011, art. 12',
    origem: { banca: 'Cebraspe', orgao: 'Dataprev', cargo: 'Médico do Trabalho', ano: 2023, numero: 41 },
  },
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
  {
    id: 'etp-lgpd-qprova-0002',
    temaId: 'etp-lgpd',
    formato: 'certo-errado',
    estilo: 'cebraspe',
    dificuldade: 1,
    enunciado: 'Considerando o disposto na legislação referente à segurança da informação e à proteção de dados, julgue os próximos itens.\nDe acordo com a Lei Geral de Proteção de Dados Pessoais, o tratamento de dados pessoais de crianças deverá ser realizado com o consentimento específico de um dos pais ou responsável legal, devendo o controlador realizar todos os esforços razoáveis, consideradas as tecnologias disponíveis, para verificar que o consentimento foi dado pelo responsável pela criança.',
    gabaritoCE: true,
    comentario: 'Certo. O art. 14, § 1º, da LGPD exige consentimento específico e em destaque dado por pelo menos um dos pais ou pelo responsável legal para tratar dados de crianças. O § 5º obriga o controlador a realizar todos os esforços razoáveis para verificar que o consentimento foi dado pelo responsável, consideradas as tecnologias disponíveis.',
    fundamento: 'Lei 13.709/2018, art. 14, §§ 1º e 5º',
    origem: { banca: 'Cebraspe', orgao: 'Dataprev', cargo: 'Médico do Trabalho', ano: 2023, numero: 44 },
  },
];
