import type { ResumoTema } from '../../../types';

/** Resumos das provas reais (matéria geral): temas novos e bloco "Como cai nas provas". */

const L12846 = 'Lei 12.846/2013 (Lei Anticorrupção), texto compilado — https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12846.htm';
const L8429 = 'Lei 8.429/1992 (improbidade), texto compilado — https://www.planalto.gov.br/ccivil_03/leis/l8429.htm';
const D11531 = 'Decreto 11.531/2023 (convênios e contratos de repasse da União) — https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/D11531.htm';
const L13019 = 'Lei 13.019/2014 (MROSC, redação da Lei 13.204/2015) — https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13019.htm';

export const RESUMOS_PROVA: ResumoTema[] = [
  /* ---------- da-anticorrupcao ---------- */
  {
    temaId: 'da-anticorrupcao',
    titulo: 'Responsabilização de pessoas jurídicas (Lei 12.846/2013)',
    resumo:
      'A banca cobra a responsabilidade objetiva da empresa, a responsabilidade individual que continua existindo, os atos lesivos, as sanções administrativas e o acordo de leniência, sempre com prazos e percentuais que costumam ser trocados.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A Lei 12.846/2013 (Lei Anticorrupção) responsabiliza **pessoas jurídicas**, nas esferas **administrativa** e **civil**, pelos atos lesivos contra a administração pública, nacional ou estrangeira. A responsabilidade é **objetiva**: a empresa responde pelo ato praticado em seu interesse ou benefício, exclusivo ou não, sem que se precise provar **dolo ou culpa** (art. 2º).\n\nA responsabilização da empresa **não exclui** a responsabilidade individual de dirigentes, administradores ou de qualquer pessoa natural que tenha sido autora, coautora ou partícipe do ato (art. 3º). Por isso a lei não se confunde com a Lei 8.429/1992, que pune pessoas físicas por improbidade: as duas podem incidir sobre fatos parecidos, cada uma sobre um tipo de responsável.\n\nA mudança societária não elimina a responsabilidade. Na sucessora, a responsabilidade fica restrita à multa e à reparação integral do dano, até o limite do patrimônio transferido, salvo simulação ou fraude (art. 4º, § 1º). Controladora, controlada, coligada e consorciadas respondem **solidariamente**, limitadas à multa e à reparação (art. 4º, § 2º).',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Sanção', 'Previsão', 'Pegadinha'],
          linhas: [
            [
              'Multa',
              'De 0,1% a 20% do faturamento bruto do último exercício anterior ao processo, excluídos os tributos, e nunca inferior à vantagem auferida, quando ela for estimável (art. 6º, I)',
              'A base é o faturamento bruto, não o lucro; se não houver faturamento utilizável, a lei prevê faixa fixa (art. 6º, § 4º)',
            ],
            [
              'Publicação extraordinária da decisão',
              'Sanção administrativa, aplicada junto com a multa (art. 6º, II)',
              'Não é pena judicial; pode ser afastada pelo acordo de leniência',
            ],
            [
              'Perdimento de bens, suspensão ou interdição de atividades, dissolução compulsória',
              'Sanções judiciais, pedidas por União, Estados, DF, Municípios ou Ministério Público (art. 19, I a III)',
              'Não são aplicadas pela própria administração no processo administrativo',
            ],
            [
              'Proibição de receber incentivos, subsídios, subvenções, doações ou empréstimos públicos',
              'De 1 a 5 anos, na via judicial (art. 19, IV)',
              'A banca mistura o prazo e a via judicial com os do processo administrativo',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Atos lesivos (art. 5º):** prometer ou dar vantagem indevida a agente público; financiar ou patrocinar atos ilícitos; usar interposta pessoa; frustrar o caráter competitivo da licitação; **impedir, perturbar ou fraudar** qualquer ato do procedimento licitatório (art. 5º, IV, “b”); fraudar contrato; criar empresa de fachada para participar de licitação.',
          '**Acordo de leniência (art. 16):** a empresa precisa ser a primeira a se manifestar, cessar completamente o envolvimento na infração e admitir a participação, cooperando de forma plena e permanente (§ 1º). O benefício é a isenção da publicação extraordinária e a redução da multa em **até dois terços** (§ 2º).',
          '**Processo administrativo (art. 10):** comissão de dois ou mais servidores estáveis; prazo de **180 dias** para concluir, prorrogável por ato fundamentado da autoridade instauradora (§§ 3º e 4º).',
          '**Prescrição (art. 25):** cinco anos, contados da ciência da infração ou, na infração permanente ou continuada, do dia em que cessou a prática.',
        ],
        ordenada: false,
      },
      {
        tipo: 'exemplo',
        titulo: 'Caso de prova',
        enunciado:
          'Uma empresa privada oferece vantagem indevida a servidor de uma autarquia federal para vencer uma licitação. O sócio-administrador negou ter participado do pagamento, e a empresa alega que não houve culpa sua. Sobre a responsabilização, é correto afirmar que:',
        resolucao:
          'A empresa responde **objetivamente**, na esfera administrativa e civil, independentemente de culpa (art. 2º). A alegação de ausência de culpa não a livra da sanção. A responsabilidade individual do sócio, porém, depende de provar sua participação como autor, coautor ou partícipe, e a responsabilização da empresa não depende disso (art. 3º).',
      },
      {
        tipo: 'atencao',
        texto:
          '**Pegadinha:** tratar a responsabilidade da empresa como subjetiva, exigindo culpa, ou dizer que a empresa só responde se o dirigente for condenado antes. A banca costuma trocar “objetivamente” por “subjetivamente”: a empresa responde objetivamente e independentemente da responsabilização individual (arts. 2º e 3º). Também cai a troca de prazo: a comissão tem 180 dias, prorrogáveis, e a prescrição é de cinco anos.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a Lei 12.846/2013 aparece em questões de Cebraspe, FUNDATEC e DECORP que misturam a lei com a Lei de Improbidade, testando a responsabilidade objetiva da empresa e a individual dos dirigentes. Padrões: afirmar que a responsabilização da empresa exige culpa ou exclui a dos dirigentes (errado, arts. 2º e 3º); tratar como ilícito só o suborno direto, esquecendo a fraude e a perturbação de licitação (art. 5º, IV, “b”); e trocar prazos, como a prescrição de cinco anos e o processo de 180 dias prorrogáveis. Na sucessão, a banca cobra o limite da multa e da reparação até o patrimônio transferido. Na amostra de nove questões, o tema tem frequência alta.',
      },
    ],
    fontes: [L12846, L8429],
    atualizadoEm: '2026-12-11',
  },

  /* ---------- da-convenios ---------- */
  {
    temaId: 'da-convenios',
    titulo: 'Convênios e termos de parceria com entidades privadas',
    resumo:
      'A banca cobra a diferença entre convênio, contrato de repasse e as parcerias com organizações da sociedade civil, e a regra restritiva para entidades privadas sem fins lucrativos. O que caracteriza o instrumento é a transferência de recursos.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **convênio** é o instrumento pelo qual a União transfere recursos financeiros para a execução de programas, projetos e atividades de **interesse recíproco**, na ausência de legislação específica (Decreto 11.531/2023, art. 2º, I). A **transferência de recursos** é o que caracteriza o convênio. Parcerias sem repasse, como o acordo de cooperação técnica, seguem outra lógica e não são convênio.\n\nNo **contrato de repasse**, a transferência é feita por instituição ou agente financeiro oficial federal, que atua como mandatário da União (art. 2º, II). A diferença é quem executa a transferência: no convênio, a própria União; no contrato de repasse, o agente financeiro.\n\nA regra para **entidades privadas sem fins lucrativos** é restritiva. O Decreto 11.531/2023 veda, em regra, o convênio com elas, com exceção dos serviços sociais autônomos e das transferências do Ministério da Saúde ao SUS (art. 5º, V). Para as **organizações da sociedade civil**, o regime geral é a Lei 13.019/2014 (MROSC), que cria o termo de colaboração, o termo de fomento e o acordo de cooperação (art. 2º, VII, VIII e VIII-A).',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Instrumento', 'Quem propõe ou transfere', 'Pegadinha'],
          linhas: [
            [
              'Convênio (Decreto 11.531/2023)',
              'A própria União transfere recursos para programa de interesse recíproco',
              'Entidades privadas sem fins lucrativos são, em regra, vedadas (art. 5º, V)',
            ],
            [
              'Contrato de repasse',
              'Transferência feita por agente financeiro oficial federal, como mandatário da União (art. 2º, II)',
              'Não é convênio direto: há um intermediário',
            ],
            [
              'Termo de colaboração (Lei 13.019/2014)',
              'Proposto pela administração pública, com repasse',
              'Exige chamamento público, salvo as hipóteses de dispensa do art. 30',
            ],
            [
              'Termo de fomento (Lei 13.019/2014)',
              'Proposto pela organização da sociedade civil, com repasse',
              'O proponente é a organização, e não a administração',
            ],
            [
              'Acordo de cooperação (Lei 13.019/2014)',
              'Sem transferência de recursos financeiros',
              'Não é convênio nem termo de fomento, mesmo tendo objeto semelhante',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Caso de prova',
        enunciado:
          'Uma associação sem fins lucrativos apresenta à administração um projeto de interesse público, com pedido de repasse de recursos, e a proposta parte da própria organização. Esse instrumento, com transferência de recursos, é chamado de:\n(A) termo de colaboração; (B) termo de fomento; (C) acordo de cooperação; (D) contrato administrativo regido pela Lei 14.133/2021.',
        resolucao:
          'Alternativa **B**. O termo de fomento é o instrumento com repasse proposto pela organização da sociedade civil (Lei 13.019/2014, art. 2º, VIII). O termo de colaboração é proposto pela administração. O acordo de cooperação não transfere recursos. O contrato administrativo é contratação, e não transferência voluntária.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Pegadinha:** tratar convênio como sinônimo de qualquer parceria. Sem transferência de recursos não há convênio, e o acordo de cooperação técnica é o exemplo típico. A banca também testa a diferença entre contrato administrativo, regido pela Lei 14.133/2021, e a transferência voluntária de recursos, que segue outra disciplina. Quem confunde os dois erra a alternativa sobre quem propõe o instrumento.',
      },
    ],
    fontes: [D11531, L13019],
    atualizadoEm: '2026-12-11',
  },
];
