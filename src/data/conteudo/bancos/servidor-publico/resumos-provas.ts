import type { ResumoTema } from '../../../types';
import { F_8112, F_CF } from './fontes';

/** Resumos das provas reais (matéria geral): temas novos e bloco "Como cai nas provas". */

const ATUALIZADO_PROVA = '2026-12-11';

const F_12618 =
  'BRASIL. Lei nº 12.618, de 30 de abril de 2012 (texto compilado). https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12618.htm';
const F_13460 =
  'BRASIL. Lei nº 13.460, de 26 de junho de 2017 (texto compilado). https://planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13460.htm';
const F_9203 =
  'BRASIL. Decreto nº 9.203, de 22 de novembro de 2017 (política de governança da administração pública federal). https://legis.senado.leg.br/norma/26288727';
const F_13303 =
  'BRASIL. Lei nº 13.303, de 30 de junho de 2016 (estatuto jurídico das empresas públicas e sociedades de economia mista). https://www.planalto.gov.br/ccivil_03/_Ato2015-2018/2016/Lei/L13303.htm';

export const RESUMOS_PROVA: ResumoTema[] = [
  /* ---------- srv-programa-gestao ---------- */
  {
    temaId: 'srv-programa-gestao',
    titulo: 'Programa de Gestão e Desempenho (IN 65/2020) e avaliação de servidores',
    resumo:
      'A banca cobra os objetivos do programa, a regra de ajuda de custo (só com mudança de domicílio) e a gestão de desempenho por metas e entregas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **Programa de Gestão** organiza o trabalho por **metas e entregas**, com **acompanhamento por resultados**, em modalidade de teletrabalho ou presencial. A norma cobrada nas provas é a **IN SGP/ME nº 65/2020**, que traz os objetivos do programa.\n\nUm dos objetivos é contribuir para a **redução de custos no poder público**, ao lado da promoção da produtividade e da qualidade das entregas. Ganho de custo é objetivo da política, e não garantia de vantagem financeira para o participante.\n\nAtenção de vigência: a IN 65/2020 foi substituída por normas posteriores (a IN SGP-SEGES/SEDGG/ME nº 89/2022 a sucedeu e foi revogada em janeiro de 2023). O PGD hoje é regido, entre outras, pela IN Conjunta SEGES-SGP-SRT/MGI nº 24/2023, alterada depois. A banca pode citar a versão da época da prova: compare com o texto do enunciado e confira a norma em vigor no portal gov.br do servidor.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Ponto', 'Regra', 'Pegadinha'],
          linhas: [
            ['Objetivo do programa', 'Redução de custos no poder público e foco em entregas', 'Não é benefício financeiro ao participante'],
            ['Ajuda de custo', 'Exige mudança de domicílio em caráter permanente (Lei 8.112, art. 53)', 'Participar do programa não cria o direito sem mudança de domicílio'],
            ['Diária', 'Cobre deslocamento temporário a serviço, fora da sede', 'Não se confunde com ajuda de custo, que é de instalação'],
            ['Gestão de desempenho', 'Metas e entregas definidas em plano de trabalho, com acompanhamento e avaliação das entregas', 'Mede entrega e resultado, e não a frequência do servidor'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Item no estilo Cebraspe',
        enunciado:
          'Um servidor participante do programa, que continua lotado na mesma cidade e não muda de domicílio, pede ajuda de custo para a instalação no novo regime de trabalho. Certo ou errado: a ajuda de custo é devida por ser participante do programa.',
        resolucao:
          'Errado. A ajuda de custo depende de mudança de domicílio em caráter permanente, nos termos do art. 53 da Lei 8.112/1990. Participar do programa não cria esse direito.',
      },
      {
        tipo: 'atencao',
        texto:
          'Confundir **ajuda de custo** (instalação, com mudança de domicílio) com **diária** (deslocamento temporário a serviço). Em item sobre o programa, a banca usa a palavra “ajuda” para testar essa diferença.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas 3 questões de prova analisadas, o tema aparece com a norma do programa e a regra de ajuda de custo. A banca associa os objetivos do programa à redução de custos e testa a ajuda de custo sem mudança de domicílio. Na gestão de desempenho, o foco é o plano de trabalho e a avaliação das entregas, e não a frequência. A amostra é pequena: use o texto da norma citada no enunciado.',
      },
    ],
    fontes: [
      'BRASIL. Instrução Normativa SGP/ME nº 65/2020 (Programa de Gestão; versão citada nas provas, substituída por normas posteriores).',
      F_8112,
    ],
    atualizadoEm: ATUALIZADO_PROVA,
  },

  /* ---------- srv-previdencia-complementar ---------- */
  {
    temaId: 'srv-previdencia-complementar',
    titulo: 'Previdência complementar do servidor federal (Lei 12.618/2012)',
    resumo:
      'A banca cobra quem é patrocinador, o limite da contribuição da União (até 8,5% da parcela acima do teto do RGPS), a existência de uma entidade fechada por Poder e a migração facultativa para quem já era servidor.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A Constituição prevê **regime de previdência complementar** para os servidores (art. 40, § 15). A **Lei 12.618/2012** o instituiu para os **servidores federais titulares de cargo efetivo**. O regime é **complementar**: o **RGPS** (INSS) paga benefícios até o **teto**, e a previdência complementar cobre a parcela do salário que supera esse teto.\n\nO **patrocinador** é a **União**, suas **autarquias** e suas **fundações** (art. 2º). A contribuição do patrocinador é **limitada**: a União iguala a contribuição do servidor até **8,5%** da parcela do salário acima do teto. Se o servidor contribuir menos, a União iguala o que ele contribui; se contribuir mais, a União para em 8,5%.\n\nA lei autoriza uma **entidade fechada** de previdência complementar **por Poder**: Funpresp-Exe (Executivo), Funpresp-Leg (Legislativo) e Funpresp-Jud (Judiciário). São **fundações com personalidade jurídica de direito privado** (art. 4º, § 1º, I).\n\nQuem ingressou no serviço público após a instituição do regime fica **sujeito** a ele quando a remuneração supera o teto do RGPS, com inscrição automática (art. 1º, § 2º). Quem já era servidor pode **optar pela migração**, que é **facultativa**.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Ponto', 'Regra', 'Pegadinha'],
          linhas: [
            ['Patrocinador', 'União, autarquias e fundações', 'Estados e municípios não são patrocinadores pela lei federal'],
            ['Contribuição da União', 'Iguala a contribuição do servidor até 8,5% da parcela acima do teto do RGPS', 'Não é ilimitada: acima de 8,5%, a União não acompanha'],
            ['Entidades', 'Uma entidade fechada por Poder: Funpresp-Exe, Funpresp-Leg e Funpresp-Jud', 'A lei não veda a criação; ela autoriza uma entidade por Poder'],
            ['Migração', 'Para quem já era servidor, a opção é facultativa', 'Quem ingressa depois, acima do teto do RGPS, é inscrito automaticamente, sem opção'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Item no estilo Cebraspe',
        enunciado:
          'A Lei 12.618/2012 veda a criação de fundação de previdência complementar para os servidores públicos federais. Certo ou errado.',
        resolucao:
          'Errado. A lei autoriza a criação de entidades fechadas, uma por Poder (Executivo, Legislativo e Judiciário). A vedação não existe.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Cálculo do patrocinador',
        enunciado:
          'Um servidor federal contribui com 12% sobre a parcela do salário acima do teto do RGPS. Qual é a contribuição máxima da União, pelo limite da lei?',
        resolucao:
          'A União iguala a contribuição do servidor até 8,5% da parcela acima do teto. Como o servidor contribui 12%, a União para no limite de 8,5%.',
      },
      {
        tipo: 'atencao',
        texto:
          'Não confunda **teto do RGPS** (limite dos benefícios do INSS) com **teto remuneratório** (limite da remuneração no serviço público). A previdência complementar incide sobre a parcela que supera o teto do RGPS.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** as 4 questões analisadas são todas de Cebraspe, de 2024, e tratam da mesma lei. Os padrões são o limite de 8,5% do patrocinador, a migração facultativa para quem já era servidor e a afirmação falsa de que a lei veda a criação de entidade complementar. A banca também testa itens sobre a remuneração de dirigentes e a cessão de servidor participante. Como a amostra é pequena, leia o texto compilado da lei, porque esses itens são literais.',
      },
    ],
    fontes: [F_12618, F_CF],
    atualizadoEm: ATUALIZADO_PROVA,
  },

  /* ---------- srv-departamentalizacao (sem bloco "Como cai": menos de 3 questões) ---------- */
  {
    temaId: 'srv-departamentalizacao',
    titulo: 'Administração: departamentalização e estrutura organizacional',
    resumo:
      'A banca cobra os tipos de departamentalização (funcional, por produto ou serviço, geográfica, por clientes e matricial), a vantagem e a desvantagem de cada um, e as características da organização formal moderna.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Departamentalização** é o agrupamento das atividades em unidades (departamentos, seções, grupos de trabalho). O critério escolhido define onde ficam a **especialização**, a **coordenação** e a **visão do todo**. Não existe critério perfeito: cada um ganha em uma dimensão e perde em outra, e é isso que a banca cobra.\n\nA **organização formal moderna**, na linha de Max Weber, tem **divisão do trabalho**, **hierarquia funcional**, **regras formalizadas** e **impessoalidade**, com seleção pela competência técnica. A busca pela **eficiência** na prestação do serviço público é o objetivo declarado dessa estrutura.\n\nDentro de uma organização, unidades internas também podem atuar como **fornecedoras** ou **clientes** umas das outras. Essa relação de cliente interno aparece em questões sobre a estrutura.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Critério', 'Vantagem', 'Desvantagem e pegadinha'],
          linhas: [
            ['Funcional (por função ou processo)', 'Especialização e economia de escala', 'Reduz a visão do todo e gera conflito entre áreas'],
            ['Produto ou serviço', 'Visão integral do resultado de cada produto', 'Duplica funções de apoio em cada unidade'],
            ['Geográfica (território)', 'Adapta-se às peculiaridades locais e aproxima o serviço', 'Pode duplicar estruturas por região'],
            ['Clientes', 'Foca a necessidade do público atendido', 'Pode fragmentar o atendimento entre unidades'],
            ['Matricial', 'Une a especialização funcional ao foco em projeto ou produto', 'Dupla subordinação: gera conflito de comando e exige coordenação'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão no estilo FGV',
        enunciado:
          'Uma organização de saúde agrupa suas unidades por função: apoio administrativo, ensino e pesquisa, e atenção à saúde. Qual é a vantagem típica desse critério e qual é a desvantagem?',
        resolucao:
          'Vantagem: maior proveito de especializações e economia de escala. Desvantagem: a visão integral do serviço se perde, e os departamentos entram em conflito pela prioridade de recursos e de metas.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Item no estilo Cebraspe',
        enunciado:
          'Na estrutura departamentalizada por produto, cada unidade tende a manter as próprias funções de apoio. Certo ou errado.',
        resolucao:
          'Certo. O critério por produto dá visão integral de cada produto, ao custo de duplicar funções de apoio nas unidades.',
      },
      {
        tipo: 'atencao',
        texto:
          'Não trate a departamentalização como “o melhor critério”. A banca troca a vantagem de um critério pela de outro: a especialização é do critério funcional; a visão integral do resultado é do critério por produto ou serviço.',
      },
    ],
    fontes: [
      'Teoria geral da administração (departamentalização e modelo burocrático de Max Weber). Obras com edição não identificada: confira a bibliografia do edital.',
    ],
    atualizadoEm: ATUALIZADO_PROVA,
  },

  /* ---------- srv-gestao-pessoas ---------- */
  {
    temaId: 'srv-gestao-pessoas',
    titulo: 'Administração: gestão de pessoas, liderança e recompensas',
    resumo:
      'A banca cobra motivação (Maslow e Herzberg), estilos de liderança (Caminho-Meta e situacional), competências (conhecimento, habilidade e atitude) e a percepção de justiça nas recompensas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **gestão de pessoas** trata de recrutar, desenvolver, avaliar e recompensar. Nas provas, o foco é a **motivação**, ou seja, o que move a pessoa e como a organização a aciona.\n\nA **pirâmide de Maslow** organiza as necessidades em cinco níveis: **fisiológicas, de segurança, sociais, de estima e de autorrealização**. A teoria as apresenta em sequência, da base ao topo. **Herzberg** separa os **fatores higiênicos** (salário, condições de trabalho, supervisão), que evitam a insatisfação, dos **fatores motivadores** (reconhecimento, responsabilidade, crescimento), que geram satisfação.\n\nNa **liderança**, a **Teoria Caminho-Meta** (House) descreve quatro comportamentos: **diretivo**, **apoiador**, **participativo** e **orientado para resultados**. A **liderança situacional** (Hersey e Blanchard) ajusta o estilo à **maturidade** do liderado: dirigir, vender, participar ou delegar.\n\n**Competência** combina **saber** (conhecimento), **saber fazer** (habilidade) e **querer fazer** (atitude e comprometimento). A competência **interpessoal** é a habilidade de lidar com outras pessoas de forma adequada às necessidades da situação.\n\nNas **recompensas**, a **teoria da equidade** (Adams) mostra que o servidor compara o que entrega e recebe com o que os outros recebem. Critérios pouco transparentes ou desiguais geram **sensação de injustiça** e desmotivam.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Teoria ou conceito', 'Ponto cobrado', 'Pegadinha'],
          linhas: [
            ['Maslow', 'Cinco níveis em sequência, do fisiológico à autorrealização', 'A banca inverte a ordem ou diz que o nível mais alto vem primeiro'],
            ['Herzberg', 'Higiênicos evitam insatisfação; motivadores geram satisfação', 'Salário é fator higiênico, não motivador'],
            ['Caminho-Meta', 'Diretivo, apoiador, participativo e orientado para resultados', 'O estilo se escolhe conforme o liderado e a tarefa'],
            ['Situacional', 'Estilo ajustado à maturidade do liderado', 'Delegar é para liderado maduro, não para quem está começando'],
            ['Equidade', 'Comparação entre o que se entrega e o que se recebe, em relação aos outros', 'Diferenciação sem critério claro gera injustiça percebida'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Item no estilo Cebraspe',
        enunciado:
          'Segundo a pirâmide de Maslow, a satisfação das necessidades de estima deve ocorrer antes da satisfação das necessidades fisiológicas. Certo ou errado.',
        resolucao:
          'Errado. A teoria apresenta as necessidades fisiológicas na base, antes; as de estima vêm depois, mais perto do topo.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Caso de liderança',
        enunciado:
          'Um gestor define tarefas, prazos e padrões claros para um servidor recém-chegado, sem consultá-lo antes. Qual estilo da Teoria Caminho-Meta ele adota?',
        resolucao:
          'O estilo diretivo. Ele organiza as tarefas e dá diretrizes claras, o que convém a quem está começando.',
      },
      {
        tipo: 'atencao',
        texto:
          'Em item de motivação, a banca troca **higiênico** por **motivador**. Salário é higiênico: a falta gera insatisfação, mas o pagamento sozinho não produz motivação duradoura, segundo Herzberg.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** das 9 questões analisadas, a maioria é de Cebraspe e de FGV, com quatro temas: estilos de liderança (Caminho-Meta e situacional), funções do líder, motivação (Maslow e Herzberg) e competências. A banca descreve o comportamento do líder e pede o nome do estilo; afirma que Maslow tem ordem invertida; e trata a diferenciação de recompensas sem critério como fonte de injustiça. Em competências, a pegadinha está entre conhecimento, habilidade e atitude. Compare sempre a alternativa com a definição da teoria.',
      },
    ],
    fontes: [
      'MASLOW, Abraham H. A theory of human motivation (1943).',
      'HERZBERG, Frederick. The motivation to work (1959).',
      'HOUSE, Robert J. A path-goal theory of leader effectiveness (1971).',
      'ADAMS, J. Stacy. Toward an understanding of inequity (1963).',
    ],
    atualizadoEm: ATUALIZADO_PROVA,
  },

  /* ---------- srv-gestao-publica ---------- */
  {
    temaId: 'srv-gestao-publica',
    titulo: 'Gestão pública: participação social e accountability',
    resumo:
      'A banca cobra a participação social (CF, Lei 13.460/2017 e controle social) e a accountability como conjunto de transparência, prestação de contas e responsabilização, sem tratá-las como coisas separadas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **participação social** é a forma de a administração pública ouvir o cidadão e aproveitar o conhecimento e a experiência dele na decisão e no controle. A Constituição trata da **participação do usuário** na administração direta e indireta, das reclamações sobre serviços públicos e do acesso a registros e informações (art. 37, § 3º). No SUS, a **participação da comunidade** é diretriz (art. 198, III).\n\nA **Lei 13.460/2017** estabelece normas básicas para a **participação, a proteção e a defesa dos direitos do usuário** dos serviços públicos, nas administrações da União, dos estados, do Distrito Federal e dos municípios.\n\n**Accountability** é a obrigação de o agente público prestar contas e responder pelos seus atos. Ela se desdobra em três dimensões que andam juntas: **transparência** (dar acesso à informação), **prestação de contas** (explicar o que foi feito e como) e **responsabilização** (sofrer consequências quando algo está errado).\n\nNa **governança pública**, o Decreto 9.203/2017 define governança como o conjunto de mecanismos de **liderança, estratégia e controle** para avaliar, direcionar e monitorar a gestão na administração federal direta, autárquica e fundacional.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Conceito', 'O que é', 'Pegadinha'],
          linhas: [
            ['Transparência', 'Acesso à informação sobre a atuação pública', 'Informar não é explicar nem responder'],
            ['Prestação de contas', 'Explicar decisões, recursos e resultados', 'Não traz, por si, consequência para o agente'],
            ['Responsabilização', 'Consequências para quem descumpre o dever público', 'Exige apuração e sanção; divulgar não basta'],
            ['Participação do usuário', 'Ouvir, reclamar e propor, conforme a Lei 13.460/2017', 'Vale para a administração direta e indireta de todos os entes'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Item no estilo Cebraspe',
        enunciado:
          'Os princípios de accountability, como transparência e responsabilização, devem ser tratados de forma isolada, pois prestação de contas e responsabilidade são conceitos distintos. Certo ou errado.',
        resolucao:
          'Errado. Os princípios estão interligados: a prestação de contas e a responsabilização dependem da transparência, e a accountability é o conjunto dos três.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Item no estilo Cebraspe',
        enunciado:
          'A Lei 13.460/2017 aplica-se apenas à administração direta federal. Certo ou errado.',
        resolucao:
          'Errado. A lei estabelece normas básicas para a administração direta e indireta da União, dos estados, do Distrito Federal e dos municípios.',
      },
      {
        tipo: 'atencao',
        texto:
          'Participação social não se confunde com **voto** nem com **consulta eleitoral**: é o ouvir e o acompanhar do usuário e da comunidade na gestão. A banca troca esses conceitos em itens de gestão participativa.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** as 3 questões analisadas são de Cebraspe e de FGV, todas sobre o conceito geral. Os padrões são a participação social como forma de aproveitar o conhecimento do cidadão, a afirmação de que os princípios de accountability são separados (quando são interligados) e a gestão de resultados com monitoramento, avaliação e planejamento estratégico. O tema aparece pouco nas provas analisadas, mas a banca gosta de itens conceituais: fique com a definição do conjunto.',
      },
    ],
    fontes: [F_CF, F_13460, F_9203],
    atualizadoEm: ATUALIZADO_PROVA,
  },

  /* ---------- srv-gestao-riscos (sem bloco "Como cai": menos de 3 questões) ---------- */
  {
    temaId: 'srv-gestao-riscos',
    titulo: 'Administração: gestão de riscos (NBR ISO 31000)',
    resumo:
      'A banca cobra a versão vigente da ISO 31000 (2018, que substituiu a de 2009), a definição de risco, as etapas de avaliação de riscos (identificação, análise e avaliação), as formas de tratamento e os tipos de risco, como o de conformidade.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Pela **ABNT NBR ISO 31000:2018**, **risco** é o **efeito da incerteza sobre os objetivos**, que pode ser positivo ou negativo. A edição de 2009 foi substituída pela de 2018. Questões antigas citam a edição de 2009, e a terminologia continua útil para comparar.\n\nO processo de gestão de riscos envolve comunicação e consulta, definição do contexto e dos critérios, **avaliação de riscos**, **tratamento**, **monitoramento e análise crítica**, e registro e relato.\n\nA **avaliação de riscos** é o processo global que reúne três etapas: **identificação** (localizar e descrever o risco), **análise** (entender a natureza do risco e determinar o seu nível) e **avaliação** (comparar o resultado com os critérios para decidir se o risco é aceitável ou se precisa de tratamento).\n\nO **tratamento** escolhe uma resposta: **evitar** a atividade que gera o risco, **reduzir** (mitigar) a probabilidade ou o impacto, **compartilhar ou transferir** (como em seguros e contratos) e **aceitar** o risco com monitoramento.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Termo', 'Definição resumida', 'Pegadinha'],
          linhas: [
            ['Risco', 'Efeito da incerteza sobre os objetivos', 'Pode ser positivo; não é só ameaça'],
            ['Identificação', 'Localizar e descrever os riscos', 'Não é a etapa em que se decide o tratamento'],
            ['Análise', 'Entender a natureza do risco e determinar o seu nível', 'Estuda causas, consequências e probabilidade; a banca troca com a avaliação'],
            ['Avaliação', 'Comparar com os critérios e decidir sobre o tratamento', 'É uma etapa dentro da avaliação de riscos, que é o processo global'],
            ['Risco de conformidade', 'Perda pelo não cumprimento de leis, normas e regulamentos, internos ou externos', 'Não se confunde com a falha operacional de um processo'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Item no estilo Cebraspe',
        enunciado:
          'Na NBR ISO 31000:2018, a etapa que compreende a natureza do risco e determina o seu nível chama-se análise de riscos. Certo ou errado.',
        resolucao:
          'Certo. A análise entende a natureza e o nível do risco; a avaliação compara o resultado com os critérios para decidir sobre o tratamento.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Caso de tratamento',
        enunciado:
          'Uma unidade contrata seguro para cobrir perdas com um equipamento. Trata-se de tratamento por evitar o risco. Certo ou errado.',
        resolucao:
          'Errado. Contratar seguro é transferir (ou compartilhar) o risco. Evitar seria deixar de usar o equipamento.',
      },
      {
        tipo: 'atencao',
        texto:
          'Confundir **tratamento** com **avaliação**: a avaliação decide, e o tratamento é a ação. A banca usa “avaliar” no lugar de “tratar” para testar o termo.',
      },
    ],
    fontes: [
      'ABNT. NBR ISO 31000:2018: gestão de riscos, diretrizes (substitui a edição de 2009).',
    ],
    atualizadoEm: ATUALIZADO_PROVA,
  },

  /* ---------- srv-planejamento ---------- */
  {
    temaId: 'srv-planejamento',
    titulo: 'Administração: planejamento (PDCA, BSC) e análise de ambiente',
    resumo:
      'A banca cobra o ciclo PDCA (sobretudo a etapa de verificação), as quatro perspectivas do BSC e o mapa estratégico, além das ferramentas de análise (Cinco Forças, matriz GUT e termo de abertura de projeto).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **planejamento** define objetivos e o caminho para atingi-los. Nas provas, ele aparece em três frentes: o **ciclo PDCA** para melhoria contínua, o **Balanced Scorecard (BSC)** para traduzir a estratégia em indicadores e as **ferramentas de análise de ambiente**, que mostram forças e pressões externas.\n\nO **PDCA** tem quatro etapas: **Plan** (planejar: definir metas e métodos), **Do** (executar), **Check** (verificar: comparar os resultados com as metas por **parâmetros objetivos**) e **Act** (agir: padronizar o que funcionou ou corrigir o que falhou). Verificar é medir; não é executar.\n\nO **BSC** (Kaplan e Norton, 1992) avalia a organização em quatro perspectivas: **financeira**, **dos clientes**, **dos processos internos** e de **aprendizado e crescimento**. O **mapa estratégico** mostra as relações de **causa e efeito** entre os objetivos dessas perspectivas. Na administração pública, a perspectiva dos clientes costuma ser substituída pela dos cidadãos e da sociedade.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Ferramenta', 'Para que serve', 'Pegadinha'],
          linhas: [
            ['PDCA', 'Melhoria contínua em ciclos', 'Verificar é medir por parâmetros objetivos; agir é padronizar ou corrigir'],
            ['BSC', 'Traduzir a estratégia em objetivos e indicadores nas quatro perspectivas', 'Não é só indicador financeiro; as perspectivas se ligam por causa e efeito'],
            ['Cinco Forças de Porter', 'Analisar a intensidade da concorrência no setor', 'Rivalidade, fornecedores, compradores, novos entrantes e substitutos'],
            ['Matriz GUT', 'Ordenar problemas ou ações por prioridade', 'Gravidade, urgência e tendência; não mede custo'],
            ['Termo de abertura', 'Formalizar o início do projeto e a autoridade do gerente', 'Não é o plano de execução nem o relatório final'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Item no estilo Cebraspe',
        enunciado:
          'No ciclo PDCA, a análise dos resultados por meio de parâmetros objetivos deve ser realizada na etapa de execução (Do). Certo ou errado.',
        resolucao:
          'Errado. A análise dos resultados por parâmetros objetivos é a etapa de verificação (Check). A execução é a etapa Do.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Caso de priorização',
        enunciado:
          'Um gestor precisa ordenar oito ações de melhoria por gravidade, urgência e tendência. Qual ferramenta deve usar?',
        resolucao:
          'A matriz GUT, que dá nota a cada critério e ordena as ações pelo produto das notas.',
      },
      {
        tipo: 'atencao',
        texto:
          'Na questão de BSC, a banca troca “estratégia” por “controle orçamentário”. O BSC traduz a estratégia em objetivos, indicadores e metas nas quatro perspectivas; não é só controle financeiro.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas 6 questões analisadas, o tema aparece com o PDCA (etapa de verificação), o BSC (perspectivas e tradução da estratégia), a matriz GUT para priorizar ações, a análise das Cinco Forças e o termo de abertura de projeto. A banca pede a etapa ou a ferramenta que corresponde a uma atividade descrita e troca a etapa de verificação pela de execução, ou a perspectiva financeira pela de aprendizado. A pegadinha está no termo de cada ferramenta: leia a definição antes de escolher.',
      },
    ],
    fontes: [
      'KAPLAN, Robert S.; NORTON, David P. The balanced scorecard: measures that drive performance. Harvard Business Review, 1992.',
      'PORTER, Michael E. Competitive strategy (1980).',
    ],
    atualizadoEm: ATUALIZADO_PROVA,
  },

  /* ---------- srv-orgao ---------- */
  {
    temaId: 'srv-orgao',
    titulo: 'Legislação do órgão ou entidade do edital: método de estudo',
    resumo:
      'A banca cobra normas específicas de cada órgão (lei de criação, estatuto, regimento e resoluções). O método é localizar a norma vigente, mapear a competência de cada instância e ler o texto dado no enunciado.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Além das leis gerais, o edital pode cobrar a **legislação do órgão ou entidade** (ministério público, tribunal, empresa pública, agência reguladora, conselho ou outro). Nesse caso, a prova não pergunta só conceitos: pergunta o que a **norma daquele órgão** diz. Quem decide, em que prazo, com que quórum e com que exceção.\n\nA **hierarquia das normas** guia a leitura: a **Constituição** vem primeiro; depois a **lei de criação** e o **estatuto**; depois o **decreto**; e por fim o **regimento interno** e as **resoluções** do colegiado. Norma inferior não cria direito que a superior não autoriza. Para as empresas públicas e as sociedades de economia mista federais, o estatuto jurídico geral é a **Lei 13.303/2016**, que se combina com a norma de criação de cada uma.\n\nO **método** tem quatro passos: (1) identifique a norma que criou o órgão e a norma vigente sobre o tema; (2) mapeie a competência de cada instância (conselho, diretoria, conselho fiscal, ouvidoria, comissão); (3) anote prazos, quórum e exceções; (4) confira se o enunciado traz um texto, porque nesse caso vale o texto dado, e não a sua memória.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Pergunta', 'Onde procurar', 'Pegadinha'],
          linhas: [
            ['Quem aprova?', 'Estatuto ou regimento; resolução do colegiado', 'O conselho aprova e a diretoria executa; não presuma pelo nome'],
            ['Quem executa?', 'Regimento interno e a área indicada na norma', 'O cargo que executa pode não ser o que assina o instrumento'],
            ['Voto de qualidade', 'Regimento do colegiado', 'Só existe se a norma prever; não é regra geral'],
            ['Regime de pessoal', 'Lei de criação e estatuto', 'Não generalize pelo tipo de entidade; confira a norma de criação'],
            ['Prazo', 'Norma do órgão, na versão vigente', 'Confira se o prazo é do órgão ou da lei geral, e se o texto mudou'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Item no estilo Cebraspe',
        enunciado:
          'Segundo o estatuto hipotético transcrito no enunciado, o conselho deliberativo aprova o plano anual e a diretoria-executiva o executa. Certo ou errado: a diretoria aprova o plano porque é o órgão de gestão.',
        resolucao:
          'Errado. Pelo texto dado, a aprovação é do conselho deliberativo. Ser órgão de gestão não permite aprovar o que a norma atribui a outro colegiado.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Item no estilo Cebraspe',
        enunciado:
          'O presidente de um colegiado sempre tem voto de qualidade em caso de empate, por ser o presidente. Certo ou errado.',
        resolucao:
          'Errado como regra geral. O voto de qualidade existe só quando a norma do órgão o prevê; confira o regimento do colegiado.',
      },
      {
        tipo: 'atencao',
        texto:
          'Estatuto de outro estado ou município não vale para o seu concurso. Se o enunciado traz um estatuto hipotético, a resposta é a do texto dado, mesmo que a sua memória diga outra coisa.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a amostra tem 249 questões, a maior parte de Cebraspe, sobre normas de órgãos e entidades diversos. A banca transcreve trechos de resolução, estatuto, código de conduta, lei de criação ou plano nacional e pergunta o que a norma diz. Troca o órgão competente, o quórum, o prazo ou o tipo de vantagem (permanente ou temporária) e cobra a diferença entre norma geral e norma específica. Como cada órgão muda, o método vale mais do que decorar um texto. Quando o enunciado traz o texto, a resposta está nele.',
      },
    ],
    fontes: [F_CF, F_13303, F_9203],
    atualizadoEm: ATUALIZADO_PROVA,
  },
];
