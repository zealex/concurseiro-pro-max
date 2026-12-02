import type { ResumoTema } from '../../../types';

/* Conferidos online nesta rodada: Lei 14.289/2022 (art. 1º a 3º), Lei 3.268/1957 (art. 22), Lei 13.787/2018 (art. 1º e 6º),
 * Res. CFM 2.217/2018 (publicação e alterações), Res. CFM 2.381/2024 (resumo e conteúdo mínimo, por fonte secundária).
 * Não conferidos no texto integral: artigos individuais do CEM, Res. CFM 2.382/2024, Res. CFM 1.995/2012 (vigência),
 * Res. CNS 466/2012 e as obras doutrinárias. Confira antes de citar número de artigo. */
const CEM =
  'CONSELHO FEDERAL DE MEDICINA. Código de Ética Médica, Resolução CFM nº 2.217/2018 (DOU de 1º/11/2018), com as alterações das Resoluções CFM 2.222/2018 e 2.226/2019. Texto consolidado: https://portal.cfm.org.br/images/PDF/cem2019.pdf (artigos não conferidos individualmente).';
const LEI3268 =
  'BRASIL. Lei nº 3.268/1957 (dispõe sobre os Conselhos de Medicina), art. 22 (penas disciplinares). Planalto: https://www.planalto.gov.br/ccivil_03/leis/l3268.htm';
const LEI14289 =
  'BRASIL. Lei nº 14.289, de 3 de janeiro de 2022 (preservação do sigilo sobre a condição de pessoas com HIV, hepatites crônicas, hanseníase e tuberculose), arts. 1º a 3º. Planalto: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/L14289.htm';
const RES2381 =
  'CONSELHO FEDERAL DE MEDICINA. Resolução CFM nº 2.381, de 20 de junho de 2024 (normas éticas para a emissão de documentos médicos), DOU de 2/7/2024. Texto: https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2024/2381_2024.pdf (resumo conferido por fonte secundária; confirmar alterações posteriores, como a Res. CFM 2.418/2024).';
const RES2382 =
  'CONSELHO FEDERAL DE MEDICINA. Resolução CFM nº 2.382/2024 (emissão e gerenciamento de atestados médicos físicos e digitais). Não lida integralmente.';
const LEI13787 =
  'BRASIL. Lei nº 13.787/2018 (digitalização e guarda de prontuários de pacientes), arts. 1º e 6º. Planalto: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13787.htm';
const CODIGO_PENAL =
  'BRASIL. Decreto-Lei nº 2.848/1940 (Código Penal), arts. 121 (homicídio) e 302 (falsidade de atestado médico). Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm (pena do art. 302 conferida em fonte secundária).';
const RES1995 =
  'CONSELHO FEDERAL DE MEDICINA. Resolução CFM nº 1.995/2012 (diretivas antecipadas de vontade), DOU de 31/8/2012. Vigência atual não confirmada: conferir no portal do CFM antes de citar.';
const CNS466 =
  'BRASIL. Conselho Nacional de Saúde. Resolução CNS nº 466/2012 (pesquisa envolvendo seres humanos). Não conferida online nesta rodada.';
const BEAUCHAMP =
  'BEAUCHAMP, T. L.; CHILDRESS, J. F. Princípios de ética biomédica (modelo dos quatro princípios; referência doutrinária).';
const BELMONT =
  'THE NATIONAL COMMISSION. The Belmont Report: ethical principles and guidelines for the protection of human subjects of research, 1979 (referência doutrinária).';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- cem ---------- */
  {
    temaId: 'cem',
    titulo: 'Código de Ética Médica',
    resumo:
      'A banca cobra o dever de não causar dano ao paciente, as regras de consentimento, sigilo, delegação, abandono e indicação, e a gradação das penas disciplinares dos Conselhos (Lei 3.268/1957, art. 22), com audiência do acusado antes da punição.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **Código de Ética Médica (CEM)** reúne as normas que orientam a conduta do médico no exercício da profissão, e vale para todo inscrito nos Conselhos de Medicina. A versão em vigor é a **Resolução CFM nº 2.217/2018**, publicada no DOU em 1º/11/2018, com as alterações das Resoluções CFM 2.222/2018 e 2.226/2019. Ele começa por **princípios fundamentais**: a medicina está a serviço da saúde do ser humano e da coletividade, é exercida sem discriminação de nenhuma natureza e exige o máximo de zelo e de capacidade profissional.\n\nO eixo de quase todas as questões é a **responsabilidade**. O médico responde pelo que faz ou deixa de fazer. O CEM veda causar dano ao paciente, por ação ou omissão, caracterizável como **imperícia, imprudência ou negligência**. A mesma conduta pode gerar, ainda, responsabilidade civil e penal, em esferas próprias e independentes da ética.\n\n**Consentimento.** O médico só realiza um procedimento depois de obter o **consentimento livre e esclarecido** do paciente, ou de seu representante legal, após explicar diagnóstico, prognóstico, riscos, objetivos do tratamento e alternativas. A exceção é o **risco iminente de morte**, em que o médico age sem consentimento prévio e registra o fato. Se o paciente recusa o tratamento, a recusa deve ser respeitada, com registro e informação das consequências.\n\n**Sigilo.** É vedado revelar fato sigiloso de que o médico tome conhecimento no exercício da profissão. As exceções são a **justa causa**, o **dever legal** e o **consentimento por escrito** do paciente. O dever de sigilo não termina com a morte do paciente. Quando intimado a prestar informações, o médico deve limitar-se ao **estritamente necessário**.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Regras de conduta com exceções e pegadinhas',
          colunas: ['Tema', 'Regra', 'Exceção ou limite', 'Pegadinha'],
          linhas: [
            [
              'Consentimento',
              'Obter consentimento livre e esclarecido antes do procedimento',
              'Risco iminente de morte',
              'O pedido de familiar não substitui a decisão do paciente capaz',
            ],
            [
              'Sigilo',
              'Não revelar fato sigiloso',
              'Justa causa, dever legal ou consentimento por escrito',
              'Consentimento para revelar tem de ser escrito; o simples pedido não basta',
            ],
            [
              'Delegação',
              'Não delegar a outros profissionais atos privativos da profissão médica',
              'Atos técnicos compartilhados com a equipe, sob a responsabilidade do médico',
              'Delegar ato privativo é infração, mesmo sem dano ao paciente',
            ],
            [
              'Abandono',
              'Não abandonar paciente sob seus cuidados',
              'Justa causa, com comunicação prévia e garantia de continuidade',
              'Deixar de atender urgência é vedado quando não há outro profissional ou serviço em condições',
            ],
            [
              'Indicação',
              'Não receber nem pagar por indicação ou encaminhamento de paciente',
              'Não há exceção',
              'A vantagem por encaminhamento é infração, mesmo sem prejuízo ao paciente',
            ],
            [
              'Publicidade',
              'Divulgação informativa, sem sensacionalismo nem promessa de resultado',
              'Autopromoção permitida dentro desses limites',
              'Promessa de cura ou de resultado garantido é infração',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        ordenada: true,
        itens: [
          '**Advertência confidencial** em aviso reservado.',
          '**Censura confidencial** em aviso reservado.',
          '**Censura pública** em publicação oficial.',
          '**Suspensão** do exercício profissional por até 30 dias.',
          '**Cassação** do exercício profissional, ad referendum do Conselho Federal.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Pedido de informação por familiar',
        enunciado:
          'Um paciente adulto, lúcido e internado, pede que o médico não informe seu diagnóstico à família. O filho liga e pede o diagnóstico e o prontuário, alegando que é o responsável. Como agir?',
        resolucao:
          'O paciente é capaz, e a decisão sobre o próprio sigilo é dele. Ser filho não faz do familiar representante legal de adulto capaz, então o pedido não basta para quebrar o sigilo. O médico respeita a vontade do paciente e só revela com o **consentimento por escrito do próprio paciente**, por justa causa ou por dever legal.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Urgência sem consentimento',
        enunciado:
          'Um homem de 40 anos chega inconsciente ao pronto-socorro, após acidente, com hemorragia grave e sem acompanhantes. A cirurgia é urgente. O médico deve esperar o consentimento de algum familiar?',
        resolucao:
          'Não. Em **risco iminente de morte**, o médico age sem consentimento prévio para salvar a vida e registra a situação no prontuário. Essa é a exceção ao consentimento, e não uma violação dele. Esperar a autorização, nesse caso, seria omissão.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a **Lei 3.268/1957** prevê as penas, e o **CEM** é a norma ética; uma infração ética não é crime por si só, mas pode coincidir com um crime do Código Penal; (b) a gradação é obrigatória, da advertência à cassação, salvo **gravidade manifesta** que exija a pena mais grave (art. 22, § 1º); (c) não há punição sem **audiência do acusado** (§ 3º); (d) a cassação é imposta pelo Conselho Regional e depende de referendo do Conselho Federal; (e) o recurso ao Conselho Federal tem prazo de **30 dias**, com efeito suspensivo para a censura pública e a cassação; (f) em caso de urgência com risco de morte, a regra do consentimento cede, mas o registro é obrigatório.',
      },
    ],
    fontes: [CEM, LEI3268],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- documentos-medicos ---------- */
  {
    temaId: 'documentos-medicos',
    titulo: 'Documentos médicos, sigilo e prontuário',
    resumo:
      'A banca cobra os tipos de documento médico e seu conteúdo mínimo (Res. CFM 2.381/2024), o atestado falso como crime próprio do médico (CP, art. 302), a guarda do prontuário por 20 anos a partir do último registro (Lei 13.787/2018) e o sigilo reforçado da Lei 14.289/2022 para quatro condições de saúde.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Os **documentos médicos** são os registros, escritos ou digitais, que o médico emite sobre a saúde de um paciente. A **Resolução CFM nº 2.381/2024**, de 20 de junho de 2024, estabelece as normas éticas para essa emissão pelos inscritos nos Conselhos Regionais de Medicina. Segundo a resolução, esses documentos têm **presunção de veracidade** e valor administrativo, médico-legal e sanitário. Entre os tipos citados estão o **atestado médico de afastamento**, o **laudo médico-pericial**, o **laudo médico**, a **solicitação de exames**, o **resumo de alta** e os demais documentos. Cada um deve identificar o médico (nome e CRM, com o RQE, se houver), o paciente, a data de emissão e conter a assinatura.\n\nO **atestado** comprova uma condição de saúde. No caso de afastamento, ele deve decorrer de consulta ou exame do próprio médico. A **Resolução CFM nº 2.382/2024** trata dos atestados físicos e digitais, e os dois atos normativos devem ser lidos em conjunto. Atestar o que não foi constatado é infração ética e pode ser crime.\n\n**Crime próprio.** O **Código Penal, art. 302**, pune com **detenção de um mês a um ano** o médico que, no exercício da profissão, dá atestado falso. Só o médico, no exercício da profissão, pode cometer esse crime. Quem usa o atestado sabendo que é falso responde pelo uso de documento falso (art. 304).',
      },
      {
        tipo: 'texto',
        texto:
          'O **prontuário** registra todo o atendimento e deve ser legível, datado e assinado. A **Lei nº 13.787/2018** rege a digitalização e a guarda dos prontuários, e suas regras se somam à Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Pelo art. 6º, o prazo mínimo de guarda é de **20 anos a partir do último registro**. Só depois desse prazo os prontuários, em papel ou digitalizados, podem ser eliminados. O CEM tem capítulo próprio sobre documentos médicos e veda negar ao paciente o acesso ao seu prontuário, salvo nas exceções legais.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Documentos médicos: finalidade e cuidado essencial',
          colunas: ['Documento', 'Para que serve', 'Cuidado essencial', 'Pegadinha'],
          linhas: [
            [
              'Atestado de afastamento',
              'Comprova incapacidade temporária para o trabalho ou estudo',
              'Emitir após consulta ou exame, com identificação do paciente e do médico',
              'Atestar sem examinar é falsidade (CP, art. 302)',
            ],
            [
              'Laudo médico-pericial',
              'Conclusão de uma perícia para órgão, processo ou benefício',
              'Fundamentar a conclusão no exame e nos documentos do caso',
              'Não se confunde com o relatório do médico assistente',
            ],
            [
              'Laudo ou relatório médico',
              'Descreve a condição de saúde do paciente',
              'Limitar-se ao necessário para a finalidade do documento',
              'Não deve revelar mais do que a finalidade exige',
            ],
            [
              'Solicitação de exames',
              'Pede exames complementares',
              'Identificar paciente, médico e justificativa',
              'Não é receita de medicamento',
            ],
            [
              'Resumo de alta',
              'Sintetiza a internação para o cuidado seguinte',
              'Registrar diagnósticos, tratamento e orientações essenciais',
              'Deve orientar a continuidade do cuidado, com o mínimo necessário',
            ],
            [
              'Prontuário',
              'Registro de todo atendimento',
              'Legível, datado e assinado; guarda mínima de 20 anos',
              'O prazo conta do último registro, e não da data do atendimento',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Doenças protegidas (Lei 14.289/2022):** a lei nomeia quatro condições, HIV, hepatites crônicas (HBV e HCV), hanseníase e tuberculose. O sigilo do CEM vale para qualquer doença; a lei especial reforça a proteção dessas quatro.',
          '**Âmbitos vedados:** a divulgação dessas condições é vedada em serviços de saúde, estabelecimentos de ensino, locais de trabalho, administração pública, segurança pública, processos judiciais e mídia.',
          '**Quebra do sigilo:** só nos casos determinados por lei, por justa causa ou com autorização expressa da pessoa. Em criança, a autorização cabe ao responsável legal, com termo de consentimento informado.',
          '**Quem deve proteger:** serviços de saúde públicos e privados, operadoras de planos de saúde e todos os profissionais de saúde.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Atestado sem consulta',
        enunciado:
          'Um paciente pede ao médico um atestado de três dias de afastamento por “gripe”, mas não há consulta nem exame. O médico emite o atestado para evitar conflito. Qual a consequência?',
        resolucao:
          'O atestado não corresponde a ato médico praticado, então é **falso**. Eticamente, há infração do CEM e da Res. CFM 2.381/2024. Penalmente, configura o **atestado médico falso** (CP, art. 302), com pena de detenção de um mês a um ano. O paciente que usa o documento sabendo que é falso também responde, pelo uso de documento falso (art. 304).',
      },
      {
        tipo: 'exemplo',
        titulo: 'Diagnóstico pedido pelo empregador',
        enunciado:
          'O RH de uma empresa pede ao médico do trabalho o diagnóstico (CID) de um empregado afastado, para “controle de faltas”. O que o médico deve informar?',
        resolucao:
          'Em regra, o empregador recebe apenas a conclusão necessária, como a aptidão ou o afastamento, e **não o diagnóstico**. Revelar a doença sem consentimento do paciente fere o sigilo, salvo autorização do paciente ou exigência legal específica. Antes de responder, confira na norma vigente quais campos o documento deve ter.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) use a **Res. CFM 2.381/2024** como norma de referência sobre documentos e confirme alterações posteriores; (b) o art. 302 do Código Penal é **crime próprio do médico**, e quem usa o atestado falso responde por outro tipo (art. 304); (c) o prazo de 20 anos de guarda conta do **último registro**, e não do atendimento; (d) a Lei 13.787/2018 trata de digitalização e guarda, mas a LGPD também se aplica; (e) a Lei 14.289/2022 nomeia quatro condições, e câncer não está entre elas; (f) a presunção de veracidade dos documentos médicos é uma característica, e não uma garantia de que o conteúdo esteja correto.',
      },
    ],
    fontes: [RES2381, RES2382, CODIGO_PENAL, LEI13787, LEI14289, CEM],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- bioetica ---------- */
  {
    temaId: 'bioetica',
    titulo: 'Bioética: autonomia, consentimento e terminalidade',
    resumo:
      'A banca cobra os princípios da bioética (autonomia, beneficência, não maleficência e justiça), os requisitos do consentimento e suas exceções, a distinção entre distanásia, ortotanásia, eutanásia e mistanásia, e as diretivas antecipadas de vontade.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **bioética** aplica princípios morais aos problemas da vida e da saúde. O modelo mais cobrado é o dos **quatro princípios** de Beauchamp e Childress: **autonomia** (respeito à capacidade de decidir), **beneficência** (fazer o bem ao paciente), **não maleficência** (não causar dano) e **justiça** (distribuição equitativa de recursos e de cuidados). Em pesquisa com seres humanos, o **Relatório Belmont** (1979) consagrou três princípios: **respeito às pessoas**, **beneficência** e **justiça**. Em prova, lembre que “respeito às pessoas” corresponde à autonomia.\n\nA autonomia exige um **consentimento livre, esclarecido e atual**. Livre significa sem coação. Esclarecido significa informado sobre diagnóstico, prognóstico, riscos, benefícios e alternativas. Atual significa válido no momento da decisão, e o paciente pode revogá-lo. O consentimento pressupõe **capacidade** para decidir. Quando ela falta, decide o representante legal, e o incapaz deve ser ouvido na medida de sua compreensão. A autonomia não é absoluta: a **emergência**, com risco iminente de morte, dispensa o consentimento prévio.\n\nNo fim da vida, quatro termos se confundem. A **distanásia** prolonga a vida sem benefício real e com sofrimento. A **ortotanásia** deixa a morte ocorrer no seu tempo natural, sem medidas inúteis, com **cuidados paliativos** que aliviam o sofrimento, sem antecipar nem adiar a morte. A **eutanásia** provoca a morte, por compaixão. A **mistanásia** é a morte evitável antes do tempo, por falta de assistência, como a que ocorre em fila de espera do sistema.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Terminalidade e morte: conceitos e posição no Brasil',
          colunas: ['Conceito', 'O que é', 'Exemplo', 'Situação no Brasil'],
          linhas: [
            [
              'Distanásia',
              'Prolongamento da vida sem benefício e com sofrimento',
              'Ventilação mecânica indefinida, em doença terminal, sem chance de recuperação',
              'Contrária à orientação ética vigente',
            ],
            [
              'Ortotanásia',
              'Morte no tempo natural, sem medidas inúteis, com cuidados paliativos',
              'Suspender medida fútil e manter o alívio da dor',
              'Aceita pela orientação do CFM',
            ],
            [
              'Eutanásia',
              'Provocar a morte para aliviar o sofrimento',
              'Injeção letal a pedido do paciente',
              'Crime no Brasil (em regra, homicídio)',
            ],
            [
              'Mistanásia',
              'Morte evitável antes do tempo, por falta de assistência',
              'Morte em fila de espera por falha do sistema',
              'Problema de saúde pública e de justiça social',
            ],
            [
              'Suicídio assistido',
              'Ajuda deliberada para que a pessoa se mate',
              'Fornecimento de meio letal',
              'Vedado ao médico no Brasil',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'As **diretivas antecipadas de vontade** são o registro, feito por pessoa capaz, dos tratamentos que ela aceita ou recusa para o caso de não poder decidir no futuro. Podem indicar um representante. A **Resolução CFM nº 1.995/2012** trata do tema: o médico deve respeitá-las, e elas podem ser anotadas no prontuário, com autorização do paciente. A vigência da resolução deve ser conferida no portal do CFM antes de citá-la em prova. Diante de dúvida sobre a validade ou o momento da decisão, a conduta segue a orientação do Conselho e a discussão ética da equipe.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Requisitos do consentimento:** capacidade, informação adequada, voluntariedade, compreensão e atualidade. O consentimento pode ser retirado a qualquer momento.',
          '**Emergência:** o risco iminente de morte autoriza agir sem consentimento prévio, com registro no prontuário.',
          '**Recusa:** o adulto capaz pode recusar tratamento. O médico registra a recusa, informa os riscos e mantém o cuidado possível.',
          '**Incapazes e menores:** decide o representante legal, e a opinião do menor deve ser considerada conforme a sua maturidade.',
          '**Pesquisa:** o consentimento é formalizado no Termo de Consentimento Livre e Esclarecido (TCLE), com aprovação ética, conforme a Res. CNS 466/2012.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Diretiva antecipada e reanimação',
        enunciado:
          'Uma mulher de 82 anos, lúcida e com doença terminal, registrou em diretiva antecipada de vontade que não deseja reanimação cardiopulmonar nem ventilação mecânica prolongada. Ela é internada, e ocorre uma parada cardiorrespiratória. Qual é a conduta?',
        resolucao:
          'Se a diretiva foi feita por pessoa capaz, e a norma do CFM segue vigente, o médico deve respeitá-la: não inicia as manobras que a paciente recusou e mantém o alívio do sofrimento. Isso é **ortotanásia**, e não eutanásia, porque a morte segue o seu curso natural, sem nenhuma medida para causá-la. Em caso de dúvida sobre a validade do documento, a equipe aciona a discussão ética e jurídica.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Urgência com paciente inconsciente',
        enunciado:
          'Um homem de 40 anos chega inconsciente, com hemorragia e sem acompanhantes. A cirurgia é urgente, e não há como ouvir familiares a tempo. A conduta é esperar?',
        resolucao:
          'Não. Em **risco iminente de morte**, o médico age sem consentimento prévio, registra a situação e informa a família depois. Essa é a exceção à autonomia, e não a sua violação. Adiar o tratamento por causa do consentimento seria omissão.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **eutanásia** provoca a morte, e **ortotanásia** deixa a morte seguir o curso natural; a ortotanásia não acelera nem adia a morte; (b) em Belmont, “respeito às pessoas” equivale à autonomia; (c) consentimento é um processo de informação e compreensão, e não apenas uma assinatura; (d) a autonomia não é absoluta, e cede diante da emergência e da incapacidade; (e) o **suicídio assistido** é vedado ao médico no Brasil; (f) a diretiva só vale se foi feita por pessoa capaz, e pode ser revogada; (g) a **mistanásia** é um conceito de justiça social, e não a conduta de um médico isolado.',
      },
    ],
    fontes: [BEAUCHAMP, BELMONT, RES1995, CNS466, CODIGO_PENAL, CEM],
    atualizadoEm: '2026-12-02',
  },
];
