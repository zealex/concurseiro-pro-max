import type { ResumoTema } from '../../../types';

const CPP = 'CPP, arts. 158 a 168 e 275 a 280 (Planalto, texto compilado)';
const CEM = 'Código de Ética Médica, Resolução CFM 2.217/2018, arts. 73 e 93';
const CFM2381 = 'Resolução CFM 2.381/2024 (documentos médicos)';
const LEI13787 = 'Lei 13.787/2018 (prontuário eletrônico), arts. 2º e 6º';
const CP = 'Código Penal, arts. 129, § 1º, I, 154 e 302';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- intro-ml ---------- */
  {
    temaId: 'intro-ml',
    titulo: 'Perícia e peritos: quem faz, quem pode, quais prazos',
    resumo:
      'A banca cobra quem pode ser perito e a diferença entre perito oficial, não oficial e assistente técnico; quem está impedido de periciar; e os prazos do CPP, como o laudo em 10 dias e a autópsia só depois de 6 horas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Medicina Legal** aplica o conhecimento médico às questões do Direito. Quem responde aos quesitos do juiz é o **perito**, profissional habilitado que examina e emite opinião técnica. O perito **não é parte** no processo: é um auxiliar da Justiça, e não defensor de nenhum dos lados. Essa é a primeira distinção a memorizar.\n\nO **Código de Processo Penal** organiza a prova pericial. O **exame de corpo de delito** e as outras perícias cabem ao **perito oficial**, portador de diploma de curso superior (art. 159, caput). Na falta dele, o exame é feito por **duas pessoas idôneas**, com diploma de curso superior, **preferencialmente na área específica** e com habilitação técnica compatível (art. 159, § 1º). São os **peritos não oficiais**, que prestam compromisso de bem desempenhar o encargo. Em perícia complexa, que abrange mais de uma área do conhecimento, pode haver mais de um perito oficial (§ 7º).\n\nO **assistente técnico** atua para a parte. O Ministério Público, o assistente de acusação, o ofendido, o querelante e o acusado podem formular quesitos e indicar assistente técnico (art. 159, § 3º). Ele só atua depois de **admitido pelo juiz** e depois de concluídos o exame e o laudo dos peritos oficiais (§ 4º). Ou seja, não substitui o perito e não participa da elaboração do laudo oficial.\n\nOs **impedimentos** estão no art. 279. Não podem ser peritos os sujeitos à interdição de direito dos incisos I e IV do art. 69 do Código Penal (inciso I), nem quem já depôs no processo ou opinou nos autos como consultor técnico (inciso II). As regras de **suspeição** aplicadas aos juízes estendem-se aos peritos, no que couber (art. 280).\n\nSer perito é um **encargo**. O nomeado deve aceitar, salvo escusa atendível, e a recusa injustificada sujeita à multa (art. 277). O perito, mesmo não oficial, está sujeito à disciplina judiciária (art. 275), e as partes não intervêm na nomeação (art. 276). Se o perito não comparecer sem justa causa, a autoridade pode determinar sua condução (art. 278).\n\nOs **prazos** básicos são o do **laudo**, de **10 dias**, prorrogáveis em casos excepcionais a pedido dos peritos (art. 160, parágrafo único), e o da **autópsia**, que só é feita **pelo menos seis horas após o óbito** (art. 162). A exceção é quando os peritos, pelos sinais evidentes de morte, entendem que pode ser antes, e declaram isso no auto.\n\nDois princípios sustentam a prova. O **exame de corpo de delito** é indispensável quando a infração deixa vestígios, e a **confissão não o supre** (art. 158). Se os vestígios desapareceram, a **prova testemunhal** pode suprir a falta (art. 167).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Quem faz o quê na prova pericial (CPP)',
          colunas: ['Figura', 'Quem é', 'Pegadinha'],
          linhas: [
            [
              'Perito oficial',
              'Servidor com diploma de curso superior, em órgão oficial de perícia',
              'É a regra: duas pessoas idôneas só na falta dele',
            ],
            [
              'Peritos não oficiais',
              'Duas pessoas idôneas com diploma de curso superior, preferencialmente na área específica',
              'Prestam compromisso e ficam sujeitos à disciplina judiciária (art. 275)',
            ],
            [
              'Assistente técnico',
              'Indicado pela parte e admitido pelo juiz',
              'Só atua após a conclusão do exame e do laudo oficial (art. 159, § 4º)',
            ],
            [
              'Quesitos',
              'Perguntas que as partes formulam ao perito',
              'Podem ser formulados pelo MP, assistente de acusação, ofendido, querelante e acusado (§ 3º)',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Exame de corpo de delito**: indispensável quando há vestígios. A confissão não supre (art. 158).',
          '**Impedido**: quem já depôs ou opinou como consultor técnico no processo (art. 279, II).',
          '**Laudo**: 10 dias, prorrogáveis a pedido dos peritos (art. 160, parágrafo único).',
          '**Autópsia**: a partir de 6 horas após o óbito (art. 162).',
          '**Oitiva dos peritos**: pedida com antecedência mínima de 10 dias (art. 159, § 5º, I).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Assistente técnico na coleta',
        enunciado:
          'Em uma perícia de lesão corporal, o delegado nomeia um perito oficial, que realiza o exame e emite o laudo. A defesa contrata um médico, que quer acompanhar a coleta desde o início. Ele pode atuar como assistente técnico nessa fase?',
        resolucao:
          'Não, nesse momento. O assistente técnico é indicado pela parte e **admitido pelo juiz**, e só atua **depois de concluídos o exame e o laudo oficial** (art. 159, § 4º). A defesa pode formular quesitos e indicar o assistente (§ 3º), mas a coleta e o exame são atribuição do perito.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) perito **oficial** é a regra; **duas pessoas idôneas** só na falta dele. (b) O **assistente técnico** não é perito oficial: só atua depois do laudo oficial e da admissão pelo juiz. (c) Laudo: **10 dias**; autópsia: **6 horas** após o óbito. (d) Sem vestígios, a **prova testemunhal** pode suprir o exame (art. 167); a confissão nunca supre (art. 158). (e) Impedido de periciar é quem já depôs ou opinou como consultor técnico no processo (art. 279, II).',
      },
    ],
    fontes: [CPP],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- documentos-ml ---------- */
  {
    temaId: 'documentos-ml',
    titulo: 'Documentos médico-legais: atestado, laudo, auto, parecer e prontuário',
    resumo:
      'A banca cobra as regras do atestado médico (Resolução CFM 2.381/2024 e o crime de falsidade do art. 302 do CP), o auto de corpo de delito e o laudo com seus prazos, o exame complementar após 30 dias do crime e a guarda do prontuário pela Lei 13.787/2018.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Documento médico** é todo registro escrito do médico com valor administrativo, médico-legal ou sanitário, como atestado, laudo, relatório, parecer e prontuário. A **Resolução CFM 2.381/2024** é a norma atual sobre a emissão desses documentos e substituiu a Resolução CFM 1.658/2002. Os documentos médicos têm **presunção de veracidade**, o que explica a gravidade da falsidade.\n\nO **atestado médico** é o documento mais frequente. Ele só pode ser emitido sobre **ato profissional efetivamente praticado**. Atestar sem ter examinado o paciente é infração ética. Quando o médico atesta falsamente, no exercício da profissão, incide o crime de **falsidade de atestado médico** (CP, art. 302), com pena de detenção de um mês a um ano. O atestado deve trazer o necessário à finalidade, como afastamento ou acompanhamento, e não a história clínica: o **diagnóstico** não deve aparecer sem necessidade, por causa do sigilo. No documento eletrônico, a assinatura deve ser digital qualificada, conforme a resolução.\n\nO **auto de exame de corpo de delito** é o registro formal do exame feito pelo perito no processo penal. O **laudo pericial** é o relatório técnico: deve **descrever minuciosamente** o que foi examinado e **responder aos quesitos**, e tem prazo de **10 dias**, prorrogável a pedido dos peritos (CPP, art. 160).\n\nO **exame complementar** completa um exame incompleto. Ele considera o auto de corpo de delito para suprir a deficiência ou retificá-lo (CPP, art. 168, § 1º). Quando a finalidade é classificar a lesão pela incapacidade para as ocupações habituais por mais de 30 dias (CP, art. 129, § 1º, I), o exame só é feito **após 30 dias da data do crime** (CPP, art. 168, § 2º). O marco é a data do crime, e não a do primeiro exame.\n\nO **parecer do assistente técnico** é a manifestação da parte. Ele é apresentado no prazo fixado pelo juiz, ou o assistente é ouvido em audiência (CPP, art. 159, § 5º, II).\n\nO **prontuário** é o registro do atendimento ao paciente, em papel ou digital. A **Lei 13.787/2018** regula a digitalização e a guarda. Pela regra do art. 6º, o prontuário, em papel ou digitalizado, pode ser eliminado após **20 anos** do último registro. É uma **faculdade**, não uma obrigação, e prazos maiores previstos em outra norma prevalecem. A digitalização deve garantir a integridade, a autenticidade e a confidencialidade do documento (art. 2º), e a eliminação deve ser registrada, com identificação do paciente, número do prontuário, data do último registro e método usado.\n\nNa **declaração de óbito**, a regra geral é que o médico que assistiu o paciente a emita. Quando a morte é violenta ou suspeita, ou não houve assistência médica, a competência cabe ao serviço de perícia oficial. A norma local deve ser conferida.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Documentos médico-legais: finalidade e regra-chave',
          colunas: ['Documento', 'Finalidade', 'Regra-chave'],
          linhas: [
            [
              'Atestado médico',
              'Afastamento ou acompanhamento',
              'Só sobre ato praticado; diagnóstico sem necessidade não entra (Res. CFM 2.381/2024)',
            ],
            [
              'Laudo pericial',
              'Resposta técnica ao juízo',
              'Descrição minuciosa e resposta aos quesitos; prazo de 10 dias (CPP, art. 160)',
            ],
            [
              'Auto de exame de corpo de delito',
              'Registro formal do exame no processo',
              'Base do exame complementar (CPP, art. 168, § 1º)',
            ],
            [
              'Parecer do assistente técnico',
              'Manifestação da parte',
              'Só no prazo fixado pelo juiz ou em audiência (CPP, art. 159, § 5º, II)',
            ],
            [
              'Prontuário',
              'Registro do atendimento',
              'Eliminação possível após 20 anos do último registro (Lei 13.787/2018, art. 6º)',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Falsidade**: atestar falsamente, no exercício da profissão, é crime (CP, art. 302).',
          '**Exame complementar**: classificação da incapacidade só após 30 dias da data do crime (CPP, art. 168, § 2º).',
          '**Laudo**: 10 dias para entregar, prorrogáveis a pedido dos peritos (CPP, art. 160).',
          '**Prontuário**: 20 anos do último registro para eliminar, e a eliminação é faculdade (Lei 13.787/2018, art. 6º).',
          '**Digitalização**: integridade, autenticidade e confidencialidade do documento digital (Lei 13.787/2018, art. 2º).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Atestado sem consulta',
        enunciado:
          'Um médico emite atestado de 15 dias de afastamento para um paciente que não compareceu à consulta. Ele inclui o CID de um transtorno no documento, sem necessidade para a finalidade. Há problemas?',
        resolucao:
          'Há dois. Primeiro, o atestado só pode ser emitido sobre ato profissional praticado: sem consulta, o conteúdo não corresponde à verdade, e a conduta é infração ética. Segundo, o diagnóstico foi incluído sem necessidade, o que fere o sigilo. Se o médico sabia que o atestado era falso, a conduta pode configurar **falsidade de atestado médico** (CP, art. 302).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **laudo**: 10 dias; **autópsia**: 6 horas após o óbito. (b) **Exame complementar** para a incapacidade do art. 129, § 1º, I, do CP: só após 30 dias **da data do crime**. (c) **Prontuário**: a eliminação após 20 anos é **faculdade**, não dever. (d) **Atestado** tem presunção de veracidade: a falsidade é crime (CP, art. 302), e não só infração ética.',
      },
    ],
    fontes: [CFM2381, CPP, LEI13787, CP],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- etica-pericia ---------- */
  {
    temaId: 'etica-pericia',
    titulo: 'Ética pericial: imparcialidade, sigilo e pertinência',
    resumo:
      'A banca cobra o dever de sigilo do médico (CEM, art. 73; CP, art. 154), a vedação de periciar o próprio paciente (CEM, art. 93) e o princípio de que o laudo traz só o necessário para responder aos quesitos.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O médico-perito não é médico assistente, e essa é a base da ética pericial. Quem atende o paciente tem vínculo terapêutico e o dever de cuidar. Quem periacia tem vínculo com o **juízo** e deve agir com **imparcialidade**. Por isso, o Código de Ética Médica (Resolução CFM 2.217/2018) veda ao médico ser **perito ou auditor do próprio paciente** (art. 93). Quem trata não pode periciar quem trata.\n\nO **sigilo** é o dever de não revelar o que se conhece em razão da profissão. O CEM o trata como regra (art. 73), com ressalvas por justa causa e dever legal. No **Código Penal**, a violação do segredo profissional é crime: revelar, sem justa causa, segredo de que se tem ciência em razão da profissão, quando a revelação pode causar dano (art. 154). A pena é de detenção de três meses a um ano, ou multa.\n\nNa perícia, o sigilo não impede a comunicação ao juízo, porque comunicar o resultado é a própria finalidade da perícia. O limite é o **princípio da pertinência**: o laudo deve conter o necessário para responder aos quesitos. Informação alheia à questão periciada fica de fora, mesmo que seja verdadeira, porque a exposição dela é indevida.\n\nOs dados de saúde são **dados pessoais sensíveis** pela **LGPD** (Lei 13.709/2018, art. 5º, II), o que exige cuidado redobrado com o acesso e a circulação. A lei permite o tratamento de dados em processos judiciais, mas não dispensa a restrição ao necessário.\n\nQuanto ao examinado, a boa prática é informar a **finalidade do exame** e **quem receberá o laudo**. Isso respeita a pessoa examinada, mesmo que a perícia judicial não seja um ato de adesão voluntária. O laudo é destinado ao juízo, e não ao público: quem pede cópia precisa ter legitimidade.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Ética pericial: situação, conduta e base',
          colunas: ['Situação', 'Conduta', 'Base'],
          linhas: [
            [
              'Perícia em paciente que o médico atende',
              'Vedada: o médico deve recusar, com escusa atendível',
              'CEM, art. 93; CPP, art. 277',
            ],
            [
              'Revelação de segredo da profissão',
              'Vedada, salvo justa causa ou dever legal',
              'CEM, art. 73; CP, art. 154',
            ],
            [
              'Informação alheia ao quesito no laudo',
              'Excluir, por pertinência',
              'Princípio da pertinência (doutrina)',
            ],
            [
              'Dado de saúde no processo',
              'Tratar com cuidado: é dado sensível',
              'LGPD, art. 5º, II',
            ],
            [
              'Examinado sem informação',
              'Informar a finalidade e o destinatário do laudo',
              'Boa prática (doutrina)',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Perito não é assistente**: o vínculo é com o juízo, e a imparcialidade é o dever central.',
          '**Sigilo com ressalva**: cede diante de justa causa ou dever legal, como a comunicação necessária ao juízo.',
          '**Pertinência**: o laudo responde aos quesitos, e para aí.',
          '**Dado sensível**: a LGPD (art. 5º, II) trata a informação de saúde como sensível.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Perícia em paciente próprio',
        enunciado:
          'Médico de uma clínica de reabilitação recebe, por nomeação judicial, a perícia de um paciente que atende há dois anos. Ele aceita, porque a perícia foi pedida pelo juiz. Como deveria agir?',
        resolucao:
          'Deveria recusar. O CEM veda ao médico ser perito do próprio paciente (art. 93), e a relação terapêutica compromete a imparcialidade: o laudo ficaria viciado por conflito de interesses. A lei processual prevê a **escusa atendível** (CPP, art. 277): o médico comunica o motivo ao juízo, e o juiz nomeia outro perito. Aceitar a perícia não é neutro, mesmo que o juiz tenha pedido.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) quem **trata** não **periacia** o próprio paciente (CEM, art. 93). (b) O **sigilo** é regra do CEM (art. 73) e crime no CP (art. 154), com ressalva por justa causa. (c) Dado de saúde é **sensível** pela LGPD (art. 5º, II). (d) O laudo responde aos quesitos: o que excede a pertinência é exposição indevida, mesmo que seja verdadeiro.',
      },
    ],
    fontes: [CEM, CP, 'Lei 13.709/2018 (LGPD), art. 5º, II', CPP],
    atualizadoEm: '2026-12-02',
  },
];
