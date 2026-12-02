import type { ResumoTema } from '../../../types';

const CF = 'Constituição da República Federativa do Brasil de 1988 (Planalto): planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
const L8080 = 'Lei 8.080/1990 (Planalto): planalto.gov.br/ccivil_03/leis/l8080.htm';
const L8142 = 'Lei 8.142/1990 (Planalto): planalto.gov.br/ccivil_03/leis/l8142.htm';
const LC141 = 'LC 141/2012 (Planalto): planalto.gov.br/ccivil_03/leis/lcp/lcp141.htm';
const D7508 = 'Decreto 7.508/2011 (Planalto): planalto.gov.br/ccivil_03/_ato2011-2014/2011/decreto/d7508.htm';
const PNAB = 'PNAB, Portaria GM/MS 2.436/2017 (conferir revisões posteriores no portal gov.br/saude)';
const ATUALIZADO = '2026-12-02';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- cf-saude ---------- */
  {
    temaId: 'cf-saude',
    titulo: 'CF/88, arts. 196 a 200: saúde e SUS na Constituição',
    resumo:
      'A banca cobra o texto dos arts. 196 a 200 da CF: saúde como dever do Estado e direito de todos (art. 196), as diretrizes do SUS (art. 198), a participação complementar do setor privado (art. 199) e as competências do SUS (art. 200), entre elas a vigilância e a saúde do trabalhador.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **saúde** é, pelo art. 196, “direito de todos e dever do Estado”, garantido por **políticas sociais e econômicas** que visem à redução do risco de doença e de outros agravos, e pelo **acesso universal e igualitário** às ações e serviços para sua promoção, proteção e recuperação. Observe os termos: o texto fala em acesso universal e igualitário e inclui a promoção e a prevenção, não só o tratamento.\n\nO art. 197 declara as **ações e serviços de saúde** de relevância pública, cabendo ao Poder Público dispor sobre sua regulamentação, fiscalização e controle. O art. 198 cria o **Sistema Único de Saúde**, uma rede regionalizada e hierarquizada, organizada por três diretrizes: **descentralização, com direção única em cada esfera de governo**; **atendimento integral, com prioridade para as atividades preventivas**, sem prejuízo dos serviços assistenciais; e **participação da comunidade**.\n\nO art. 199 diz que a **assistência à saúde é livre à iniciativa privada**, mas essa participação no SUS é **complementar**, feita por contrato de direito público ou convênio, com preferência para as entidades filantrópicas e sem fins lucrativos. O art. 200 lista as competências do SUS, entre elas a vigilância sanitária e a epidemiológica, a saúde do trabalhador e o controle de alimentos e de substâncias psicoativas, tóxicas e radioativas.\n\nO financiamento vem do orçamento da seguridade social, da União, dos Estados, do DF e dos Municípios (art. 198, § 1º). Os percentuais mínimos de aplicação foram remetidos a lei complementar (art. 198, §§ 2º e 3º), hoje a **LC 141/2012**, estudada no tema de financiamento.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Arts. 196 a 200 da CF/88: o que cobra cada um',
          colunas: ['Artigo', 'Conteúdo', 'Pegadinha'],
          linhas: [
            ['Art. 196', 'Saúde: direito de todos e dever do Estado, por políticas sociais e econômicas e acesso universal e igualitário', 'Inclui promoção e prevenção, não só recuperação'],
            ['Art. 197', 'Ações e serviços de relevância pública; o Poder Público regulamenta, fiscaliza e controla', 'A relevância pública recai sobre o serviço, mesmo quando executado por particulares'],
            ['Art. 198, I', 'Descentralização, com direção única em cada esfera', 'Descentralização não significa cada ente agir sem coordenação'],
            ['Art. 198, II', 'Atendimento integral, com prioridade para as atividades preventivas', 'Prioridade, não exclusividade: os serviços assistenciais continuam'],
            ['Art. 198, III', 'Participação da comunidade', 'Base do controle social, regulado pela Lei 8.142/1990'],
            ['Art. 199', 'Assistência livre à iniciativa privada, de forma complementar ao SUS', 'Livre não é substitutiva. Preferência a filantrópicas; subvenção a lucrativas e capital estrangeiro são vedados (§§ 1º a 3º)'],
            ['Art. 200', 'Competências do SUS: vigilância sanitária e epidemiológica, saúde do trabalhador, alimentos, meio ambiente do trabalho', 'A saúde do trabalhador é competência do SUS, não só da Previdência'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'II: executar as ações de **vigilância sanitária e epidemiológica**, bem como as de **saúde do trabalhador**.',
          'III: ordenar a formação de recursos humanos na área de saúde.',
          'IV: participar da formulação da política e da execução das ações de **saneamento básico**.',
          'VI: fiscalizar e inspecionar **alimentos**, inclusive o controle do teor nutricional, e **bebidas e águas** para consumo humano.',
          'VII: participar do controle da produção, transporte, guarda e utilização de **substâncias e produtos psicoativos, tóxicos e radioativos**.',
          'VIII: colaborar na proteção do **meio ambiente, nele compreendido o do trabalho**.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'De quem é a competência pela saúde do trabalhador?',
        enunciado:
          'Segundo a Constituição, a execução das ações de vigilância sanitária e epidemiológica, bem como as de saúde do trabalhador, é competência de qual sistema? (A) Da Previdência Social, art. 201. (B) Do SUS, art. 200, II. (C) Do Ministério do Trabalho, art. 7º, XXII. (D) Das empresas, art. 197.',
        resolucao:
          'Alternativa **B**. O art. 200, II, da CF põe a vigilância sanitária e epidemiológica e a saúde do trabalhador entre as competências do SUS. A Previdência cuida dos benefícios (art. 201), e o art. 197 trata de ações e serviços de relevância pública, não de competência das empresas. A banca gosta de trocar o SUS pela Previdência nessa questão.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o art. 199 diz que a iniciativa privada é **livre**, mas a participação no SUS é **complementar**. Livre não significa substitutiva. (b) A **preferência** para filantrópicas e entidades sem fins lucrativos é do § 1º do art. 199; a **vedação** de subvenção a instituições com fins lucrativos é do § 2º; a proibição de capital estrangeiro na assistência é do § 3º. (c) A saúde do trabalhador é competência do **SUS** (art. 200, II). (d) Os percentuais de aplicação não estão na CF: foram remetidos à lei complementar (art. 198, § 3º).',
      },
    ],
    fontes: [CF, LC141],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lei8080 ---------- */
  {
    temaId: 'lei8080',
    titulo: 'Lei 8.080/1990 (Lei Orgânica da Saúde): princípios, direção e competências do SUS',
    resumo:
      'A banca cobra a Lei Orgânica da Saúde quase sempre pelo artigo: o campo de atuação do art. 6º (vigilância sanitária, epidemiológica e saúde do trabalhador), os princípios do art. 7º (universalidade, integralidade, igualdade, descentralização), a direção única de cada esfera (arts. 9º e 18) e o planejamento ascendente (art. 36).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Lei 8.080/1990** é a Lei Orgânica da Saúde. Ela regulamenta o SUS, dispõe sobre a organização e o funcionamento dos serviços e define a responsabilidade de cada ente. O art. 2º trata a saúde como **direito fundamental do ser humano**. O § 1º desse artigo diz que o dever do Estado é formular e executar **políticas econômicas e sociais** que reduzam o risco de doenças e deem acesso universal e igualitário às ações e serviços. O § 2º acrescenta que esse dever **não exclui** o das pessoas, da família, das empresas e da sociedade.\n\nO art. 4º define o **SUS** como o conjunto de ações e serviços prestados por órgãos e instituições públicas federais, estaduais e municipais, da administração direta e indireta e das fundações mantidas pelo Poder Público. O § 1º inclui no SUS as instituições públicas que controlam a qualidade, pesquisam e produzem insumos, medicamentos, hemoderivados e equipamentos. O § 2º admite a **participação complementar** da iniciativa privada.\n\nO art. 6º define o **campo de atuação**. Pelo § 1º, a **vigilância sanitária** elimina, reduz ou previne riscos ligados a bens e serviços, em todas as etapas até o consumo. Pelo § 2º, a **vigilância epidemiológica** conhece, detecta ou previne alterações nos fatores que afetam a saúde. Pelo § 3º, a **saúde do trabalhador** reúne ações de vigilância para promover, proteger, recuperar e reabilitar trabalhadores expostos a riscos do trabalho. O inciso I, alínea “d”, inclui a **assistência terapêutica integral, inclusive farmacêutica**.\n\nOs **princípios** do art. 7º são o núcleo da prova. Entre eles: universalidade de acesso (I), integralidade (II), igualdade no atendimento (IV), participação da comunidade (VIII), descentralização político-administrativa com gestão única em cada esfera e regionalização (IX), união de recursos (XI) e capacidade de resolução dos serviços (XII). Os arts. 8º a 10 organizam a rede por região e por níveis crescentes de complexidade, a direção única e os consórcios municipais.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Lei 8.080/1990: onde está cada tema',
          colunas: ['Artigo', 'Conteúdo', 'Pegadinha'],
          linhas: [
            ['Art. 2º, §§ 1º e 2º', 'Dever do Estado: políticas econômicas e sociais. Não exclui o dever das pessoas, famílias, empresas e sociedade', 'O Estado não é o único responsável pela saúde'],
            ['Art. 4º, §§ 1º e 2º', 'SUS = ações e serviços públicos; a iniciativa privada participa de forma complementar', 'Complementar, não substitutiva'],
            ['Art. 5º', 'Objetivos: identificar os fatores determinantes, formular política e prestar assistência por promoção, proteção e recuperação', 'Assistência é objetivo, não só tratamento de doença'],
            ['Art. 6º, §§ 1º a 3º', 'Definições legais de vigilância sanitária, de vigilância epidemiológica e de saúde do trabalhador', 'Saúde do trabalhador é vigilância, no sentido legal'],
            ['Art. 7º', 'Princípios e diretrizes (incisos I a XVI)', 'Universalidade é do acesso; integralidade é da assistência; igualdade é do tratamento'],
            ['Art. 8º', 'Organização regional e hierarquizada, por complexidade crescente', 'Vale para serviços próprios e contratados'],
            ['Arts. 9º e 10', 'Direção única em cada esfera; consórcios municipais', 'A direção única é dentro de cada esfera, não entre elas'],
            ['Art. 14-A', 'Comissões Intergestores Bipartite e Tripartite: foros de negociação', 'Negociam e pactuam; quem delibera é o Conselho de Saúde'],
            ['Art. 15', 'Atribuições comuns a União, Estados, DF e Municípios', 'O rol comum é do art. 15; cada esfera tem o seu (arts. 16 a 18)'],
            ['Arts. 26 e 33', 'Remuneração de serviços contratados pelo Ministério, com aprovação do CNS; recursos em conta especial', 'Os recursos ficam em conta especial, sob fiscalização dos conselhos'],
            ['Art. 35', 'Sete critérios combinados para repasses a Estados, DF e Municípios', 'Perfil demográfico e epidemiológico, rede e desempenho anterior'],
            ['Arts. 36 e 37', 'Planejamento e orçamento ascendentes; diretrizes do Conselho Nacional de Saúde', 'O planejamento começa no nível local'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'I: **universalidade** de acesso em todos os níveis de atenção.',
          'II: **integralidade** de assistência, com ações preventivas e curativas, individuais e coletivas.',
          'IV: **igualdade** no atendimento, sem preconceito ou privilégio.',
          'VIII: **participação da comunidade**.',
          'IX: **descentralização** político-administrativa, com gestão única em cada esfera, ênfase nos Municípios e **regionalização** da rede.',
          'XI: **união de recursos** financeiros, tecnológicos, materiais e humanos da União, dos Estados, do DF e dos Municípios.',
          'XII: **capacidade de resolução** dos serviços em todos os níveis de assistência.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Planejamento de baixo para cima',
        enunciado:
          'Segundo a Lei 8.080, como deve ser o processo de planejamento e orçamento do SUS? (A) Descendente, do nível federal ao municipal. (B) Ascendente, do nível local até o federal. (C) Único, feito só pelo Ministério da Saúde. (D) Descendente, mas facultativo para os Estados.',
        resolucao:
          'Alternativa **B**, art. 36, caput: o planejamento e o orçamento do SUS são **ascendentes**, do nível local até o federal, e o § 1º torna o plano de saúde a base das atividades de cada nível de direção, com o financiamento previsto na proposta orçamentária. As demais alternativas trocam a direção do fluxo ou a competência exclusiva.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) no art. 7º, **universalidade** é o acesso, **integralidade** é a assistência e **igualdade** é o tratamento sem preconceito; a banca troca esses três. (b) A participação complementar da iniciativa privada (art. 4º, § 2º) não permite substituir o SUS. (c) A saúde do trabalhador está definida no art. 6º, § 3º, como ação de vigilância. (d) As **CIT** e as **CIB** (art. 14-A) negociam e pactuam; quem **delibera** política de saúde é o Conselho, pela Lei 8.142. (e) A direção única é dentro de cada esfera (art. 9º): União, Estados e Municípios coordenam cada um a sua, e não há uma direção única entre eles.',
      },
    ],
    fontes: [L8080],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lei8142 ---------- */
  {
    temaId: 'lei8142',
    titulo: 'Lei 8.142/1990: participação social, conferências, conselhos e repasses',
    resumo:
      'A banca cobra a participação social no SUS: as duas instâncias colegiadas de cada esfera (conferência e conselho), a periodicidade e a paridade dos usuários (art. 1º), o Fundo Nacional de Saúde (art. 2º), as transferências fundo a fundo (art. 3º) e os requisitos para receber recursos (art. 4º).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Lei 8.142/1990** regulamenta a participação da comunidade no SUS e as transferências intergovernamentais de recursos na saúde. A participação popular é princípio do SUS (art. 198, III, da CF e art. 7º, VIII, da Lei 8.080). A Lei 8.142 diz **como** ela acontece.\n\nO art. 1º cria, em cada esfera de governo, duas **instâncias colegiadas**: a **Conferência de Saúde** (inciso I) e o **Conselho de Saúde** (inciso II). A conferência se reúne a cada **quatro anos**, com representantes de vários segmentos sociais, para avaliar a situação da saúde e propor diretrizes. Pode ser convocada pelo Poder Executivo ou, extraordinariamente, pelo próprio Conselho ou pela Conferência (§ 1º). O conselho é **permanente e deliberativo**, formado por governo, prestadores, profissionais de saúde e usuários, e atua na formulação de estratégias e no controle da execução da política, inclusive nos aspectos econômicos e financeiros (§ 2º). Suas decisões são homologadas pelo chefe do poder legalmente constituído. A representação dos usuários é **paritária** em relação ao conjunto dos demais segmentos (§ 4º), ou seja, metade dos membros.\n\nO art. 2º cria o **Fundo Nacional de Saúde (FNS)**, que destina recursos, entre outras finalidades, aos gastos do Ministério da Saúde e ao custeio das ações e serviços que Estados, DF e Municípios devem executar (inciso IV). O art. 3º manda repassar esses recursos de forma **regular e automática**, na chamada transferência **fundo a fundo**, conforme os critérios do art. 35 da Lei 8.080. Pelo § 2º, ao menos 70% vão para os Municípios e o restante para os Estados.\n\nO art. 4º condiciona o recebimento a **seis requisitos**: Fundo de Saúde, Conselho de Saúde paritário, plano de saúde, relatórios de gestão, contrapartida de recursos para a saúde no orçamento e comissão para elaborar o Plano de Carreira, Cargos e Salários. Se o ente não cumprir os requisitos, o parágrafo único manda que os recursos sejam administrados pelo Estado (no caso do Município) ou pela União (no caso de Estado e DF).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Instâncias da participação social (Lei 8.142/1990, art. 1º)',
          colunas: ['Instância', 'Periodicidade', 'Composição e natureza', 'Pegadinha'],
          linhas: [
            ['Conferência de Saúde', 'A cada 4 anos (§ 1º)', 'Representantes de vários segmentos sociais; avalia a saúde e propõe diretrizes', 'Convocação é do Executivo; a extraordinária pode vir do Conselho'],
            ['Conselho de Saúde', 'Permanente (§ 2º)', 'Deliberativo; governo, prestadores, profissionais e usuários, com usuários paritários', 'Deliberativo, não apenas consultivo; decisões são homologadas'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'I: Fundo de Saúde.',
          'II: Conselho de Saúde paritário, conforme o Decreto 99.438/1990.',
          'III: plano de saúde.',
          'IV: relatórios de gestão que permitam o controle previsto no art. 33, § 4º, da Lei 8.080.',
          'V: contrapartida de recursos para a saúde no orçamento respectivo.',
          'VI: comissão para elaborar o Plano de Carreira, Cargos e Salários (PCCS).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Município sem conselho',
        enunciado:
          'Um município não instituiu o Conselho de Saúde e não elaborou o plano de saúde. Pela Lei 8.142, o que acontece com os recursos do art. 3º destinados a esse município?',
        resolucao:
          'O município descumpre os incisos II e III do art. 4º. Por isso, o parágrafo único manda que os recursos correspondentes sejam **administrados pelo Estado**, e não pelo município. Se quem descumprisse fosse um Estado ou o DF, a administração caberia à **União**.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) conferência é **a cada 4 anos**; conselho é **permanente**. (b) Os usuários são **paritários**, ou seja, metade dos membros, e não maioria. (c) Conselho é **deliberativo**, e não só consultivo; suas decisões são homologadas pelo chefe do Executivo (§ 2º). (d) Os requisitos do art. 4º são condições para **receber** os repasses do art. 3º. (e) A Lei 8.142 é a lei da participação social e dos repasses; a Lei 8.080 é a da organização do sistema. Questão sobre conselhos e conferências é, em regra, da 8.142.',
      },
    ],
    fontes: [L8142],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- dec7508 ---------- */
  {
    temaId: 'dec7508',
    titulo: 'Decreto 7.508/2011: Região de Saúde, COAP, portas de entrada e protocolos',
    resumo:
      'A banca cobra o decreto que regulamenta a Lei 8.080 na organização regionalizada: os conceitos do art. 2º (Região de Saúde, COAP, portas de entrada, Mapa da Saúde, Protocolo Clínico), a criação das Regiões (arts. 3º a 8º) e os instrumentos de pactuação (CIR, art. 30, III; COAP, arts. 33 a 41).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **Decreto 7.508/2011** regulamenta a Lei 8.080 em três pontos: a organização do SUS, o planejamento da saúde, a assistência à saúde e a articulação interfederativa. Por ser decreto, detalha a lei e não cria obrigações que ela não preveja. Em prova, é a norma que a banca usa para conceitos como Região de Saúde e COAP.\n\nO art. 2º traz as definições. A **Região de Saúde** (inciso I) é uma área contígua de municípios vizinhos, delimitada por fatores culturais, econômicos, sociais e de transporte e comunicação, para integrar ações e serviços. O **COAP**, Contrato Organizativo da Ação Pública da Saúde (inciso II), é o instrumento de cooperação entre os entes federativos que organiza a rede regionalizada, com responsabilidades, metas, recursos e controle. As **Portas de Entrada** (inciso III) são os serviços de primeiro atendimento do usuário no SUS. As **Comissões Intergestores** (inciso IV) são as instâncias em que os entes pactuam as regras da gestão compartilhada. O **Mapa da Saúde** (inciso V) é o retrato geográfico dos profissionais e serviços do SUS e da iniciativa privada. A **Rede de Atenção à Saúde** (inciso VI) reúne ações e serviços em níveis crescentes de complexidade. O **Protocolo Clínico e Diretriz Terapêutica** (inciso VIII) traz critérios diagnósticos, tratamento, medicamentos, posologia e acompanhamento dos resultados.\n\nOs arts. 3º a 8º tratam das regiões. O SUS é organizado de modo **regionalizado e hierarquizado** (art. 3º). O Estado cria as Regiões junto com os municípios, seguindo as diretrizes da Comissão Intergestores Tripartite (art. 4º). Para existir, uma Região deve ter, no mínimo, atenção primária, urgência e emergência, atenção psicossocial, atenção ambulatorial especializada e hospitalar, e vigilância em saúde (art. 5º). As Regiões são a referência para as transferências entre os entes (art. 6º). O acesso começa nas Portas de Entrada e se completa na rede regionalizada, conforme a complexidade do serviço (art. 8º).\n\nA **CIR**, comissão intergestores regional, é vinculada à Secretaria Estadual de Saúde (art. 30, III). O **COAP** é tratado nos arts. 33 a 41, com indicadores, metas, recursos e fiscalização (art. 40). A **RENASES** (relação nacional de ações e serviços de saúde) está no art. 21 e a **RENAME** (relação nacional de medicamentos essenciais) no art. 25.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Conceitos do art. 2º do Decreto 7.508/2011',
          colunas: ['Inciso', 'Conceito', 'Pegadinha'],
          linhas: [
            ['I: Região de Saúde', 'Área contígua de municípios vizinhos, para integrar ações e serviços', 'Não é um município nem um estado: é um agrupamento regional'],
            ['II: COAP', 'Acordo entre entes federativos que organiza a rede regionalizada, com metas e recursos', 'É instrumento entre entes federativos, não um plano de saúde do município'],
            ['III: Portas de Entrada', 'Serviços de primeiro atendimento do usuário no SUS', 'Porta de entrada não é só hospital de urgência'],
            ['IV: Comissões Intergestores', 'Instâncias em que os entes pactuam a gestão compartilhada', 'Pactuam; quem delibera a política é o conselho'],
            ['V: Mapa da Saúde', 'Retrato de profissionais e serviços do SUS e da iniciativa privada', 'Inclui a rede privada'],
            ['VI: Rede de Atenção à Saúde', 'Ações e serviços em níveis crescentes de complexidade', 'É uma rede, não um serviço isolado'],
            ['VIII: Protocolo Clínico e Diretriz Terapêutica', 'Critérios diagnósticos, tratamento, medicamentos, posologia e acompanhamento', 'É o instrumento que traz a conduta completa'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'Criadas pelo Estado junto com os Municípios, seguindo as diretrizes da CIT (art. 4º).',
          'Podem ser interestaduais, por ato conjunto dos Estados (art. 4º, § 1º).',
          'Mínimo: atenção primária, urgência e emergência, atenção psicossocial, atenção ambulatorial especializada e hospitalar, e vigilância em saúde (art. 5º).',
          'São a referência para as transferências de recursos entre os entes (art. 6º).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Qual é o instrumento?',
        enunciado:
          'Um município quer padronizar o tratamento da hipertensão na sua rede. Qual instrumento do Decreto 7.508/2011 traz critérios diagnósticos, tratamento, medicamentos, posologia e acompanhamento dos resultados?',
        resolucao:
          'O **Protocolo Clínico e Diretriz Terapêutica** (art. 2º, VIII). A banca costuma trocá-lo pela RENAME (art. 25), que lista medicamentos, ou pelo Mapa da Saúde (art. 2º, V), que retrata profissionais e serviços. Só o protocolo traz a conduta completa.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **COAP** é o instrumento de cooperação entre entes federativos (arts. 33 a 41), não o plano de saúde da Lei 8.080. (b) A **CIR** é regional e vinculada à Secretaria Estadual (art. 30, III); a **CIT** é nacional e a **CIB** é estadual. (c) **Região de Saúde** é agrupamento de municípios vizinhos, não um município. (d) **RENASES** (art. 21) e **RENAME** (art. 25) estão fora do art. 2º, e a banca troca esses números. (e) O decreto regulamenta; quem cria direito é a lei.',
      },
    ],
    fontes: [D7508, L8080],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- pnab ---------- */
  {
    temaId: 'pnab',
    titulo: 'PNAB e ESF: atenção básica, equipes e atribuições',
    resumo:
      'A banca cobra a Atenção Básica como contato preferencial do usuário com o sistema, a Estratégia Saúde da Família (ESF) como prioridade para organizá-la, a composição mínima da equipe, com o Agente Comunitário de Saúde, e o fato de que a PNAB é norma infralegal (portaria), e não lei.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Atenção Básica (AB)** é o conjunto de ações de saúde no âmbito individual e coletivo, que abrange promoção, prevenção, diagnóstico, tratamento, reabilitação, redução de danos e manutenção da saúde. É desenvolvida com **território definido** e é o **contato preferencial** dos usuários com o sistema de saúde. Esse conceito está na **Política Nacional de Atenção Básica (PNAB)**, vigente desde a Portaria GM/MS 2.436/2017, e nas revisões posteriores. Como a PNAB já foi revisada, confira sempre a versão vigente antes de cobrar um prazo ou um critério.\n\nA PNAB determina que a **Estratégia Saúde da Família (ESF)** seja a **prioridade** para organizar a atenção básica e para expandi-la. A equipe de Saúde da Família atua em um território definido, sobre uma população adscrita, com cuidado **longitudinal**, centrado na pessoa, na família e na comunidade.\n\nO trabalho se apoia no **Agente Comunitário de Saúde (ACS)**, que faz a ponte entre a equipe e a comunidade, por meio de cadastramento das famílias e visitas domiciliares. A equipe mínima de Saúde da Família é formada por médico, enfermeiro, técnico ou auxiliar de enfermagem e ACS. Outros profissionais de saúde podem compor a atenção básica, conforme as modalidades de equipe previstas na norma vigente.\n\nA PNAB também define atribuições **comuns a todos os membros da equipe**: conhecer o território e as suas famílias, participar do cadastramento e do planejamento local, acolher a demanda, realizar a atenção à saúde e a educação em saúde e manter a comunicação com a comunidade. Na prática, a divisão de tarefas entre os profissionais é específica de cada equipe, mas essas atribuições comuns valem para todos. Em prova, a banca cobra a ideia de trabalho em equipe e de vínculo com o território, não a lista de tarefas de cada profissional.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Atenção Básica e ESF: o que a banca cobra',
          colunas: ['Tema', 'Regra', 'Pegadinha'],
          linhas: [
            ['Porta de entrada', 'A AB é o contato preferencial do usuário com o sistema', 'Preferencial, não a única: urgência e outros serviços também são portas de entrada'],
            ['Território', 'Atuação em território definido, com população adscrita à equipe', 'O território define a responsabilidade pela população, não o tipo de doença'],
            ['Prioridade da ESF', 'A ESF é a prioridade para organizar e expandir a AB', 'Prioridade, não exclusividade: outras modalidades de equipe existem'],
            ['Equipe mínima', 'Médico, enfermeiro, técnico ou auxiliar de enfermagem e ACS', 'Equipe mínima, não equipe completa'],
            ['ACS', 'Cadastra famílias e faz visitas domiciliares', 'É agente comunitário, não técnico de enfermagem'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'Cuidado centrado na pessoa, na família e na comunidade.',
          'Longitudinalidade: vínculo e continuidade do cuidado ao longo do tempo.',
          'Coordenação do cuidado e ordenação das redes de atenção.',
          'Territorialização e adscrição da clientela.',
          'Participação social, em articulação com o controle social do SUS (Lei 8.142/1990).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Equipe mínima',
        enunciado:
          'Segundo a PNAB, qual dos profissionais abaixo integra a equipe mínima da Estratégia Saúde da Família? (A) Agente comunitário de saúde. (B) Fisioterapeuta. (C) Psicólogo. (D) Assistente social.',
        resolucao:
          'Alternativa **A**. A equipe mínima de Saúde da Família é formada por médico, enfermeiro, técnico ou auxiliar de enfermagem e ACS. Fisioterapeuta, psicólogo e assistente social podem atuar na atenção básica como apoio, mas não integram o mínimo obrigatório.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a PNAB é **portaria** do Ministério da Saúde, norma infralegal. Lei federal prevalece sobre ela. (b) A **ESF** é prioridade para organizar a AB, mas a AB não se resume à ESF. (c) A AB é o **contato preferencial**, e não o único meio de acesso ao SUS. (d) O ACS é integrante da equipe mínima, com função de vínculo e visitas domiciliares. (e) O financiamento da AB tem regras próprias, em portarias de cada período; se a questão cobrar valores ou modelo de repasse, siga a norma vigente.',
      },
    ],
    fontes: [PNAB],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- redes-raps-pcd ---------- */
  {
    temaId: 'redes-raps-pcd',
    titulo: 'RAPS e Rede de Cuidados à Pessoa com Deficiência',
    resumo:
      'A banca cobra a RAPS (CAPS, urgência, atenção residencial, hospitalar e desinstitucionalização), a regra da Lei 10.216/2001 de que a internação é o último recurso (art. 4º), a Rede de Cuidados à Pessoa com Deficiência e o conceito de deficiência do Estatuto (Lei 13.146/2015, art. 2º).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Rede de Atenção Psicossocial (RAPS)** é o conjunto de serviços do SUS para pessoas com transtornos mentais e com necessidades decorrentes do uso de álcool, crack e outras drogas. Ela foi organizada pela Portaria de Consolidação GM/MS 3/2017, com base na **reforma psiquiátrica** da Lei 10.216/2001. Seus componentes são: **atenção básica** em saúde mental; **atenção psicossocial especializada**, com os CAPS (CAPS I, II, III, CAPS i, infantojuvenil, e CAPS AD, para álcool e drogas); **atenção de urgência e emergência**, com SAMU, UPA e leitos de saúde mental em hospital geral; **atenção residencial de caráter transitório**, com unidades de acolhimento; e **estratégias de desinstitucionalização**, como os Serviços Residenciais Terapêuticos e o programa De Volta para Casa.\n\nO art. 4º da **Lei 10.216/2001** é o ponto mais cobrado: a internação, em qualquer modalidade, só é indicada quando os recursos extra-hospitalares se mostrarem **insuficientes**. O art. 2º manda que, em todo atendimento de saúde mental, a pessoa e seus familiares sejam formalmente informados dos seus direitos, entre eles a proteção contra qualquer forma de abuso e exploração e o sigilo das informações. Essa regra é o eixo da reforma psiquiátrica: o cuidado deve ser comunitário, e a internação deixa de ser a resposta padrão à crise.\n\nA **Rede de Cuidados à Pessoa com Deficiência** tem a atenção básica como porta de entrada, a atenção especializada em reabilitação (como os Centros Especializados em Reabilitação, CER) e a atenção hospitalar. O conceito de **pessoa com deficiência** está no Estatuto (Lei 13.146/2015, art. 2º, caput): quem tem impedimento de longo prazo, de natureza física, mental, intelectual ou sensorial, que, em interação com uma ou mais barreiras, pode obstruir sua participação plena e efetiva na sociedade, em igualdade de condições. A avaliação, quando necessária, é **biopsicossocial** e feita por equipe multiprofissional e interdisciplinar (art. 2º, § 1º).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Componentes da RAPS e da rede da pessoa com deficiência',
          colunas: ['Componente', 'Exemplos', 'Pegadinha'],
          linhas: [
            ['Atenção psicossocial especializada', 'CAPS I, II e III; CAPS i (infantojuvenil); CAPS AD e CAPS AD III', 'CAPS i é para crianças e adolescentes; CAPS AD é para álcool e drogas'],
            ['Urgência e emergência', 'SAMU, UPA, pronto-socorro e leitos de saúde mental em hospital geral', 'A crise também é atendida fora do CAPS'],
            ['Atenção residencial transitória', 'Unidades de acolhimento e serviços em regime residencial', 'É transitória, não moradia definitiva'],
            ['Desinstitucionalização', 'Serviços Residenciais Terapêuticos e De Volta para Casa', 'Visa retirar pessoas de longas internações'],
            ['Reabilitação da pessoa com deficiência', 'Centros Especializados em Reabilitação (CER), órteses, próteses e meios auxiliares de locomoção', 'Órteses e próteses fazem parte da rede'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Quando a internação é indicada?',
        enunciado:
          'Segundo a Lei 10.216/2001, quando a internação psiquiátrica, em qualquer modalidade, é indicada? (A) Sempre que a família solicitar. (B) Somente se os recursos extra-hospitalares se mostrarem insuficientes. (C) Sempre que houver diagnóstico de transtorno mental grave. (D) Apenas por decisão do gestor do hospital.',
        resolucao:
          'Alternativa **B**, art. 4º. O pedido da família (A) e o diagnóstico (C) não bastam por si. A internação é o último recurso, e a decisão não cabe só ao gestor do hospital (D).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a RAPS é organizada por **portaria** (Portaria de Consolidação GM/MS 3/2017); a norma legal é a Lei 10.216/2001. (b) **CAPS i** é infantojuvenil; **CAPS AD** é para álcool e drogas. (c) A internação é o **último** recurso (art. 4º), e não a porta de entrada. (d) Pessoa com deficiência é conceito de **impedimento de longo prazo somado a barreiras** (Lei 13.146, art. 2º, caput). (e) A avaliação da deficiência é **biopsicossocial** e interdisciplinar, não só médica. (f) O CAPS coordena o cuidado no território e organiza o projeto terapêutico da pessoa; não é apenas um local de atendimento diário.',
      },
    ],
    fontes: [
      'Lei 10.216/2001 (Planalto): planalto.gov.br/ccivil_03/leis/leis_2001/l10216.htm',
      'Lei 13.146/2015, Estatuto da Pessoa com Deficiência, art. 2º (Planalto): planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm',
      'RAPS: Portaria de Consolidação GM/MS 3/2017 (conferir a versão vigente)',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- renast-cerest ---------- */
  {
    temaId: 'renast-cerest',
    titulo: 'RENAST, CEREST e PNSTT',
    resumo:
      'A banca cobra a política de saúde do trabalhador (PNSTT), a rede que a executa (RENAST) e os CEREST como referência técnica, além da notificação de agravos relacionados ao trabalho (Lei 6.259/1975, art. 8º) e da CAT, que é dever da empresa (Lei 8.213/1991, art. 22).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **saúde do trabalhador** é, pela Lei 8.080 (art. 6º, § 3º), um conjunto de ações de **vigilância** voltadas a promover, proteger, recuperar e reabilitar trabalhadores expostos a riscos do trabalho. A CF (art. 200, II) a põe entre as competências do SUS. Por isso ela é tratada como vigilância em saúde, e não só como tema previdenciário ou de empresa.\n\nA **Política Nacional de Saúde do Trabalhador e da Trabalhadora (PNSTT)** foi instituída pela Portaria GM/MS 1.823/2012 e orienta a atenção aos trabalhadores em todos os níveis do SUS. Para executá-la existe a **Rede Nacional de Atenção Integral à Saúde do Trabalhador (RENAST)**, criada pela Portaria GM/MS 1.679/2002, que articula a atenção básica, a atenção especializada e a vigilância.\n\nOs **Centros de Referência em Saúde do Trabalhador (CEREST)**, estaduais e regionais, têm papel de referência técnica: apoio matricial às equipes da atenção básica, investigação de acidentes e doenças relacionadas ao trabalho, vigilância e capacitação. Muitos também prestam atendimento especializado, mas a função que a banca cobra é a de referência e apoio à rede.\n\nA notificação é o ponto mais cobrado. Pelo art. 8º da **Lei 6.259/1975**, a notificação de casos suspeitos ou confirmados de doenças de notificação compulsória é obrigatória para médicos e demais profissionais de saúde no exercício da profissão. As doenças e os agravos relacionados ao trabalho entram nas listas de notificação do Ministério da Saúde, que são atualizadas. O acidente de trabalho tem outro fluxo: a **CAT** é obrigação da **empresa**, pelo art. 22 da **Lei 8.213/1991**, feita até o primeiro dia útil seguinte ao da ocorrência, e de forma imediata em caso de morte. Em prova, identifique o responsável por cada fluxo: a empresa comunica o acidente, o profissional notifica o agravo, e a rede do trabalhador apoia o atendimento e a investigação.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Quem faz o quê na saúde do trabalhador',
          colunas: ['Instrumento', 'Função', 'Pegadinha'],
          linhas: [
            ['PNSTT (Portaria GM/MS 1.823/2012)', 'Política nacional: diretrizes para a atenção aos trabalhadores no SUS', 'É política por portaria, não lei'],
            ['RENAST (Portaria GM/MS 1.679/2002)', 'Rede que articula atenção básica, especializada e vigilância', 'É uma rede, não um serviço único'],
            ['CEREST', 'Referência técnica, apoio matricial, investigação e capacitação', 'Função de referência e apoio à rede'],
            ['Notificação compulsória (Lei 6.259/1975, art. 8º)', 'Médicos e demais profissionais notificam casos suspeitos ou confirmados', 'Dever legal do profissional, que não depende de autorização do paciente'],
            ['CAT (Lei 8.213/1991, art. 22)', 'Comunicação do acidente de trabalho à Previdência', 'É dever da empresa, não do médico; prazo: primeiro dia útil seguinte'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Acidente de trabalho: quem comunica e em que prazo?',
        enunciado:
          'Um trabalhador sofre acidente de trabalho numa sexta-feira, às 15h. Pela Lei 8.213/1991, em que prazo a empresa deve comunicar o acidente à Previdência, e o que muda em caso de morte?',
        resolucao:
          'A empresa comunica até o **primeiro dia útil seguinte** ao da ocorrência, ou seja, até a segunda-feira seguinte, salvo feriado (art. 22). Em caso de morte, a comunicação é **imediata**, feita à autoridade competente. Ponto de prova: a obrigação é da empresa, e não do médico que atende o trabalhador.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) PNSTT e RENAST são **portarias** do Ministério da Saúde, e não leis. (b) A saúde do trabalhador é **vigilância** do SUS (Lei 8.080, art. 6º, § 3º; CF, art. 200, II). (c) A **CAT** é da empresa; a notificação de agravo relacionado ao trabalho é do profissional de saúde. Não confunda os dois fluxos. (d) O CEREST é referência e apoio à rede. (e) O pedido de sigilo do paciente não afasta o dever legal de notificar. (f) Quando a questão tratar de nexo causal ou de benefício, o tema é de perícia e previdência, e não de vigilância do SUS.',
      },
    ],
    fontes: [
      'Lei 8.080/1990, art. 6º, § 3º (Planalto): planalto.gov.br/ccivil_03/leis/l8080.htm',
      'Lei 6.259/1975, arts. 7º, 8º e 14 (Planalto): planalto.gov.br/ccivil_03/leis/l6259.htm',
      'Lei 8.213/1991, art. 22 (Planalto): planalto.gov.br/ccivil_03/leis/l8213cons.htm',
      'Portarias GM/MS 1.679/2002 (RENAST) e 1.823/2012 (PNSTT), conferir a versão vigente',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- vigilancia-notificacao ---------- */
  {
    temaId: 'vigilancia-notificacao',
    titulo: 'Vigilância em saúde e notificação compulsória',
    resumo:
      'A banca cobra as frentes da vigilância em saúde (sanitária, epidemiológica e do trabalhador, Lei 8.080, art. 6º) e o dever de notificação compulsória dos profissionais (Lei 6.259/1975, arts. 7º e 8º), com a lista do Ministério da Saúde e o registro no SINAN.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **vigilância em saúde** reúne frentes definidas pela Lei 8.080 (art. 6º). A **vigilância sanitária** (§ 1º) elimina, reduz ou previne riscos ligados a bens e serviços em todas as etapas, do produto ao consumo. A **vigilância epidemiológica** (§ 2º) conhece, detecta ou previne alterações nos fatores que afetam a saúde e recomenda medidas de prevenção e controle. A **saúde do trabalhador** (§ 3º) é a terceira frente, tratada no tema anterior. A Agência Nacional de Vigilância Sanitária (Anvisa) é a autoridade sanitária federal, e a vigilância epidemiológica é executada pelos três níveis do SUS.\n\nA **notificação compulsória** é regulada pela **Lei 6.259/1975**. O art. 7º define os casos que devem ser notificados: os suspeitos ou confirmados de doenças que podem exigir isolamento ou quarentena segundo o Regulamento Sanitário Internacional, e os de doenças constantes de lista elaborada pelo Ministério da Saúde para cada Unidade da Federação, atualizada periodicamente. A lista inclui o “agravo inusitado à saúde” (§ 1º). O art. 8º define quem notifica: qualquer cidadão deve informar à autoridade sanitária local, e a notificação é **obrigatória para médicos e demais profissionais de saúde** no exercício da profissão, além de dirigentes de instituições públicas e privadas de saúde e ensino.\n\nA vigilância epidemiológica funciona como um **ciclo**: coleta e processamento dos dados, análise e interpretação, recomendação de medidas de controle e divulgação das informações. A investigação de cada caso notificado, com a busca da fonte de infecção e dos contatos, é uma das etapas desse ciclo.\n\nO **SINAN**, Sistema de Informação de Agravos de Notificação, é o registro nacional das notificações, que alimenta a investigação e as medidas de controle. Os prazos de notificação variam conforme a doença e estão na lista vigente. Em prova, guarde o dever de notificar e a existência de prazos diferentes, sem decorar a lista.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Vigilância em saúde: frentes e instrumentos',
          colunas: ['Frente ou instrumento', 'Base legal', 'Pegadinha'],
          linhas: [
            ['Vigilância sanitária', 'Lei 8.080, art. 6º, § 1º', 'Atua do produto ao consumo, em todas as etapas'],
            ['Vigilância epidemiológica', 'Lei 8.080, art. 6º, § 2º', 'Trata de doenças e dos fatores que as causam'],
            ['Saúde do trabalhador', 'Lei 8.080, art. 6º, § 3º', 'É vigilância, não só benefício'],
            ['Notificação compulsória', 'Lei 6.259/1975, arts. 7º e 8º', 'Dever do profissional e das instituições; a lista é do Ministério da Saúde'],
            ['Registro dos casos', 'SINAN (sistema de informação)', 'É o sistema de registro, e não a lei que obriga a notificar'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Sigilo não afasta a notificação',
        enunciado:
          'Um médico atende paciente com caso confirmado de doença de notificação compulsória. O paciente pede sigilo, e o médico deixa de notificar. Qual é a conduta correta, segundo a Lei 6.259/1975?',
        resolucao:
          'O médico **deve notificar**. O art. 8º torna a notificação obrigatória para médicos e demais profissionais de saúde no exercício da profissão. O pedido do paciente não afasta esse dever legal, e descumprir a lei constitui **infração sanitária** (art. 14), sem prejuízo de outras sanções.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) vigilância **sanitária** trata de bens e serviços; vigilância **epidemiológica** trata de doenças e de seus fatores. (b) Qualquer cidadão deve informar casos (art. 8º, caput), mas a notificação **obrigatória** é a dos profissionais e instituições. (c) A lista de doenças é do Ministério da Saúde e muda; não a decore como fixa. (d) Descumprir a lei é **infração sanitária** (art. 14). (e) A Lei 6.259/1975 é a lei da notificação; a Lei 8.080 define as frentes de vigilância. Não troque as duas.',
      },
    ],
    fontes: [
      'Lei 8.080/1990, art. 6º, §§ 1º a 3º (Planalto): planalto.gov.br/ccivil_03/leis/l8080.htm',
      'Lei 6.259/1975, arts. 7º, 8º e 14 (Planalto): planalto.gov.br/ccivil_03/leis/l6259.htm',
      'Lista nacional de doenças de notificação compulsória do Ministério da Saúde (versão vigente)',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- sus-financiamento ---------- */
  {
    temaId: 'sus-financiamento',
    titulo: 'Financiamento, planejamento e pactuação do SUS (LC 141/2012)',
    resumo:
      'A banca cobra os percentuais mínimos da LC 141/2012 (União pelo valor do ano anterior corrigido pelo PIB, Estados 12%, Municípios 15%), o que conta e o que não conta como ação de saúde (arts. 2º a 4º), o fundo de saúde e a pactuação entre gestores (CIT, CIB e CIR), além do planejamento ascendente.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O financiamento é tratado no art. 198, §§ 2º e 3º, da CF, que remeteu os percentuais mínimos a **lei complementar**, reavaliada pelo menos a cada cinco anos. Essa lei é a **LC 141/2012**. Ela define o que é ação e serviço público de saúde (art. 2º), o que compõe a despesa (art. 3º) e o que não pode ser contado (art. 4º). Entre os que não contam estão aposentadorias e pensões, merenda escolar, limpeza urbana e saneamento custeado por taxas ou tarifas.\n\nOs percentuais são estes. A **União** aplica o valor empenhado no ano anterior, corrigido pelo menos pela **variação nominal do PIB** (art. 5º), e não um percentual da receita. Os **Estados** aplicam 12% da base de impostos e transferências, descontadas as parcelas repassadas aos Municípios (art. 6º). O **DF** aplica 12% da arrecadação direta de impostos que não se separam entre base estadual e municipal (art. 8º). Os **Municípios** aplicam 15% (art. 7º). A redação atual dos arts. 6º e 7º, alterada pela LC 227/2026, passou a incluir a parcela do imposto do art. 156-A da CF (IBS) na base de cálculo. Confira a redação vigente antes de cobrar valores exatos.\n\nOs recursos vão aos **fundos de saúde** (art. 16 da LC 141). O Fundo de Saúde deve ser instituído por lei e é a unidade orçamentária e gestora dos recursos (art. 14). Ele é o canal dos repasses fundo a fundo da Lei 8.142 (art. 3º), cujo recebimento exige os requisitos do art. 4º daquela lei. A **pactuação** entre gestores acontece nas comissões: a **CIT** (nacional), a **CIB** (estadual) e a **CIR** (regional, vinculada à Secretaria Estadual, Decreto 7.508, art. 30, III). A Lei 8.080 (art. 14-A) diz que CIT e CIB são foros de negociação entre gestores.\n\nO planejamento é ascendente, do nível local ao federal (Lei 8.080, art. 36), e o plano de saúde é a base das atividades de cada esfera (art. 36, § 1º).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Percentuais mínimos de aplicação em ações e serviços públicos de saúde (LC 141/2012)',
          colunas: ['Ente', 'Regra', 'Pegadinha'],
          linhas: [
            ['União', 'Valor empenhado no ano anterior, corrigido pelo menos pela variação nominal do PIB (art. 5º)', 'Não é percentual da receita'],
            ['Estados', '12% da base de impostos e transferências, descontadas as parcelas repassadas aos Municípios (art. 6º)', 'Desconta-se o que vai para os Municípios'],
            ['Distrito Federal', '12% da arrecadação direta de impostos que não se separam entre base estadual e municipal (art. 8º)', 'Regra própria do DF'],
            ['Municípios', '15% da base de impostos e transferências (art. 7º)', 'Municípios: 15%, não 12%. A base foi alterada pela LC 227/2026'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Qual é o mínimo do município?',
        enunciado:
          'Um município quer saber quanto deve aplicar em ações e serviços públicos de saúde, em percentual da base de impostos e transferências. Segundo a LC 141/2012, qual é o percentual mínimo?',
        resolucao:
          '**15%**, art. 7º. Estados e DF aplicam 12% (arts. 6º e 8º), e a União segue outra regra, o valor do ano anterior corrigido pela variação nominal do PIB (art. 5º). A pegadinha típica é trocar 15% por 12% ou aplicar a regra da União ao município.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **União**: valor do ano anterior mais variação nominal do PIB, e não percentual da receita. (b) **Estados 12%** e **Municípios 15%** (arts. 6º e 7º). (c) Saneamento custeado por tarifa ou taxa não conta como ação de saúde (art. 4º). (d) **CIT** e **CIB** negociam (Lei 8.080, art. 14-A); quem delibera é o Conselho de Saúde (Lei 8.142). (e) A base de cálculo mudou com a LC 227/2026: a prova pode cobrar a redação nova, então confira o texto vigente.',
      },
    ],
    fontes: [CF, LC141, L8080, L8142, D7508],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- sus-politicas ---------- */
  {
    temaId: 'sus-politicas',
    titulo: 'Políticas de saúde: PNH, Promoção da Saúde, Segurança do Paciente e outras',
    resumo:
      'A banca cobra as políticas transversais do SUS: a Política Nacional de Humanização (PNH), a Política Nacional de Promoção da Saúde (PNPS) e o Programa Nacional de Segurança do Paciente (PNSP), além de políticas para populações específicas. O foco é o objetivo e os instrumentos de cada uma.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Política Nacional de Humanização (PNH)**, conhecida como HumanizaSUS, busca mudar a forma de cuidar e de gerir o SUS com base em valores como autonomia, corresponsabilidade e participação. Seus dispositivos principais são o **acolhimento**, a **clínica ampliada**, a **cogestão** (gestão participativa), a **valorização do trabalhador** e a **defesa dos direitos dos usuários**, além da ambiência. O acolhimento da PNH é uma escuta qualificada e responsável, e não se confunde com a triagem por risco, que é um procedimento técnico.\n\nA **Política Nacional de Promoção da Saúde (PNPS)**, atualizada pela Portaria GM/MS 2.446/2014, atua sobre os determinantes sociais e sobre os ambientes e estilos de vida que influenciam a saúde. Seus princípios são **equidade**, **participação social**, **sustentabilidade** e **intersetorialidade**. A promoção vai além da assistência e da educação em saúde, conforme prevê a própria Lei 8.080 ao tratar os determinantes sociais (art. 3º).\n\nO **Programa Nacional de Segurança do Paciente (PNSP)**, instituído pela Portaria GM/MS 529/2013, visa à prevenção de eventos adversos e à redução de danos evitáveis na assistência. Entre os seis protocolos básicos estão a identificação do paciente, a higiene das mãos, a cirurgia segura, a prevenção de quedas, a prevenção de úlcera por pressão e a segurança na prescrição, no uso e na administração de medicamentos. A notificação de eventos é feita com foco no aprendizado, e não na punição. A cultura de segurança exige analisar as causas de cada evento, identificar as barreiras que falharam e adotar medidas para que o erro não se repita.\n\nHá ainda políticas para populações específicas, como a **Política Nacional de Saúde Integral da População Negra** (Portaria GM/MS 992/2009), que trata do enfrentamento do racismo institucional, e a **Política Nacional de Saúde Integral LGBT** (2011), voltada à atenção sem discriminação. A cobrança costuma ser de conceito: o que cada política busca e para quem.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Políticas do SUS que a banca mais cobra',
          colunas: ['Política', 'Foco', 'Pegadinha'],
          linhas: [
            ['PNH (HumanizaSUS)', 'Acolhimento, clínica ampliada, cogestão e valorização do trabalhador', 'Acolhimento é escuta qualificada, não triagem por risco'],
            ['PNPS (Portaria GM/MS 2.446/2014)', 'Promoção da saúde sobre os determinantes, com intersetorialidade', 'Promoção vai além da educação em saúde'],
            ['PNSP (Portaria GM/MS 529/2013)', 'Prevenção de eventos adversos; seis protocolos básicos', 'O foco é aprendizado, não punição'],
            ['PNSIPN (Portaria GM/MS 992/2009)', 'Equidade e enfrentamento do racismo institucional', 'Política para população específica, não um serviço isolado'],
            ['Saúde integral LGBT (2011)', 'Atenção sem discriminação e com acesso equânime', 'Trata de equidade e acesso, não de tratamento específico'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Qual política trata de eventos adversos?',
        enunciado:
          'Um hospital registra a queda de um paciente, sem dano grave, e quer um programa que oriente a notificação e a prevenção de eventos adversos na assistência. Qual política do SUS trata desse tema?',
        resolucao:
          'O **Programa Nacional de Segurança do Paciente** (Portaria GM/MS 529/2013). A PNH trata da humanização do cuidado, e a PNPS, da promoção da saúde. Nenhuma das duas tem como eixo a prevenção de eventos adversos.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) PNH: **acolhimento** é escuta e responsabilização, e não triagem por risco. (b) PNPS: **promoção** atua sobre determinantes sociais, não só sobre educação em saúde. (c) PNSP: o foco é a **prevenção de eventos adversos**, e não a punição de profissionais. (d) Essas políticas são **portarias** ou programas, e não leis; a lei que estrutura o SUS continua sendo a Lei 8.080. (e) Diante de uma questão, identifique primeiro o objetivo da política, e só depois o número da norma. (f) Gestão de risco e cultura de segurança são o conteúdo da PNSP; não confunda com a responsabilização individual do profissional.',
      },
    ],
    fontes: [
      'Política Nacional de Humanização (HumanizaSUS), portal gov.br/saude',
      'PNPS, Portaria GM/MS 2.446/2014 (conferir a versão vigente)',
      'PNSP, Portaria GM/MS 529/2013',
      'Lei 8.080/1990, art. 3º (determinantes sociais): planalto.gov.br/ccivil_03/leis/l8080.htm',
    ],
    atualizadoEm: ATUALIZADO,
  },
];
