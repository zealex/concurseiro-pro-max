import type { ResumoTema } from '../../../types';

const ATUALIZADO = '2026-12-02';

/** Página oficial das NRs vigentes no gov.br/trabalho-e-emprego (textos consolidados em PDF). */
const BASE =
  'https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes';
/** Portarias de alteração das NRs (MTE, seção SST). */
const PORTARIAS = 'https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/sst-portarias';

const CLT =
  'BRASIL. Decreto-Lei nº 5.452, de 1º de maio de 1943 (CLT), arts. 195, 198 e 390 — texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm';

const NR01 =
  'BRASIL. Ministério do Trabalho e Emprego (MTE). NR-01 (Disposições Gerais e Gerenciamento de Riscos Ocupacionais), itens 1.4.1, 1.4.2 e 1.4.2.1, 1.5.3 a 1.5.5 e 1.5.7. Versão vigente conforme o MTE: redação da Portaria SEPRT 6.730/2020; capítulo 1.5 com nova redação pela Portaria MTE 1.419/2024 (DOU 28/08/2024), com vigência prorrogada pela Portaria MTE 765/2025 e em vigor desde 26/05/2026. Texto: ' +
  BASE +
  '/nr-01-atualizada-2025-i-3.pdf';
const NR01_PORTARIA =
  'BRASIL. MTE. Portaria MTE 1.419, de 27 de agosto de 2024 (nova redação do GRO na NR-01). Disponível em: ' +
  PORTARIAS +
  '/2024/portaria-mte-no-1-419-nr-01-gro-nova-redacao.pdf';

const NR04 =
  'BRASIL. MTE. NR-04 (Serviços Especializados em Segurança e em Medicina do Trabalho), itens 4.3.1 a 4.3.8, 4.4.1 a 4.4.3, 4.5.1, 4.6.1 e 4.7.3, e Anexos I e II. Versão vigente conforme o MTE: redação da Portaria MTP 2.318/2022 (DOU 12/08/2022), alterada pela Portaria MTP 4.219/2022 (DOU 22/12/2022). Texto: ' +
  BASE +
  '/nr-04-atualizada-2023.pdf';

const NR05 =
  'BRASIL. MTE. NR-05 (Comissão Interna de Prevenção de Acidentes e de Assédio — CIPA), itens 5.3.1 (alíneas h, i e j), 5.4.1 a 5.4.13, 5.5.1, 5.6.1 a 5.6.8 e 5.7.1 a 5.7.4. Versão vigente conforme o MTE: texto dado pela Portaria MTP 422/2021 (DOU 08/10/2021), alterado pela Portaria MTP 4.219/2022 (DOU 22/12/2022), que incluiu a alínea j do item 5.3.1. Texto: ' +
  BASE +
  '/NR05atualizada2023.pdf';

const NR06 =
  'BRASIL. MTE. NR-06 (Equipamento de Proteção Individual — EPI), itens 6.3.1, 6.5.1 a 6.5.4, 6.6.1, 6.7.2, 6.8.1, 6.9.2 a 6.9.4 e 6.10.1. Versão vigente conforme o MTE: redação da Portaria MTP 2.175/2022 (DOU 05/08/2022), alterada pela Portaria MTP 4.219/2022 e pela Portaria MTE 57/2025 (DOU 17/01/2025), que alterou o item 6.9.4. Texto: ' +
  BASE +
  '/nr-06-atualizada-2025-ii.pdf';

const NR07 =
  'BRASIL. MTE. NR-07 (Programa de Controle Médico de Saúde Ocupacional — PCMSO), itens 7.1.1, 7.4.1, 7.5.6 a 7.5.11, 7.5.19 a 7.5.19.1, 7.6.1 e 7.6.2 e 7.6.5. Versão vigente conforme o MTE: redação da Portaria SEPRT 6.734/2020 (DOU 13/03/2020), com última alteração pela Portaria MTP 567/2022 (DOU 01/04/2022). Texto: ' +
  BASE +
  '/nr-07-atualizada-2022-1.pdf';

const NR09 =
  'BRASIL. MTE. NR-09 (Avaliação e Controle das Exposições Ocupacionais a Agentes Físicos, Químicos e Biológicos), itens 9.1.1, 9.2.2.1, 9.3.1, 9.4.1 a 9.4.3, 9.5.1, 9.5.3, 9.6.1 (alíneas a, b e c), 9.6.1.1 e 9.6.1.2, e Anexos I e III. Versão vigente conforme o MTE: redação da Portaria SEPRT 6.735/2020 (DOU 12/03/2020), com última alteração pela Portaria MTE 105/2026 (DOU 30/01/2026). Texto: ' +
  BASE +
  '/nr-09-atualizada-2026.pdf';

const NR15 =
  'BRASIL. MTE. NR-15 (Atividades e Operações Insalubres), itens 15.1 a 15.7 e Anexos 1, 2, 3, 5, 6, 11, 12, 13, 13-A e 14. Versão vigente conforme o MTE: Portaria MTb 3.214/1978, com última alteração pela Portaria MTE 2.021/2025 (DOU 04/12/2025); o item 15.4.1.3 vigora desde 03/04/2026. Texto: ' +
  BASE +
  '/nr-15-atualizada-2025.pdf';

const NR16 =
  'BRASIL. MTE. NR-16 (Atividades e Operações Perigosas), itens 16.1 a 16.8 e Anexos I a VI. Versão vigente conforme o MTE: Portaria MTb 3.214/1978, com última alteração pela Portaria MTE 2.021/2025 (DOU 04/12/2025); Anexo V (motocicleta) com vigência a partir de 03/04/2026 e Anexo VI inserido pela Portaria MTE 1.411/2025. Texto: ' +
  BASE +
  '/nr-16-atualizada-2025-ii.pdf';

const NR17 =
  'BRASIL. MTE. NR-17 (Ergonomia), itens 17.1.1, 17.2.1, 17.3.1 e 17.3.2, 17.4.2 a 17.4.3.3, 17.5.1 e 17.5.1.1, 17.8.3, e Anexo II (teleatendimento), item 6.4.1. Versão vigente conforme o MTE: redação da Portaria MTP 423/2021 (DOU 08/10/2021), alterada pela Portaria MTP 4.219/2022 (DOU 22/12/2022). Texto: ' +
  BASE +
  '/nr-17-atualizada-2023.pdf';

const NR32 =
  'BRASIL. MTE. NR-32 (Segurança e Saúde no Trabalho em Serviços de Saúde), itens 32.1.1, 32.2.1 a 32.2.4.17.7, 32.10.2 e Anexo III. Versão vigente conforme o MTE: redação da Portaria MTb 485/2005 (DOU 16/11/2005), com alterações das Portarias MTE 939/2008, MTE 1.748/2011, SEPRT 915/2019, MTP 806/2022 (DOU 19/04/2022) e MTP 4.219/2022 (DOU 22/12/2022). Texto: ' +
  BASE +
  '/nr-32-atualizada-2023-1.pdf';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- nr01 ---------- */
  {
    temaId: 'nr01',
    titulo: 'NR-01: disposições gerais, deveres e gerenciamento de riscos (GRO/PGR)',
    resumo:
      'A banca cobra a ordem de prioridade das medidas de prevenção (item 1.4.1, g), a estrutura do GRO por meio do PGR (inventário de riscos e plano de ação), a inclusão dos riscos psicossociais e a hierarquia que deixa o EPI por último.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **NR-01** é a norma geral do sistema de segurança e saúde no trabalho. Ela alcança as organizações com empregados regidos pela CLT e organiza o assunto em três eixos: os **deveres do empregador e do trabalhador** (capítulo 1.4), o **gerenciamento de riscos ocupacionais** (capítulo 1.5) e a **ordem de prioridade** das medidas de prevenção. Quase toda questão de NR-01 passa por um desses três eixos.\n\nA ordem de prioridade é o ponto mais cobrado. Pelo item 1.4.1, alínea g, o empregador deve implementar medidas de prevenção, ouvidos os trabalhadores, nesta sequência: **(I)** eliminação dos fatores de risco; **(II)** minimização e controle com **proteção coletiva**; **(III)** minimização e controle com **medidas administrativas ou de organização do trabalho**; e **(IV)** **proteção individual**, ou seja, o EPI. Eliminar vem antes de proteger, e a proteção coletiva vem antes da individual.\n\nO capítulo 1.5 trata do **gerenciamento de riscos ocupacionais (GRO)**, formalizado no **Programa de Gerenciamento de Riscos (PGR)** (item 1.5.3.1.1). O PGR é implementado por estabelecimento, podendo ser por unidade operacional, setor ou atividade (item 1.5.3.1.1.1), e pode ser atendido por sistemas de gestão que cumpram as exigências da norma (item 1.5.3.1.2). Ele abrange os riscos físicos, químicos, biológicos, de acidentes e ergonômicos, **incluindo os fatores de risco psicossociais relacionados ao trabalho** (item 1.5.3.1.4). O PGR substituiu o antigo PPRA. A nova redação do GRO foi dada pela Portaria MTE 1.419/2024; a vigência do capítulo 1.5 foi prorrogada pela Portaria MTE 765/2025 e passou a valer em 26/05/2026.\n\nO PGR tem dois documentos mínimos: o **inventário de riscos** e o **plano de ação** (item 1.5.7.1). A avaliação de riscos é um processo contínuo, revisto a cada **dois anos** ou quando ocorrer uma das situações do item 1.5.4.4.6, como a avaliação dos riscos residuais depois de implantadas as medidas (alínea a). O plano de ação indica as medidas, o cronograma e os responsáveis (item 1.5.5.2.2), e a organização deve acompanhar o controle dos riscos (item 1.5.3.2, f).',
      },
      {
        tipo: 'lista',
        itens: [
          '**Empregador (item 1.4.1):** cumprir a legislação de SST; informar os riscos, as medidas de prevenção e os resultados de exames e avaliações ambientais; emitir ordens de serviço; permitir o acompanhamento da fiscalização por representantes dos trabalhadores; determinar procedimentos em caso de acidente ou doença relacionada ao trabalho, com análise das causas; e disponibilizar informações à Inspeção do Trabalho.',
          '**Trabalhador (item 1.4.2):** cumprir as disposições de segurança e saúde. A recusa injustificada ao cumprimento constitui ato faltoso (item 1.4.2.1).',
          '**Riscos psicossociais (itens 1.5.3.2.1 e 1.5.4.4.5.3):** são considerados nas condições de trabalho, em consonância com a NR-17, e a probabilidade de dano é avaliada pela eficácia das medidas já implementadas.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Situações cobradas no capítulo 1.5 da NR-01',
          colunas: ['Situação', 'Conduta exigida', 'Pegadinha'],
          linhas: [
            [
              'Proteção coletiva inviável ou insuficiente',
              'Medidas administrativas ou de organização do trabalho e, depois, EPI (item 1.5.5.1.2)',
              'O EPI é a última opção, nunca a primeira',
            ],
            [
              'Risco residual após as medidas',
              'Reavaliar o risco que sobrou (item 1.5.4.4.6, a)',
              'Aplicar a medida não encerra a avaliação de riscos',
            ],
            [
              'Riscos psicossociais',
              'Incluir no GRO e na avaliação de riscos (itens 1.5.3.1.4 e 1.5.4.4.5.3)',
              'Não é tema à parte: integra o PGR',
            ],
            [
              'Estabelecimento com várias atividades',
              'PGR por estabelecimento, podendo ser por unidade, setor ou atividade (item 1.5.3.1.1.1)',
              'O PGR não é feito por trabalhador individual',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão de estilo certo ou errado',
        enunciado:
          'Julgue o item: “Segundo a NR-01, o EPI deve ser a primeira medida adotada para controlar um risco, por ser a de menor custo para o empregador.”',
        resolucao:
          'Errado. A ordem de prioridade começa pela eliminação do fator de risco, passa pela proteção coletiva e pelas medidas administrativas e só então chega ao EPI (item 1.4.1, alínea g). A norma não usa custo como critério dessa ordem.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Guias não são norma.** O MTE publica guias e manuais sobre GRO e riscos psicossociais. Eles orientam a aplicação, mas não têm força de norma: a cobrança em prova é pelo texto da NR e pela portaria que a aprovou.',
      },
      {
        tipo: 'atencao',
        texto:
          '**PGR não substitui o PCMSO.** O PGR é a base para o PCMSO da NR-07 (item 7.1.1), mas o PCMSO é programa próprio, com exames e médico responsável. A pegadinha comum é tratar o PGR como se fosse documento médico.',
      },
    ],
    fontes: [NR01, NR01_PORTARIA],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- nr04 ---------- */
  {
    temaId: 'nr04',
    titulo: 'NR-04: SESMT, composição, modalidades e dimensionamento',
    resumo:
      'A banca cobra quais profissionais compõem o SESMT, as cargas horárias mínimas, as modalidades (individual, regionalizado e estadual) e o dimensionamento, que depende do número de empregados e do maior grau de risco.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **Serviço Especializado em Engenharia de Segurança e em Medicina do Trabalho (SESMT)** é o grupo de profissionais que assessora a organização na prevenção de acidentes e doenças do trabalho. Sua competência, prevista no item 4.3.1, inclui elaborar ou participar do **inventário de riscos**, acompanhar o **plano de ação do PGR**, implementar medidas de prevenção segundo a classificação de risco e a ordem de prioridade da NR-01, e atuar no **PCMSO** nos termos da NR-07.\n\nA composição está no item 4.3.2: **médico do trabalho, engenheiro de segurança do trabalho, técnico de segurança do trabalho, enfermeiro do trabalho e auxiliar ou técnico em enfermagem do trabalho**, observado o Anexo II. Os profissionais devem ter formação e registro conforme a regulamentação da profissão e do conselho respectivo (item 4.3.3). O SESMT é coordenado por um de seus integrantes (item 4.3.4). Engenheiro, médico e enfermeiro devem dedicar, no mínimo, **15 horas semanais** (tempo parcial) ou **30 horas semanais** (tempo integral), conforme o Anexo II (item 4.3.7). Aos profissionais do SESMT é vedado exercer atividades que não façam parte de suas competências (item 4.3.8).\n\nO **dimensionamento** vincula-se ao **número de empregados** da organização e ao **maior grau de risco** entre a atividade econômica principal e a preponderante do estabelecimento, nos termos dos Anexos I e II (item 4.5.1). A atividade principal é a constante no Cadastro Nacional de Pessoa Jurídica (item 4.5.1.1). O registro do SESMT é feito em sistema eletrônico disponível no portal gov.br, com os dados dos profissionais (itens 4.6.1 e 4.6.1.1).\n\nO **SESMT compartilhado** (item 4.4.5) pode ser constituído por organizações de mesma atividade econômica, localizadas no mesmo município ou em municípios limítrofes, ainda que em unidades da federação diferentes, desde que os estabelecimentos se enquadrem no Anexo II. Os trabalhadores assistidos por ele não integram a base de cálculo de outras modalidades (item 4.4.5.2). Na contratação de empresa prestadora de serviços, o SESMT da contratante considera o número de empregados da contratante e dos trabalhadores das contratadas que atuam de forma não eventual em suas dependências (item 4.5.2). A organização que constitui o SESMT responde pelo cumprimento da norma e deve assegurar a isenção técnica e o exercício profissional de seus integrantes (item 4.7.2).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Modalidades do SESMT (item 4.4)',
          colunas: ['Modalidade', 'Quando se aplica', 'Pegadinha'],
          linhas: [
            [
              'Individual',
              'Organização com estabelecimento enquadrado no Anexo II (item 4.4.2)',
              'A obrigação recai sobre o estabelecimento enquadrado',
            ],
            [
              'Regionalizado',
              'Estabelecimento do Anexo II junto com outros que não se enquadram (item 4.4.3)',
              'O estabelecimento do Anexo II estende a assistência aos demais',
            ],
            [
              'Estadual',
              'Modalidade prevista no item 4.4.1; atende estabelecimentos da mesma unidade da federação (item 4.4.1.1)',
              'Não ultrapassa a UF, salvo o SESMT compartilhado do item 4.4.5',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Responsável pelo PCMSO (item 4.7.3):** a organização indica, entre os médicos do SESMT, um responsável pelo PCMSO.',
          '**Dimensionamento (item 4.5.1):** número de empregados e maior grau de risco, nunca o menor.',
          '**Atividades estranhas (item 4.3.8):** é vedado ao SESMT exercer atividades que não façam parte de suas competências.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão de caso prático',
        enunciado:
          'Uma empresa tem um estabelecimento enquadrado no Anexo II da NR-04 e outros dois estabelecimentos que não se enquadram. Qual modalidade de SESMT deve constituir?',
        resolucao:
          'SESMT regionalizado. Havendo estabelecimento do Anexo II e outros que não se enquadram, a organização deve constituir SESMT regionalizado, e o estabelecimento do Anexo II estende a assistência aos demais (item 4.4.3). Se houvesse apenas estabelecimento do Anexo II, a modalidade seria individual (item 4.4.2).',
      },
      {
        tipo: 'atencao',
        texto:
          '**Maior grau de risco.** A banca troca “maior grau de risco” por “menor grau de risco” para tornar a questão errada. O item 4.5.1 manda considerar o maior grau entre a atividade principal e a preponderante.',
      },
      {
        tipo: 'atencao',
        texto:
          '**SESMT não é a CIPA.** O SESMT só desempenha as atribuições da CIPA quando o estabelecimento não se enquadra no Quadro I da NR-05 e é atendido pelo SESMT (NR-05, item 5.4.13.1). Fora desse caso, são órgãos distintos, com atribuições próprias.',
      },
    ],
    fontes: [NR04],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- nr05 ---------- */
  {
    temaId: 'nr05',
    titulo: 'NR-05: CIPA, eleição, garantia de emprego e prevenção ao assédio',
    resumo:
      'A banca cobra que a CIPA é constituída por estabelecimento, que o mandato é de um ano com uma reeleição, que o eleito tem garantia de emprego, que o treinamento vem antes da posse e que a CIPA deve atuar também na prevenção ao assédio sexual e a outras formas de violência.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Comissão Interna de Prevenção de Acidentes e de Assédio (CIPA)** é constituída **por estabelecimento** e composta por representantes da organização e dos empregados, de acordo com o dimensionamento do **Quadro I** da norma (item 5.4.1). Em organizações com regime sazonal, o dimensionamento toma por base a média aritmética de trabalhadores do ano civil anterior (item 5.4.2). A organização designa o **presidente** entre seus representantes, e os representantes eleitos dos empregados escolhem o **vice-presidente** entre os titulares (item 5.4.5).\n\nA eleição dos representantes dos empregados é feita por **escrutínio secreto**, do qual participam, **independentemente de filiação sindical**, apenas os empregados interessados (item 5.4.4). O empregador convoca a eleição com antecedência mínima de **60 dias** antes do término do mandato em curso (item 5.5.1) e comunica o início do processo ao sindicato da categoria preponderante (item 5.5.1.1). Há **garantia de emprego**: é vedada a dispensa arbitrária ou sem justa causa do empregado eleito para cargo de direção da CIPA desde o registro de sua candidatura até **um ano após o fim do mandato** (item 5.4.12).\n\nAs atribuições estão no item 5.3.1, de (a) a (j). Entre elas estão acompanhar a identificação de perigos e a avaliação de riscos, registrar a percepção dos trabalhadores sobre os riscos, propor a análise de situações de **risco grave e iminente** com a possível interrupção das atividades (alínea h), promover anualmente a SIPAT (alínea i) e incluir temas de **prevenção e combate ao assédio sexual e a outras formas de violência no trabalho** (alínea j). A alínea j foi inserida pela Portaria MTP 4.219/2022, e por isso a versão atual da norma deve ser lida com essa atribuição incluída.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Prazos e regras de mandato e treinamento',
          colunas: ['Regra', 'Como está na NR-05', 'Pegadinha'],
          linhas: [
            [
              'Mandato',
              'Um ano, com uma reeleição permitida (item 5.4.6)',
              'Não é dois anos, nem reeleição sem limite',
            ],
            [
              'Convocação da eleição',
              'Com antecedência mínima de 60 dias antes do término do mandato (item 5.5.1)',
              'Os 60 dias são o mínimo, e não o prazo exato',
            ],
            [
              'Garantia do eleito',
              'Do registro da candidatura até um ano após o fim do mandato (item 5.4.12)',
              'Término de contrato por prazo determinado não caracteriza dispensa arbitrária (item 5.4.12.1)',
            ],
            [
              'Treinamento',
              'Antes da posse; no primeiro mandato, em até 30 dias da posse (itens 5.7.1 e 5.7.1.1)',
              'A carga horária depende do grau de risco (item 5.7.4)',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Reuniões (itens 5.6.1 e 5.6.3):** ordinárias e mensais, com atas assinadas pelos presentes. As decisões são preferencialmente por consenso (item 5.6.8).',
          '**Carga horária do treinamento (item 5.7.4):** 8 horas para grau de risco 1, 12 horas para grau 2, 16 horas para grau 3 e 20 horas para grau 4. O integrante do SESMT é dispensado do treinamento da CIPA (item 5.7.4.5).',
          '**Estabelecimento fora do Quadro I e sem SESMT (item 5.4.13):** a organização nomeia um representante dentre seus empregados para auxiliar nas ações de prevenção.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão de estilo certo ou errado',
        enunciado:
          'Julgue o item: “Um empregado eleito para cargo de direção da CIPA pode ser dispensado sem justa causa a qualquer momento durante o mandato, por decisão do empregador.”',
        resolucao:
          'Errado. Pelo item 5.4.12, é vedada a dispensa arbitrária ou sem justa causa desde o registro da candidatura até um ano após o fim do mandato. A proteção não se aplica ao término de contrato por prazo determinado (item 5.4.12.1).',
      },
      {
        tipo: 'atencao',
        texto:
          '**Mandato.** A pegadinha é trocar “um ano” por “dois anos” ou admitir reeleições sucessivas. A regra é um ano, com uma única reeleição (item 5.4.6).',
      },
      {
        tipo: 'atencao',
        texto:
          '**Treinamento e grau de risco.** A carga horária cresce com o grau de risco (8, 12, 16 e 20 horas). Não confunda a carga com o prazo: o treinamento vem antes da posse (item 5.7.1).',
      },
    ],
    fontes: [NR05],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- nr06 ---------- */
  {
    temaId: 'nr06',
    titulo: 'NR-06: EPI, fornecimento, responsabilidades e Certificado de Aprovação',
    resumo:
      'A banca cobra que o EPI é fornecido gratuitamente pela organização, que o trabalhador deve usá-lo, guardá-lo e comunicar perdas, que só se comercializa EPI com CA válido e que o EPI ocupa o último lugar na hierarquia de controle.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**EPI** é o dispositivo ou produto de uso individual utilizado pelo trabalhador, concebido e fabricado para oferecer proteção contra os riscos ocupacionais existentes no ambiente de trabalho, conforme o Anexo I da norma (item 6.3.1). Ele é a **última linha** da prevenção. A NR-01 manda eliminar o risco e, depois, aplicar proteção coletiva e medidas administrativas. O EPI entra quando essas medidas se mostram tecnicamente inviáveis, insuficientes, em fase de estudo, planejamento ou implantação, ou em caráter complementar ou emergencial (NR-01, item 1.5.5.1.2).\n\nCabe à **organização** (item 6.5.1): adquirir somente EPI aprovado pelo órgão nacional competente (alínea a); orientar e treinar o empregado (alínea b); fornecer **gratuitamente** EPI adequado ao risco, em perfeito estado de conservação e funcionamento (alínea c); registrar o fornecimento por livros, fichas ou sistema eletrônico, inclusive biométrico (alínea d); exigir o uso (alínea e); responsabilizar-se pela higienização e pela manutenção periódica (alínea f); **substituir imediatamente** o EPI danificado ou extraviado (alínea g); e comunicar ao órgão nacional qualquer irregularidade (alínea h). A seleção do EPI deve ser registrada (item 6.5.2.1) e revista nas situações do item 1.5.4.4.6 da NR-01 (item 6.5.2.3).\n\nCabe ao **trabalhador** (item 6.6.1): usar o EPI fornecido, para a finalidade a que se destina; responsabilizar-se pela limpeza, guarda e conservação; comunicar à organização o extravio, o dano ou qualquer alteração que torne o EPI impróprio; e cumprir as determinações sobre o uso adequado.\n\nO **Certificado de Aprovação (CA)** é emitido pelo órgão nacional competente. O fabricante e o importador só comercializam EPI portador de CA (item 6.8.1, alínea a), e o EPI deve ser comercializado com CA válido (item 6.9.2.1). A validade do CA segue o prazo da avaliação da conformidade (item 6.9.2). A Portaria MTE 57/2025 acrescentou ao item 6.9.4 a vedação de ceder o uso do CA emitido a um fabricante ou importador para que outro obtenha CA próprio.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Pontos cobrados sobre EPI na NR-06',
          colunas: ['Tema', 'Regra (item)', 'Pegadinha'],
          linhas: [
            [
              'Custo',
              'Fornecimento gratuito pela organização (item 6.5.1, c)',
              'Fornecer é obrigação da organização; o trabalhador usa, guarda e comunica (item 6.6.1)',
            ],
            [
              'Reposição',
              'Substituição imediata de EPI danificado ou extraviado (item 6.5.1, g)',
              'O trabalhador deve comunicar o extravio ou o dano (item 6.6.1, d)',
            ],
            [
              'Registro',
              'Livro, ficha ou sistema eletrônico, inclusive biométrico (item 6.5.1, d)',
              'O registro é obrigatório; a forma é livre',
            ],
            [
              'Correção visual',
              'Óculos de sobrepor ou adaptação do EPI, sem ônus para o empregado (item 6.5.4)',
              'A solução é obrigação da organização quando há necessidade de correção visual',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão de estilo certo ou errado',
        enunciado:
          'Julgue o item: “Conforme a NR-06, o empregado deve arcar com a reposição do EPI que perdeu, pois a obrigação de fornecer se encerra após a primeira entrega.”',
        resolucao:
          'Errado. A organização deve substituir imediatamente o EPI danificado ou extraviado (item 6.5.1, g) e fornecê-lo gratuitamente (item 6.5.1, c). O empregado tem o dever de comunicar o extravio (item 6.6.1, d).',
      },
      {
        tipo: 'texto',
        texto:
          'Alguns pontos operacionais completam a norma. Quando o registro individual é inviável, como no caso de EPI descartável e de creme de proteção, a organização deve disponibilizá-los **na embalagem original**, em quantidade suficiente, com imediata reposição (item 6.5.1.2). Se a embalagem não for mantida, as informações de identificação do produto, do fabricante ou importador, do lote, da validade e do CA devem ficar disponíveis no local de fornecimento (item 6.5.1.2.1). Se a organização adotar sistema eletrônico de registro, ele deve permitir a extração de relatórios (item 6.5.1.1). A organização também pode criar procedimentos próprios de higienização, manutenção periódica e substituição, desde que informe os empregados (item 6.5.1.3). Por fim, quando as características do EPI exigirem, deve haver treinamento sobre o equipamento fornecido (item 6.7.2.1).',
      },
      {
        tipo: 'atencao',
        texto:
          '**EPI não substitui a proteção coletiva.** A pegadinha mais repetida é tratar o EPI como primeira medida. Na ordem de prioridade da NR-01 (item 1.4.1, g, inciso IV), ele aparece por último, e só entra quando a proteção coletiva é inviável ou insuficiente.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Venda e cessão de CA.** O fabricante ou importador só vende EPI com CA (item 6.8.1, a), e a Portaria MTE 57/2025 vedou a cessão do CA a outro fabricante para obtenção de CA próprio (item 6.9.4).',
      },
    ],
    fontes: [NR06],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- nr07 ---------- */
  {
    temaId: 'nr07',
    titulo: 'NR-07: PCMSO, exames ocupacionais, ASO e prontuário',
    resumo:
      'A banca cobra os cinco exames obrigatórios do PCMSO (admissional, periódico, retorno ao trabalho, mudança de risco e demissional), seus prazos e exceções, o conteúdo do ASO, o prazo de guarda do prontuário e o relatório analítico anual, sempre a cargo do empregador e sem ônus para o empregado.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **Programa de Controle Médico de Saúde Ocupacional (PCMSO)** tem por objetivo proteger e preservar a saúde dos empregados em relação aos riscos ocupacionais identificados no **PGR** (item 7.1.1). Ele faz parte de iniciativas mais amplas de saúde e deve ser harmonizado com as demais NRs (item 7.3.1). Compete ao **empregador** garantir a elaboração e a implementação do PCMSO, **custear sem ônus para o empregado** todos os procedimentos e indicar o **médico do trabalho responsável** (item 7.4.1).\n\nOs exames obrigatórios estão no item 7.5.6: **admissional**, **periódico**, de **retorno ao trabalho**, de **mudança de riscos ocupacionais** e **demissional**. Cada exame compreende exame clínico e exames complementares, realizados conforme esta e outras NRs (item 7.5.7). O exame admissional deve ser feito **antes** de o empregado assumir suas atividades (item 7.5.8, I). O periódico segue intervalos: para os empregados expostos a riscos identificados e classificados no PGR e para portadores de doenças crônicas que aumentem a suscetibilidade, **a cada ano** ou em intervalo menor, a critério do médico responsável; para os demais, **a cada dois anos** (item 7.5.8, II).\n\nO exame de retorno deve ser feito antes de o empregado reassumir suas funções quando esteve ausente por **30 dias ou mais**, por doença ou acidente, de natureza ocupacional ou não (item 7.5.9). Nesse exame, o médico define se é necessário retorno gradativo (item 7.5.9.1). O exame de mudança de risco deve ser feito **antes** da data da mudança (item 7.5.10). O exame demissional deve ser realizado em **até 10 dias** após o término do contrato, podendo ser dispensado se o exame clínico mais recente tiver sido feito há menos de **135 dias**, para os graus de risco 1 e 2, ou há menos de **90 dias**, para os graus 3 e 4 (item 7.5.11).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Exames obrigatórios do PCMSO (item 7.5.6)',
          colunas: ['Exame', 'Quando deve ser feito', 'Pegadinha'],
          linhas: [
            [
              'Admissional',
              'Antes de o empregado assumir as atividades (item 7.5.8, I)',
              'Não pode ser feito depois da admissão',
            ],
            [
              'Periódico',
              'A cada ano para expostos e doentes crônicos; a cada dois anos para os demais (item 7.5.8, II)',
              'O prazo de dois anos vale para os demais, não para os expostos',
            ],
            [
              'Retorno ao trabalho',
              'Após afastamento de 30 dias ou mais (item 7.5.9)',
              'Vale para doença ou acidente de qualquer natureza',
            ],
            [
              'Mudança de risco',
              'Antes da data da mudança (item 7.5.10)',
              'Não é feito depois de a mudança ocorrer',
            ],
            [
              'Demissional',
              'Até 10 dias após o término do contrato (item 7.5.11)',
              'Pode ser dispensado se houver exame recente (135 ou 90 dias)',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**ASO (item 7.5.19):** para cada exame clínico, o médico emite o Atestado de Saúde Ocupacional, que é disponibilizado ao empregado e, quando solicitado, entregue em meio físico.',
          '**Conteúdo mínimo do ASO (item 7.5.19.1):** razão social e CNPJ ou CAEPF da organização; nome, CPF e função do empregado; perigos ou fatores de risco que exigem controle médico; e exames realizados.',
          '**Prontuário (itens 7.6.1 e 7.6.1.1):** os dados dos exames são registrados em prontuário mantido pela organização por no mínimo 20 anos.',
          '**Relatório analítico (itens 7.6.2 e 7.6.5):** o médico responsável elabora, anualmente, o relatório do programa, que deve ser apresentado e discutido com os responsáveis pela segurança.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão de caso prático',
        enunciado:
          'Uma empresa de grau de risco 3 fez o último exame clínico de um empregado há 100 dias. Na demissão, o empregador alega que o exame demissional é dispensável. A alegação procede?',
        resolucao:
          'Não. Para os graus 3 e 4, a dispensa do exame demissional depende de exame feito há menos de 90 dias (item 7.5.11). Com 100 dias, o exame é obrigatório e deve ser feito em até 10 dias do término do contrato. Se a empresa fosse de grau 2, o limite seria de 135 dias, e a dispensa seria possível.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Quem paga e quem decide.** O custo dos procedimentos é do empregador, sem ônus para o empregado (item 7.4.1, b), e o médico responsável é indicado pela empresa (item 7.4.1, c). É erro dizer que o empregado arca com o exame ou que o ASO é facultativo.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Retorno não é só para acidente de trabalho.** O exame de retorno vale para afastamentos de 30 dias ou mais por doença ou acidente, ocupacional ou não (item 7.5.9). A banca costuma limitar esse exame ao acidente de trabalho para tornar a questão errada.',
      },
    ],
    fontes: [NR07],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- nr09 ---------- */
  {
    temaId: 'nr09',
    titulo: 'NR-09: avaliação e controle de agentes físicos, químicos e biológicos',
    resumo:
      'A banca cobra o fluxo da NR-09 (identificação, análise preliminar, avaliação quantitativa e controle, integrados ao PGR) e as regras de transição: enquanto não houver Anexo, o nível de ação é metade do limite de tolerância para agentes químicos e metade da dose para ruído.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **NR-09** estabelece os requisitos para avaliar as exposições ocupacionais a **agentes físicos, químicos e biológicos** quando eles forem identificados no **PGR** da NR-01 (item 9.1.1). Ela não é a norma que fixa todos os limites: os limites específicos estão nos Anexos da própria NR-09 (item 9.5.1), e, enquanto não houver Anexo para um agente, valem os critérios e limites da **NR-15** (item 9.6.1, alínea a). Para caracterizar atividades **insalubres** ou **perigosas**, aplicam-se a NR-15 e a NR-16 (item 9.2.2.1).\n\nO fluxo tem quatro etapas. A primeira é a **identificação** das exposições, considerando a descrição das atividades, o agente e as formas de exposição, as possíveis lesões, os fatores determinantes, as medidas já existentes e os grupos de trabalhadores expostos (item 9.3.1). A segunda é a **análise preliminar** das atividades e dos dados disponíveis, para decidir se basta adotar medidas diretamente ou se é preciso avaliação qualitativa ou quantitativa (item 9.4.1). A terceira é a **avaliação quantitativa**, quando necessária, para comprovar o controle da exposição, dimensionar a exposição dos grupos de trabalhadores e subsidiar as medidas de prevenção (item 9.4.2). A quarta são as **medidas de prevenção e controle**, previstas nos Anexos (item 9.5.1) e incorporadas ao inventário de riscos e ao plano de ação do PGR (itens 9.4.3 e 9.5.3).\n\nAs regras transitórias do item 9.6.1 são o ponto mais cobrado. Enquanto os Anexos não estabelecem um agente, devem ser adotados: os critérios e limites da NR-15 (alínea a); como **nível de ação** para agentes químicos, **a metade dos limites de tolerância** (alínea b); e, para o ruído, **a metade da dose** (alínea c). Na ausência de limite na NR-15, usa-se como referência o critério da **ACGIH** (item 9.6.1.1). O **nível de ação** é o valor acima do qual devem ser implementadas ações de controle sistemático, para minimizar a probabilidade de que as exposições ultrapassem os limites (item 9.6.1.2).\n\nA NR-09 também possui anexos próprios: o **Anexo I** (vibração) e o **Anexo III** (calor), ambos inseridos pela Portaria MTP 426/2021. A caracterização de insalubridade pelo calor segue, porém, o critério da NR-15 (item 9.2.2.1).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Critérios de controle na NR-09',
          colunas: ['Agente ou situação', 'Referência de controle', 'Pegadinha'],
          linhas: [
            [
              'Ruído sem Anexo específico',
              'Nível de ação de metade da dose (item 9.6.1, c)',
              'Para ruído usa-se dose, não limite de tolerância',
            ],
            [
              'Agentes químicos sem Anexo específico',
              'Nível de ação de metade dos limites de tolerância (item 9.6.1, b)',
              'O nível de ação não é o próprio limite',
            ],
            [
              'Agente sem limite na NR-15',
              'Referência da ACGIH (item 9.6.1.1)',
              'A ACGIH é referência subsidiária, não a regra principal',
            ],
            [
              'Vibração e calor',
              'Anexo I (vibração) e Anexo III (calor) da NR-09',
              'Os critérios transitórios valem só enquanto não há Anexo',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão de estilo certo ou errado',
        enunciado:
          'Julgue o item: “Na ausência de anexo específico da NR-09, o nível de ação para agentes químicos é o próprio limite de tolerância da NR-15.”',
        resolucao:
          'Errado. Pelo item 9.6.1, alínea b, o nível de ação para agentes químicos é a metade dos limites de tolerância. Ele dispara o controle sistemático antes que a exposição ultrapasse o limite (item 9.6.1.2).',
      },
      {
        tipo: 'atencao',
        texto:
          '**Nível de ação não é limite.** O nível de ação aciona o controle sistemático; o limite de tolerância é o teto da NR-15, definido como a concentração ou intensidade que não causa dano à saúde durante a vida laboral (NR-15, item 15.1.5).',
      },
      {
        tipo: 'atencao',
        texto:
          '**Biológicos em serviços de saúde.** A NR-09 trata dos agentes biológicos na identificação e na avaliação. Para os serviços de saúde, a NR-32 traz regras específicas para o risco biológico (item 32.2).',
      },
    ],
    fontes: [NR09],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- nr15 ---------- */
  {
    temaId: 'nr15',
    titulo: 'NR-15: atividades insalubres, limites de tolerância, graus e laudo',
    resumo:
      'A banca cobra o que torna uma atividade insalubre (acima dos limites de tolerância dos Anexos ou listada nos Anexos 6, 13 e 14), os graus de 40%, 20% e 10% sobre o salário mínimo da região, a vedação de cumulação e as formas de eliminação ou neutralização.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'São consideradas **insalubres** as atividades que se desenvolvem: **acima dos limites de tolerância** previstos nos Anexos 1, 2, 3, 5, 11 e 12 (item 15.1.1); nas atividades mencionadas nos Anexos 6, 13 e 14 (item 15.1.3); e as comprovadas por **laudo de inspeção do local de trabalho**, nos Anexos 7 a 10 (item 15.1.4). O **limite de tolerância** é a concentração ou intensidade máxima ou mínima que, relacionada à natureza e ao tempo de exposição, não causará dano à saúde do trabalhador durante a sua vida laboral (item 15.1.5).\n\nO exercício em condição de insalubridade assegura o **adicional sobre o salário mínimo da região** (item 15.2), nos graus: **40%** para o grau máximo (item 15.2.1), **20%** para o grau médio (item 15.2.2) e **10%** para o grau mínimo (item 15.2.3). Quando há mais de um fator de insalubridade, considera-se apenas o de **grau mais elevado**, vedada a percepção cumulativa (item 15.3).\n\nA eliminação ou neutralização da insalubridade faz cessar o pagamento do adicional (item 15.4). Ela deve ocorrer com **medidas de ordem geral** que mantenham o ambiente dentro dos limites de tolerância ou com a utilização de **EPI** (item 15.4.1, alíneas a e b). Quando é impraticável eliminar ou neutralizar a insalubridade, a autoridade regional competente pode fixar o adicional devido (item 15.4.1.1). A eliminação só se caracteriza por avaliação pericial de órgão competente que comprove a inexistência de risco à saúde (item 15.4.1.2).\n\nA insalubridade deve ser comprovada por **laudo técnico** de engenheiro de segurança do trabalho ou de médico do trabalho habilitado (item 15.4.1.1). O laudo caracterizador deve estar disponível aos trabalhadores, aos sindicatos e à inspeção do trabalho (item 15.4.1.3), regra incluída pela Portaria MTE 2.021/2025 e em vigor desde 03/04/2026. A perícia requerida às Delegacias Regionais do Trabalho segue o item 15.5, e o perito descreve no laudo a técnica e a aparelhagem utilizadas (item 15.6).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Graus de insalubridade (item 15.2)',
          colunas: ['Grau', 'Adicional sobre o salário mínimo da região', 'Como aparece na prova'],
          linhas: [
            [
              'Máximo',
              '40% (item 15.2.1)',
              'No Anexo 13, a extração e a manipulação de arsênico são de grau máximo',
            ],
            [
              'Médio',
              '20% (item 15.2.2)',
              'O mesmo agente pode aparecer em outro grau, conforme a atividade descrita no anexo',
            ],
            [
              'Mínimo',
              '10% (item 15.2.3)',
              'Só o grau mais elevado conta quando há mais de um fator (item 15.3)',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Anexo 1:** ruído contínuo ou intermitente. O limite é de 85 dB(A) por 8 horas, e a cada aumento de 5 dB o tempo permitido cai pela metade. Nenhuma exposição é permitida acima de 115 dB(A) (Anexo 1, item 5).',
          '**Anexos 11 e 12:** agentes químicos com limite de tolerância e inspeção no local, e poeiras minerais.',
          '**Anexos 6, 13 e 14 (item 15.1.3):** atividades insalubres enumeradas nos anexos, como trabalho hiperbárico (Anexo 6), agentes químicos (Anexo 13) e agentes biológicos (Anexo 14). O Anexo 13-A (benzeno) tem regras próprias, atualizadas pela Portaria MTP 806/2022.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão de caso prático',
        enunciado:
          'Um trabalhador está exposto a dois agentes insalubres, um de grau máximo e outro de grau mínimo. Qual adicional de insalubridade é devido?',
        resolucao:
          'Apenas o de 40% sobre o salário mínimo da região, correspondente ao grau máximo. O item 15.3 manda considerar o grau mais elevado e veda a cumulação, de modo que o adicional de 10% não é somado.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Base de cálculo.** O item 15.2 fala em salário mínimo da região. Na prática, a base é tema de jurisprudência controversa: a Súmula Vinculante 4 do STF veda o salário mínimo como indexador, e a Súmula 228 do TST foi reescrita e teve trechos suspensos ou anulados pelo STF. Para a prova, a banca costuma cobrar o texto da NR; antes de responder questões práticas, confira a situação atual.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Insalubridade × periculosidade.** Insalubridade é 40, 20 ou 10% do salário mínimo regional (NR-15, item 15.2). Periculosidade é 30% do salário, sem gratificações, prêmios ou participação nos lucros (NR-16, item 16.2). Quando ambos são devidos, o empregado pode optar pela insalubridade (NR-16, item 16.2.1).',
      },
    ],
    fontes: [NR15, CLT],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- nr16 ---------- */
  {
    temaId: 'nr16',
    titulo: 'NR-16: atividades perigosas, adicional de 30%, laudo e anexos',
    resumo:
      'A banca cobra o adicional de 30% sobre o salário, sem gratificações, prêmios ou participação nos lucros; a caracterização por laudo de médico do trabalho ou engenheiro de segurança; a exclusão do transporte de pequenas quantidades de inflamáveis (200 litros e 135 quilos); e os anexos por tipo de atividade.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'São consideradas **perigosas** as atividades e operações constantes dos Anexos da NR-16 (item 16.1). O exercício em condição de periculosidade assegura o **adicional de 30%** sobre o salário, **sem** os acréscimos de gratificações, prêmios ou participação nos lucros da empresa (item 16.2). O empregado pode optar pelo adicional de insalubridade, quando ele for devido (item 16.2.1).\n\nA caracterização ou a descaracterização da periculosidade é **responsabilidade do empregador** e deve ser feita por **laudo técnico** elaborado por médico do trabalho ou engenheiro de segurança do trabalho, nos termos do art. 195 da CLT (item 16.3). O laudo deve estar disponível aos trabalhadores, aos sindicatos e à inspeção do trabalho (item 16.3.1), regra incluída pela Portaria MTE 2.021/2025 e em vigor desde 03/04/2026. A fiscalização do MTE não é prejudicada, nem a realização ex officio da perícia (item 16.4).\n\nO **transporte** de inflamáveis líquidos ou gasosos liquefeitos, em quaisquer vasilhames ou a granel, é atividade perigosa (item 16.6). Há **exclusão para pequenas quantidades**, até o limite de **200 litros** de inflamáveis líquidos e **135 quilos** de inflamáveis gasosos liquefeitos. As quantidades nos tanques de consumo próprio dos veículos não são consideradas (item 16.6.1), e o item 16.6.1.1, alterado pela Portaria MTE 1.418/2024, amplia essa exceção aos tanques originais de fábrica e aos veículos de carga, de transporte coletivo, máquinas e equipamentos certificados.\n\nLíquido combustível é todo aquele com ponto de fulgor **maior que 60 °C e menor ou igual a 93 °C** (item 16.7). Todas as áreas de risco previstas na norma devem ser **delimitadas** sob responsabilidade do empregador (item 16.8).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Anexos da NR-16 (texto consolidado do MTE)',
          colunas: ['Anexo', 'Atividade', 'Situação na norma'],
          linhas: [
            [
              'Anexo I',
              'Explosivos',
              'Quadro 1 prevê adicional de 30% para os trabalhadores das atividades listadas',
            ],
            [
              'Anexo II',
              'Inflamáveis',
              'Adicional de 30% para quem trabalha na atividade e para quem opera na área de risco',
            ],
            [
              'Anexo III',
              'Roubos ou violência física na segurança pessoal ou patrimonial',
              'Aprovado pela Portaria MTE 1.885/2013',
            ],
            [
              'Anexo IV',
              'Energia elétrica',
              'Aprovado pela Portaria MTE 1.078/2014',
            ],
            [
              'Anexo V',
              'Atividades em motocicleta',
              'Aprovado pela Portaria MTE 2.021/2025, com vigência a partir de 03/04/2026; confirmar eventual suspensão judicial',
            ],
            [
              'Anexo VI',
              'Agentes das autoridades de trânsito',
              'Inserido pela Portaria MTE 1.411/2025',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão de caso prático',
        enunciado:
          'Um vigilante de empresa de segurança patrimonial está exposto a roubos. Qual é o adicional devido e sobre qual base de cálculo?',
        resolucao:
          'Adicional de 30% sobre o salário, sem gratificações, prêmios ou participação nos lucros (item 16.2). A atividade do vigilante exposto a roubos ou violência física está no Anexo III da NR-16, aprovado pela Portaria MTE 1.885/2013.',
      },
      {
        tipo: 'texto',
        texto:
          'Os **explosivos** têm regra própria no item 16.5: são atividades perigosas as executadas com explosivos sujeitos a **degradação química ou autocatalítica** e a **ação de agentes exteriores**, como calor, umidade, faíscas, fogo, fenômenos sísmicos, choque e atritos. Por isso, o Anexo I do texto consolidado, que detalha as atividades com explosivos, é o ponto de partida para responder questões sobre esse tema. Já a caracterização e a descaracterização continuam sob responsabilidade do empregador, por laudo técnico (item 16.3), e a fiscalização do Ministério do Trabalho não é afastada pela existência do laudo (item 16.4).',
      },
      {
        tipo: 'atencao',
        texto:
          '**Anexo V (motocicleta).** O texto consolidado do MTE traz o Anexo V com vigência a partir de 03/04/2026. Antes de responder ou cobrar o tema, confirme a vigência do anexo e eventuais decisões judiciais sobre ele, pois o assunto já foi objeto de litígio.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Base de cálculo.** A periculosidade incide sobre o salário, sem gratificações, prêmios ou participação nos lucros (item 16.2). A insalubridade usa o salário mínimo da região (NR-15, item 15.2). Essa diferença é a pegadinha mais repetida entre os dois adicionais.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Limites do transporte.** A exclusão vale para pequenas quantidades: até 200 litros de inflamáveis líquidos e até 135 quilos de inflamáveis gasosos liquefeitos (item 16.6). Trocar litros por quilos é o erro típico da questão.',
      },
    ],
    fontes: [NR16, CLT],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- nr17 ---------- */
  {
    temaId: 'nr17',
    titulo: 'NR-17: ergonomia, AET, pausas e levantamento de cargas',
    resumo:
      'A banca cobra quando a Análise Ergonômica do Trabalho (AET) é obrigatória, as medidas contra a sobrecarga muscular (com pelo menos duas alternativas), as regras de pausas e de levantamento de cargas, e as pausas do teleatendimento previstas no Anexo II.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **ergonomia** da NR-17 busca adaptar as condições de trabalho às características psicofisiológicas dos trabalhadores (item 17.1.1), e a norma se aplica a todas as situações de trabalho (item 17.2.1). A organização deve realizar uma **avaliação ergonômica preliminar** das situações que demandam adaptação (item 17.3.1). A **Análise Ergonômica do Trabalho (AET)** é exigida quando (item 17.3.2): (a) for observada a necessidade de avaliação mais aprofundada; ou (b) forem identificadas inadequações ou insuficiência das ações adotadas. Os trabalhadores devem ser ouvidos durante o processo (item 17.3.8).\n\nNas atividades que exijam **sobrecarga muscular estática ou dinâmica** do tronco, do pescoço, da cabeça e dos membros, a organização deve adotar medidas técnicas, organizacionais e administrativas para eliminar ou reduzir essas sobrecargas (item 17.4.2). As medidas de prevenção devem incluir **duas ou mais** das alternativas do item 17.4.3.1: pausas para recuperação psicofisiológica, alternância de atividades, alteração da forma de execução ou organização da tarefa e outras medidas técnicas recomendadas na avaliação. As **pausas** não podem ser acompanhadas de aumento da cadência individual e devem ser usufruídas fora do posto de trabalho (item 17.4.3.2). Deve ser assegurada a saída do posto para satisfazer necessidades fisiológicas (item 17.4.3.3).\n\nPara o **levantamento, transporte e descarga individual de cargas**, a NR-17 não exige nem admite o transporte manual de carga que possa comprometer a saúde ou a segurança do trabalhador (item 17.5.1). A carga deve ser reduzida para a **trabalhadora mulher** e o **trabalhador menor**, nas atividades permitidas por lei (item 17.5.1.1). A NR-17 não fixa peso em quilos. Os limites numéricos estão na CLT: 60 kg para remoção individual (art. 198) e, para a mulher, 20 kg no trabalho contínuo e 25 kg no ocasional (art. 390).\n\nA norma também trata de mobiliário dos postos de trabalho (item 17.6), de máquinas e ferramentas (item 17.7) e de conforto ambiental (item 17.8). A iluminação deve seguir os níveis da NHO 11 da Fundacentro (item 17.8.3). Para o **teleatendimento e telemarketing**, o Anexo II prevê pausas fora do posto de trabalho.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Regras cobradas na NR-17',
          colunas: ['Tema', 'Regra (item)', 'Pegadinha'],
          linhas: [
            [
              'AET',
              'Obrigatória quando é necessária avaliação mais aprofundada ou quando as ações são insuficientes (item 17.3.2)',
              'A AET não é exigida em todo caso: a avaliação preliminar vem antes',
            ],
            [
              'Pausas de recuperação',
              'Fora do posto, sem aumento de cadência, e computadas como tempo efetivo (itens 17.4.3.1, a, e 17.4.3.2)',
              'Pausa de recuperação conta como trabalho',
            ],
            [
              'Carga',
              'Sem peso em quilos na NR-17; limites na CLT (arts. 198 e 390)',
              'Não atribuir à NR-17 o limite de quilos',
            ],
            [
              'Teleatendimento',
              'Duas pausas de 10 minutos contínuos, fora do posto, após os primeiros e antes dos últimos 60 minutos (Anexo II, item 6.4.1)',
              'As pausas estão no Anexo II, não no corpo da NR-17',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão de caso prático',
        enunciado:
          'Em um call center de teleatendimento, a empresa concede duas pausas de 10 minutos, uma no início do expediente e outra no fim. A conduta atende ao Anexo II da NR-17?',
        resolucao:
          'Não integralmente. O Anexo II exige duas pausas de 10 minutos contínuos, fora do posto, sendo a primeira após os primeiros 60 minutos de trabalho e a última antes dos 60 minutos finais (item 6.4.1). Uma pausa logo no início descumpre essa janela.',
      },
      {
        tipo: 'atencao',
        texto:
          '**AET não é sempre obrigatória.** A avaliação ergonômica preliminar é o primeiro passo. A AET é exigida quando há necessidade de aprofundamento ou quando as ações adotadas se mostram insuficientes (item 17.3.2).',
      },
      {
        tipo: 'atencao',
        texto:
          '**Pausa conta como trabalho.** Pelo item 17.4.3.1, alínea a, as pausas de recuperação são computadas como tempo de trabalho efetivo. Elas também não podem aumentar a cadência (item 17.4.3.2, alínea a).',
      },
    ],
    fontes: [NR17, CLT],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- nr32 ---------- */
  {
    temaId: 'nr32',
    titulo: 'NR-32: serviços de saúde, perfurocortantes, vacinação e CCIH',
    resumo:
      'A banca cobra as regras de perfurocortantes (reencape e desconexão manual de agulhas vedados, plano de prevenção do Anexo III), a vacinação gratuita dos trabalhadores contra tétano, difteria e hepatite B, e a participação da CCIH na elaboração do PGR e do PCMSO.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **NR-32** estabelece diretrizes para a proteção da segurança e da saúde dos trabalhadores de **serviços de saúde** e de quem exerce atividades de promoção e assistência à saúde em geral (item 32.1.1). Ela trata dos riscos **biológicos** (item 32.2), **químicos** (item 32.3), **radiações ionizantes** (item 32.4) e **resíduos** (item 32.5). O risco biológico é a probabilidade de exposição ocupacional a agentes biológicos, cuja classificação está no Anexo I (itens 32.2.1 e 32.2.1.2).\n\nO **PGR** dos serviços de saúde deve observar, além da NR-01, requisitos específicos na etapa de identificação de perigos (item 32.2.2.1). O **PCMSO** também deve observar regras próprias, além da NR-07 (item 32.2.3.1). Na elaboração e implementação do PGR e do PCMSO, devem ser consideradas as atividades da **Comissão de Controle de Infecção Hospitalar (CCIH)** do estabelecimento ou de comissão equivalente (item 32.10.2).\n\nOs **perfurocortantes** são o ponto mais cobrado. O empregador deve elaborar e implementar o **Plano de Prevenção de Riscos de Acidentes com Materiais Perfurocortantes**, conforme as diretrizes do **Anexo III** (item 32.2.4.16). São **vedados o reencape e a desconexão manual de agulhas** (item 32.2.4.15). Quem utiliza o objeto perfurocortante é responsável pelo seu descarte (item 32.2.4.14). As empresas que produzem ou comercializam esses materiais devem oferecer capacitação sobre a correta utilização do dispositivo de segurança, e o empregador deve assegurá-la aos trabalhadores (itens 32.2.4.16.1 e 32.2.4.16.2).\n\nA **vacinação** é obrigação do empregador. Todo trabalhador dos serviços de saúde deve receber, **gratuitamente**, imunização ativa contra **tétano, difteria e hepatite B**, além das vacinas estabelecidas no PCMSO (item 32.2.4.17.1). Vacina eficaz contra outros agentes aos quais o trabalhador esteja exposto também deve ser fornecida gratuitamente (item 32.2.4.17.2). A vacinação segue as recomendações do Ministério da Saúde (item 32.2.4.17.4), é registrada no prontuário clínico (item 32.2.4.17.6) e gera comprovante ao trabalhador (item 32.2.4.17.7).',
      },
      {
        tipo: 'texto',
        texto:
          'A NR-32 também cuida dos **resíduos** (item 32.5). Cabe ao empregador capacitar os trabalhadores, de forma inicial e continuada, sobre a **segregação, o acondicionamento e o transporte** dos resíduos; as definições, a classificação e o potencial de risco; o sistema de gerenciamento adotado no estabelecimento; as formas de reduzir a geração; e o reconhecimento dos símbolos de identificação das classes (item 32.5.1). No dia a dia, o empregador deve garantir a conservação e a higienização dos materiais e instrumentos de trabalho e fornecer recipientes e meios de transporte adequados para materiais infectantes, fluidos e tecidos orgânicos (item 32.2.4.8).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Pontos cobrados na NR-32',
          colunas: ['Tema', 'Regra (item)', 'Pegadinha'],
          linhas: [
            [
              'Reencape',
              'Vedado (item 32.2.4.15)',
              'A vedação inclui a desconexão manual de agulhas, não só o reencape',
            ],
            [
              'Descarte',
              'Responsável é o trabalhador que utilizou o perfurocortante (item 32.2.4.14)',
              'A norma atribui o descarte a quem usou o objeto',
            ],
            [
              'Vacinas',
              'Tétano, difteria e hepatite B gratuitas (item 32.2.4.17.1)',
              'A gratuidade é do empregador, e a vacina vai ao prontuário (item 32.2.4.17.6)',
            ],
            [
              'Recusa de vacina',
              'Guardar documento comprobatório à disposição da inspeção (item 32.2.4.17.5)',
              'A recusa não dispensa a empresa de documentar o fato',
            ],
            [
              'Capacitação',
              'Antes do início das atividades e de forma continuada (item 32.2.4.9)',
              'Repete-se quando muda a condição de exposição (item 32.2.4.9, a)',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Questão de estilo certo ou errado',
        enunciado:
          'Julgue o item: “Na NR-32, é permitido o reencape de agulhas desde que realizado por profissional capacitado.”',
        resolucao:
          'Errado. O item 32.2.4.15 veda o reencape e a desconexão manual de agulhas, sem exceção por capacitação. A capacitação é exigida (item 32.2.4.9), mas não torna lícita uma conduta que a norma veda.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Vacinação não é opcional.** O empregador deve fornecer gratuitamente a vacina contra tétano, difteria e hepatite B (item 32.2.4.17.1). Se o trabalhador recusar, a empresa deve guardar o documento comprobatório e mantê-lo disponível à inspeção do trabalho (item 32.2.4.17.5).',
      },
      {
        tipo: 'atencao',
        texto:
          '**CCIH no PGR e no PCMSO.** A CCIH não é apenas um órgão de controle de infecção: suas atividades devem ser consideradas na elaboração do PGR e do PCMSO (item 32.10.2).',
      },
    ],
    fontes: [NR32],
    atualizadoEm: ATUALIZADO,
  },
];
