import type { ResumoTema } from '../../../types';
import { CF } from './fontes';

/** Resumos das provas reais (matéria geral): temas novos e bloco "Como cai nas provas". */

const CLT =
  'BRASIL. Decreto-Lei nº 5.452, de 1º de maio de 1943 (Consolidação das Leis do Trabalho) — texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm';
const LEI_13467 =
  'BRASIL. Lei nº 13.467, de 13 de julho de 2017 (reforma trabalhista) — texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13467.htm';
const LEI_11445 =
  'BRASIL. Lei nº 11.445, de 5 de janeiro de 2007 (diretrizes nacionais para o saneamento básico) — texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/L11445compilado.htm';
const LEI_14026 =
  'BRASIL. Lei nº 14.026, de 15 de julho de 2020 (atualiza o marco legal do saneamento básico). Planalto: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/L14026.htm';
const LEI_7347 =
  'BRASIL. Lei nº 7.347, de 24 de julho de 1985 (ação civil pública), com as alterações posteriores. Planalto: https://www.planalto.gov.br/ccivil_03/leis/l7347orig.htm';
const CDC =
  'BRASIL. Lei nº 8.078, de 11 de setembro de 1990 (Código de Defesa do Consumidor) — texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm';
const LEI_11419 =
  'BRASIL. Lei nº 11.419, de 19 de dezembro de 2006 (informatização do processo judicial). Planalto: https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11419.htm';
const LDB =
  'BRASIL. Lei nº 9.394, de 20 de dezembro de 1996 (Lei de Diretrizes e Bases da Educação Nacional) — texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/leis/l9394.htm';
const CPC =
  'BRASIL. Lei nº 13.105, de 16 de março de 2015 (Código de Processo Civil) — texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm';
const LOAS =
  'BRASIL. Lei nº 8.742, de 7 de dezembro de 1993 (Lei Orgânica da Assistência Social), com as alterações posteriores, incluindo o auxílio-inclusão. Planalto: https://www.planalto.gov.br/ccivil_03/leis/l8742.htm';
const LEI_12737 =
  'BRASIL. Lei nº 12.737, de 30 de novembro de 2012 (delitos informáticos; arts. 154-A e 154-B do Código Penal). Planalto: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12737.htm';
const MARCO =
  'BRASIL. Lei nº 12.965, de 23 de abril de 2014 (Marco Civil da Internet), arts. 13 a 15. Planalto: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm';
const DEC_10748 =
  'BRASIL. Decreto nº 10.748, de 16 de julho de 2021 (Rede Federal de Gestão de Incidentes Cibernéticos). Planalto: https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/decreto/d10748.htm';

const ATUALIZADO = '2026-12-11';

export const RESUMOS_PROVA: ResumoTema[] = [
  /* ---------- lg-clt-contrato ---------- */
  {
    temaId: 'lg-clt-contrato',
    titulo: 'CLT: contrato de trabalho, jornada e alterações contratuais',
    resumo:
      'A banca cobra a caracterização do vínculo de emprego (art. 3º da CLT), as regras de jornada e de hora extra, a alteração e a transferência do contrato e a distinção entre suspensão e interrupção, com destaque para o contrato intermitente.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **contrato individual de trabalho** é o acordo, tácito ou expresso, pelo qual uma pessoa física se obriga a prestar serviços a um empregador (arts. 442 e 443 da CLT). Para ser **empregado**, a pessoa precisa atender a quatro requisitos, quase sempre cobrados em listas de alternativas: ser **pessoa física**, prestar serviço de natureza **não eventual**, trabalhar sob **subordinação** e receber **salário** (onerosidade).\n\nA **jornada** padrão é de 8 horas diárias e 44 semanais (art. 7º, XIII, da Constituição, e art. 58 da CLT). O trabalho além da jornada é hora extra, com adicional de no mínimo 50% (art. 7º, XVI). O trabalho noturno urbano vai das 22h às 5h, com adicional noturno de 20% (art. 73 da CLT).\n\nO contrato só pode ser **alterado** por mútuo consentimento e sem prejuízo ao empregado (art. 468). A **transferência** de local exige **necessidade de serviço** (art. 469, § 3º).',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Tema', 'Regra', 'Pegadinha'],
          linhas: [
            [
              'Contrato intermitente (art. 443, § 3º)',
              'Serviço com subordinação, não contínuo, com alternância entre atividade e inatividade, medido em horas, dias ou meses',
              'Não se aplica aos aeronautas, que têm regime próprio',
            ],
            [
              'Convocação (art. 452-A)',
              'Aviso de pelo menos três dias corridos; o empregado tem um dia útil para responder',
              'O silêncio é presumido recusa; prazo em dias úteis para a convocação está errado',
            ],
            [
              'Transferência (art. 469)',
              'Só com necessidade de serviço (§ 3º); adicional de no mínimo 25% sobre o salário',
              'Cargo de confiança é exceção à regra geral de transferência',
            ],
            [
              'Alteração contratual (art. 468)',
              'Lícita só por mútuo consentimento e sem prejuízo ao empregado',
              'Alteração unilateral prejudicial é nula, mesmo que o empregador ofereça contrapartida',
            ],
            [
              'Suspensão (arts. 474 a 476)',
              'Contrato parado, sem salário; ex.: aposentadoria por incapacidade permanente (art. 475) e auxílio-doença (art. 476)',
              'A suspensão por mais de 30 dias consecutivos importa na rescisão injusta do contrato (art. 474)',
            ],
            [
              'Interrupção',
              'Afastamento em que o salário continua e o tempo conta, como férias e licença-maternidade',
              'Confundir férias (interrupção) com aposentadoria por incapacidade permanente (suspensão)',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Transferência',
        enunciado:
          'Um empregador transfere um empregado de Recife para Salvador, sem que haja necessidade de serviço, e sem pagar qualquer adicional. A transferência é regular?',
        resolucao:
          'Não. A transferência de local exige necessidade de serviço (art. 469, § 3º). Quando ela ocorre de forma legítima, o empregado transferido tem direito ao adicional mínimo de 25% sobre o salário. Sem a necessidade, a mudança descumpre o contrato e não pode ser imposta ao empregado.',
      },
      {
        tipo: 'atencao',
        texto:
          'Confundir **suspensão** com **interrupção** é a pegadinha clássica. Na interrupção, o tempo conta e o salário é mantido. Na suspensão, em regra, o contrato fica parado e o empregador não paga salário.',
      },
    ],
    fontes: [CLT, CF],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lg-clt-reforma-trabalhista ---------- */
  {
    temaId: 'lg-clt-reforma-trabalhista',
    titulo: 'CLT: reforma trabalhista (Lei 13.467/2017)',
    resumo:
      'A banca cobra o que a Lei 13.467/2017 mudou (horas in itinere, contrato intermitente, teletrabalho, negociado sobre o legislado, contribuição sindical e dano extrapatrimonial), frequentemente com alternativas que dão como vigente a regra antiga.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Lei 13.467/2017**, em vigor desde novembro de 2017, alterou a CLT em três frentes. A primeira são as **modalidades de contratação**: contrato intermitente, teletrabalho e regime de tempo parcial de até 30 horas semanais. A segunda é a ampliação da **negociação coletiva**, em que o acordo ou a convenção podem prevalecer sobre a lei em alguns temas. A terceira são **custos e encargos**, como a contribuição sindical e a indenização por dano extrapatrimonial.\n\nA reforma não revogou a CLT inteira. Por isso, as provas costumam apresentar uma regra antiga como se ainda estivesse em vigor. Quando o enunciado fala em extinção ou em regra “não mais prevista”, a resposta é a regra nova.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Tema', 'Regra nova', 'Pegadinha'],
          linhas: [
            [
              'Horas in itinere (art. 58, § 2º)',
              'O tempo de deslocamento entre a residência e o posto de trabalho deixou de ser computado na jornada',
              'Dizer que esse tempo é sempre jornada está desatualizado',
            ],
            [
              'Contrato intermitente (arts. 443, § 3º, e 452-A)',
              'Criado pela reforma; não se aplica aos aeronautas',
              'Não existia na CLT antes de 2017',
            ],
            [
              'Teletrabalho (arts. 75-A a 75-E)',
              'Exige previsão expressa no contrato (art. 75-C)',
              'A banca troca “expressa” por “tácita”',
            ],
            [
              'Negociado sobre o legislado (arts. 611-A e 611-B)',
              'Acordo e convenção coletiva podem prevalecer sobre a lei em temas como jornada e banco de horas',
              'Direitos como FGTS, 13º, férias com um terço, salário mínimo e normas de saúde e segurança não podem ser reduzidos',
            ],
            [
              'Contribuição sindical (art. 579)',
              'Deixou de ser obrigatória e depende de autorização prévia e expressa do trabalhador',
              'Alternativa que a apresenta como obrigatória está errada',
            ],
            [
              'Dano extrapatrimonial (arts. 223-A a 223-G)',
              'Regime próprio, com critérios de indenização ligados à natureza da ofensa',
              'Não confundir com a indenização do Código Civil, que segue outra regra',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Tempo de deslocamento',
        enunciado:
          'De acordo com a Lei 13.467/2017, o tempo que o empregado gasta entre a residência e o local de trabalho deve ser sempre computado na jornada?',
        resolucao:
          'Não. O § 2º do art. 58 exclui esse tempo da jornada, porque ele não está à disposição do empregador. A regra antiga, que contava o deslocamento como jornada, não se aplica mais. A alternativa que diz “sempre” é a errada, porque o § 2º exclui esse tempo da jornada.',
      },
      {
        tipo: 'atencao',
        texto:
          'A pegadinha mais frequente é apresentar a regra antiga como vigente: horas in itinere computadas na jornada, contribuição sindical obrigatória ou contrato intermitente como forma já existente antes de 2017. Quando a pergunta é sobre o que foi extinto ou o que não existe mais, procure a alternativa que corresponde ao texto novo.',
      },
    ],
    fontes: [CLT, LEI_13467, CF],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lg-saneamento-basico ---------- */
  {
    temaId: 'lg-saneamento-basico',
    titulo: 'Saneamento básico: Lei 11.445/2007 e a política de saneamento',
    resumo:
      'A banca cobra o conceito de saneamento básico, o regime de prestação e a regionalização, as hipóteses de interrupção do serviço, a remuneração, o controle social e o licenciamento das unidades de esgoto, sempre com base no texto da Lei 11.445/2007 e de suas alterações.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Lei 11.445/2007** estabelece as diretrizes nacionais para o **saneamento básico**, que abrange o abastecimento de água, o esgotamento sanitário, a limpeza urbana e o manejo de resíduos sólidos, além da **drenagem e do manejo das águas pluviais urbanas** (art. 3º). A **Lei 14.026/2020** atualizou esse marco, com metas de universalização e regras de regulação.\n\nO serviço tem **titularidade** do poder público, em regra do município, e pode ser prestado por um **prestador** contratado. Quando um único prestador atende vários municípios, contíguos ou não, fala-se em **prestação regionalizada**.\n\nA lei também trata da **remuneração** (taxas, tarifas e outros preços públicos), da **interrupção** do serviço, do **controle social**, que pode contar com órgãos colegiados consultivos, e do **licenciamento ambiental** das unidades de tratamento de esgoto, que pode ser simplificado conforme o porte e o impacto.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Tema', 'Regra', 'Pegadinha'],
          linhas: [
            [
              'Interrupção (art. 40)',
              'Hipóteses: emergência, reparos programados, recusa de hidrômetro e inadimplência, após aviso',
              'Inadimplência ou recusa de hidrômetro exige aviso prévio não inferior a 30 dias (§ 2º); suspender sem aviso está errado',
            ],
            [
              'Remuneração (art. 29)',
              'Água e esgoto podem ser cobrados por taxas, tarifas ou outros preços públicos; a drenagem, por tributos ou por tarifas e preços públicos',
              'Não confie em percentuais decorados entre tarifa de esgoto e de água; confira a redação vigente',
            ],
            [
              'Controle social (art. 47)',
              'Órgãos colegiados consultivos, com representação de titulares, governos, prestadores, usuários, entidades técnicas, organizações civis e de defesa do consumidor',
              'O Ministério Público não aparece na lista de representação',
            ],
            [
              'Licenciamento (art. 44)',
              'Procedimentos simplificados, conforme o porte e o impacto da unidade',
              'Simplificar não é dispensar: o licenciamento continua exigido',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Interrupção por inadimplência',
        enunciado:
          'Um usuário atrasou a conta de água. A concessionária cortou o fornecimento no mesmo dia, sem qualquer aviso. A conduta é regular?',
        resolucao:
          'Não. A Lei 11.445/2007 (art. 40, § 2º) exige prévio aviso ao usuário, não inferior a 30 dias, antes da suspensão por inadimplência. A interrupção também deve respeitar critérios que preservem as condições mínimas de saúde das pessoas atingidas.',
      },
      {
        tipo: 'atencao',
        texto:
          'Três trocas são frequentes: aviso prévio trocado por notificação imediata, titular trocado pelo prestador e a lista de representação do controle social, em que o Ministério Público não aparece.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (sete questões, todas da FGV de 2016), o tema cai em itens sobre interrupção, tarifas, regionalização, controle social e licenciamento. A banca costuma usar a redação do dispositivo como enunciado e troca um elemento: o prazo de aviso, o órgão que compõe o colegiado, o serviço que admite preço público ou a natureza da unidade. Como a amostra é pequena e as questões são de 2016, confira a redação atual da lei antes de usar qualquer percentual ou regra antiga.',
      },
    ],
    fontes: [LEI_11445, LEI_14026],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lg-saneamento-compesa ---------- */
  {
    temaId: 'lg-saneamento-compesa',
    titulo: 'Saneamento: normas e regulamento da Compesa',
    resumo:
      'A banca cobra a estrutura do regime de fornecimento de água e de coleta de esgoto da Compesa: o papel da companhia como prestadora, a diferença entre titular e prestador e a hierarquia entre a lei federal e o regulamento estadual.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Companhia Pernambucana de Saneamento (Compesa)** é a empresa estadual de saneamento de Pernambuco. Ela atua como **prestadora** do serviço de abastecimento de água e de coleta de esgoto, e não como **titular** dele. A titularidade é do poder público, em regra do município, conforme a Lei 11.445/2007.\n\nAs regras do fornecimento estão no **regulamento geral** do serviço, aprovado por decreto estadual, citado nas provas como Decreto Estadual nº 18.251/1994. Esse tipo de norma detalha o cadastro, as categorias de imóveis, as ligações, a medição, a cobrança e as obrigações do usuário e do prestador.\n\nO regulamento estadual deve respeitar a **lei federal de saneamento**. Se houver divergência, prevalece a lei, e o regulamento não cria regra que a lei não autorize.\n\nNa prova, o cuidado é separar três camadas: a lei federal, com as regras gerais; o regulamento estadual, com as regras do serviço em Pernambuco; e o contrato entre o titular e o prestador.',
      },
      {
        tipo: 'lista',
        itens: [
          'Titular: o poder público, em regra o município, responsável por organizar e regular o serviço',
          'Prestador: a Compesa, que executa o serviço por meio de contrato',
          'Usuário: quem utiliza o serviço e tem deveres definidos pelo regulamento',
          'Regulamento: a norma estadual que detalha as regras do fornecimento',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Quem é o titular?',
        enunciado:
          'Uma alternativa afirma que a Compesa é a titular do serviço de saneamento em Pernambuco, por ser a empresa que o presta. Ela está correta?',
        resolucao:
          'Não. Prestar o serviço não torna a empresa titular. A Lei 11.445/2007 atribui a titularidade ao poder público. A Compesa executa o serviço, com obrigações definidas em contrato e no regulamento.',
      },
      {
        tipo: 'atencao',
        texto:
          'Não decore categorias de imóveis, prazos ou percentuais de regulamentos de memória: eles mudam, e o texto vigente é o que vale. Diante de um dado específico, confira o decreto estadual em vigor antes de marcar a alternativa.',
      },
    ],
    fontes: [LEI_11445],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lg-acao-civil-publica ---------- */
  {
    temaId: 'lg-acao-civil-publica',
    titulo: 'Ação civil pública e tutela coletiva (Lei 7.347/1985 e CDC)',
    resumo:
      'A banca cobra quem pode propor a ação civil pública, o que ela protege, a coisa julgada (com o limite territorial e a improcedência por falta de provas) e as regras de custas, liminar e recurso da Lei 7.347/1985, combinadas com o Código de Defesa do Consumidor.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **ação civil pública** é o instrumento de tutela de **direitos coletivos** previsto na **Lei 7.347/1985**. Ela protege o meio ambiente, o consumidor, bens e direitos de valor artístico, estético, histórico, turístico e paisagístico, a ordem urbanística e outros interesses difusos e coletivos (art. 1º).\n\nNo sistema de tutela coletiva, o **Código de Defesa do Consumidor** (arts. 81 e 103) classifica os direitos em **difusos**, **coletivos** em sentido estrito e **individuais homogêneos**, e disciplina a coisa julgada. As duas leis se aplicam em conjunto.\n\nA lei prevê **liminar**, contra a qual cabe agravo (art. 12), e manda aplicar o Código de Processo Civil no que não contrariar suas regras (art. 19).',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Tema', 'Regra', 'Pegadinha'],
          linhas: [
            [
              'Legitimados (art. 5º)',
              'MP, Defensoria Pública, União, Estados, DF e Municípios, autarquias, empresas públicas, fundações, sociedades de economia mista e associações constituídas há pelo menos um ano com a proteção entre as finalidades institucionais',
              'Pessoa física não está no rol; quem quer defender o patrimônio público usa a ação popular',
            ],
            [
              'Custas e honorários (art. 18)',
              'Não há adiantamento de custas, emolumentos ou honorários periciais; a associação autora só é condenada em honorários, custas e despesas se agiu com má-fé',
              'Dizer que a associação paga adiantamento de custas está errado',
            ],
            [
              'Coisa julgada (art. 16 e CDC, art. 103)',
              'Erga omnes nos limites da competência territorial do órgão prolator; a improcedência por falta de provas não impede nova ação',
              'Em individuais homogêneos, a improcedência não impede as ações individuais (CDC, art. 103, § 2º)',
            ],
            [
              'Liminar e recurso (arts. 12 e 19)',
              'Cabe agravo contra a liminar; aplica-se o CPC no que não contrariar a lei',
              'Não se aplica o CPC quando a própria lei da ação civil pública trata do tema',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Associação recém-criada',
        enunciado:
          'Uma associação criada há seis meses, cuja finalidade institucional inclui a defesa do consumidor, ajuíza ação civil pública. Ela tem legitimidade?',
        resolucao:
          'Não. O art. 5º, V, exige que a associação esteja constituída há pelo menos um ano e inclua a proteção do bem coletivo entre suas finalidades. O prazo não está cumprido, e a legitimidade falta.',
      },
      {
        tipo: 'atencao',
        texto:
          'Erro frequente é afirmar que a improcedência faz coisa julgada erga omnes em qualquer caso. Se a improcedência se deu por falta de provas, outro legitimado pode propor nova ação com novas provas (art. 16). Nos individuais homogêneos, a improcedência não impede as ações individuais.',
      },
    ],
    fontes: [LEI_7347, CDC],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lg-processo-eletronico ---------- */
  {
    temaId: 'lg-processo-eletronico',
    titulo: 'Processo judicial eletrônico (Lei 11.419/2006)',
    resumo:
      'A banca cobra os prazos e a publicação no processo eletrônico, a intimação e a citação por meio eletrônico e a guarda dos originais digitalizados, com as alternativas que trocam prazos e restringem a rede de acesso sem base na lei.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Lei 11.419/2006** autoriza o uso de **meio eletrônico** na tramitação de processos judiciais, na comunicação de atos e na transmissão de peças. Ela se aplica aos processos civil, penal e trabalhista e aos juizados especiais, em qualquer grau de jurisdição (art. 1º).\n\nA **transmissão eletrônica** é a comunicação a distância pela **rede mundial de computadores**, e não apenas por redes internas. Afirmar que o acesso deve ocorrer somente por intranet é um erro comum em itens de prova.\n\nAs regras centrais são de **prazo** (a petição é tempestiva se transmitida até as 24 horas do último dia), de **publicação** (no Diário da Justiça eletrônico, a data é o primeiro dia útil seguinte à disponibilização), de **intimação** (consulta em até dez dias corridos) e de **citação** (possível por meio eletrônico, desde que a íntegra dos autos esteja acessível). Documentos digitalizados têm a força probante dos originais, que devem ser guardados até o trânsito em julgado da sentença ou, quando admitida, até o fim do prazo da ação rescisória.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Ato', 'Regra', 'Pegadinha'],
          linhas: [
            [
              'Petição eletrônica (art. 3º, parágrafo único)',
              'Tempestiva se transmitida até as 24 horas do último dia do prazo',
              'Não se aplica o horário de expediente do protocolo presencial',
            ],
            [
              'Diário da Justiça eletrônico (art. 4º, § 3º)',
              'A publicação considera-se feita no primeiro dia útil seguinte à disponibilização',
              'Data de disponibilização não é data de publicação',
            ],
            [
              'Intimação eletrônica (art. 5º, § 3º)',
              'Consulta em até 10 dias corridos do envio; sem consulta, presume-se feita no último dia desse prazo',
              'O prazo é de dez dias corridos, não úteis',
            ],
            [
              'Citação eletrônica (art. 6º)',
              'Possível quando a íntegra dos autos estiver acessível ao citando',
              'Se inviável por motivo técnico, segue-se o procedimento ordinário, com digitalização (art. 9º, § 2º)',
            ],
            [
              'Documentos digitalizados (art. 11, § 3º)',
              'Os originais devem ser guardados até o trânsito em julgado da sentença ou, quando admitida, até o fim do prazo da ação rescisória',
              'A lei não exige que todos os autos sejam exclusivamente eletrônicos',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Prazo de petição',
        enunciado:
          'O prazo para protocolar um recurso termina em um dia útil. Uma petição eletrônica foi transmitida às 23h50 desse dia. Ela é tempestiva?',
        resolucao:
          'Sim. O art. 3º, parágrafo único, considera tempestivas as petições transmitidas até as 24 horas do último dia do prazo. O horário do expediente presencial não limita a transmissão eletrônica.',
      },
      {
        tipo: 'atencao',
        texto:
          'A banca combina afirmações absolutas, como “exclusivamente eletrônico”, “somente intranet” e “dez dias úteis”. Quando a alternativa usar essas palavras, desconfie e volte ao texto da lei.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (quatro questões, todas Cebraspe de 2019), o tema aparece em itens de certo ou errado sobre a conservação dos autos, a intimação eletrônica e o uso de redes. A banca altera o que a lei diz: afirma que os autos devem ser exclusivamente eletrônicos, que só se pode usar intranet ou que o prazo de consulta é em dias úteis. Também testa a citação eletrônica, que depende do acesso à íntegra dos autos. Como a amostra é pequena, trate o padrão como indicação, e não como regra fechada.',
      },
    ],
    fontes: [LEI_11419],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lg-educacao-ldb ---------- */
  {
    temaId: 'lg-educacao-ldb',
    titulo: 'Educação: LDB (Lei 9.394/1996) e competências dos entes',
    resumo:
      'A banca cobra o dever do Estado com a educação escolar (idades e modalidades), o caráter de direito público subjetivo do acesso à educação básica e a divisão de competências entre União, Estados e Municípios, com a troca de prioridades como pegadinha.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Lei 9.394/1996**, Lei de Diretrizes e Bases da Educação Nacional, define o dever do Estado com a **educação escolar pública**. A **educação básica** é obrigatória e gratuita dos **4 aos 17 anos** de idade (art. 4º, I), e a **educação infantil** é gratuita para crianças de **até 5 anos** (art. 4º, II).\n\nO **acesso à educação básica obrigatória** é **direito público subjetivo** (art. 5º). Isso significa que a pessoa pode exigi-lo judicialmente, e que a omissão do poder público pode ser questionada na Justiça.\n\nO **atendimento educacional especializado** é gratuito às pessoas com deficiência e deve ser oferecido, preferencialmente, na rede regular de ensino (art. 4º, III). A Constituição (art. 211) organiza a atuação da União, dos Estados, do Distrito Federal e dos Municípios em regime de colaboração, e a LDB detalha as competências de cada ente.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Ente', 'Competência com prioridade', 'Pegadinha'],
          linhas: [
            [
              'União',
              'Coordena a política nacional de educação e exerce função redistributiva e supletiva',
              'Não confunda a coordenação nacional com a execução direta da educação básica',
            ],
            [
              'Estados (art. 10, VI)',
              'Assegurar o ensino fundamental e oferecer, com prioridade, o ensino médio',
              'Trocar a prioridade: a prioridade estadual é o ensino médio',
            ],
            [
              'Municípios (art. 11, V)',
              'Oferecer educação infantil em creches e pré-escolas e, com prioridade, o ensino fundamental',
              'Ensino médio com prioridade municipal está errado',
            ],
            [
              'Dever do Estado (art. 4º)',
              'Básica obrigatória dos 4 aos 17 anos; infantil gratuita até 5 anos; atendimento especializado gratuito',
              'Não confundir com a faixa de 6 a 14 anos do ensino fundamental anterior à EC 59/2009',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Prioridade municipal',
        enunciado:
          'Um município decide oferecer prioritariamente o ensino médio e deixa a educação infantil em segundo plano, por entender que o ensino médio é mais importante. Essa escolha está de acordo com a LDB?',
        resolucao:
          'Não. O art. 11, V, atribui ao município a educação infantil em creches e pré-escolas e, com prioridade, o ensino fundamental. O ensino médio, com prioridade, é competência dos estados (art. 10, VI). A educação infantil também não pode ficar em segundo plano na competência municipal.',
      },
      {
        tipo: 'atencao',
        texto:
          'Em alternativas de competência, a banca quase sempre troca o nível de ensino ou a prioridade. Antes de marcar, confirme quem é o ente e qual nível tem prioridade para ele.',
      },
    ],
    fontes: [LDB, CF],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lg-cpc-pericia ---------- */
  {
    temaId: 'lg-cpc-pericia',
    titulo: 'CPC: prova pericial (arts. 464 a 480)',
    resumo:
      'A banca cobra os prazos e os papéis do perito e dos assistentes técnicos, o conteúdo do laudo e o poder do juiz de decidir sem vinculação ao laudo, com base no Código de Processo Civil (Lei 13.105/2015).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **prova pericial** é cabível quando a prova do fato depende de **conhecimento técnico ou científico**. O juiz nomeia um **perito**, escolhido entre profissionais legalmente habilitados e órgãos técnicos ou científicos inscritos em cadastro mantido pelo tribunal (art. 156, § 1º). As partes podem indicar **assistentes técnicos**, que acompanham a perícia e apresentam pareceres, mas não substituem o perito.\n\nAo aceitar o encargo, o perito apresenta em **cinco dias** a proposta de honorários, o currículo comprovando a especialização e os contatos (art. 465, § 2º). As partes têm **quinze dias** para indicar assistentes técnicos e formular quesitos (art. 465, § 1º).\n\nO **laudo** deve conter a exposição do objeto, a análise técnica, o **método utilizado**, a resposta aos quesitos e a conclusão (art. 473). Para cumprir o encargo, o perito pode ouvir testemunhas, obter informações e solicitar documentos (art. 473, § 3º). O juiz não fica vinculado ao laudo, mas deve indicar, na decisão, os motivos para acolhê-lo ou afastá-lo (art. 479).',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Ato', 'Regra', 'Pegadinha'],
          linhas: [
            [
              'Indicação de assistentes e quesitos (art. 465, § 1º)',
              'As partes têm 15 dias, contados da intimação da nomeação',
              'Quinze dias é prazo das partes; cinco dias é prazo do perito',
            ],
            [
              'Aceitação do perito (art. 465, § 2º)',
              'Em 5 dias: proposta de honorários, currículo e contatos',
              'A alternativa que dá 15 dias ao perito está errada',
            ],
            [
              'Conteúdo do laudo (art. 473)',
              'Exposição do objeto, análise técnica, método, resposta aos quesitos e conclusão',
              'Laudo sem método desatende o inciso III do art. 473',
            ],
            [
              'Meios de coleta (art. 473, § 3º)',
              'O perito pode ouvir testemunhas, obter informações e solicitar documentos',
              'Essa faculdade é regular quando necessária ao encargo; a banca a usa para tornar a diligência suspeita',
            ],
            [
              'Perito substituído (art. 468, § 2º)',
              'Quem não devolve, em 15 dias, os valores recebidos por trabalho não realizado fica impedido de atuar como perito judicial por cinco anos',
              'A devolução tem prazo de 15 dias; o impedimento dura 5 anos',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Parecer do assistente',
        enunciado:
          'Um juiz acolhe o parecer do assistente técnico de uma das partes e afasta a conclusão do laudo do perito. A decisão é válida?',
        resolucao:
          'Pode ser, desde que fundamentada. O juiz não está vinculado ao laudo do perito nem ao parecer do assistente (art. 479), mas deve indicar os motivos para considerar um ou outro. Sem fundamentação, a decisão é nula. A alternativa errada seria dizer que o juiz está obrigado a seguir o perito.',
      },
      {
        tipo: 'atencao',
        texto:
          'Dois prazos são trocados com frequência: o perito tem cinco dias para aceitar e apresentar honorários, e as partes têm quinze dias para indicar assistentes e quesitos. O juiz pode afastar o laudo, mas só com fundamentação.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (oito questões, sendo cinco da FGV de 2025 e três da Cebraspe de 2018), a prova pericial aparece em itens sobre prazos, funções do perito e do assistente, conteúdo do laudo e poder de decisão do juiz. A banca costuma transformar um dispositivo real em enunciado e troca um elemento: o prazo, o papel do assistente, a vinculação do juiz ao laudo ou a falta de método. Como a amostra é pequena, use o padrão como orientação, e não como regra isolada.',
      },
    ],
    fontes: [CPC],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lg-loas ---------- */
  {
    temaId: 'lg-loas',
    titulo: 'Assistência social: LOAS (Lei 8.742/1993) e BPC',
    resumo:
      'A banca cobra os requisitos do Benefício de Prestação Continuada (idade, deficiência, renda e revisão) e a distinção entre o BPC e o auxílio-inclusão, sempre a partir do texto da LOAS e de suas alterações.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Lei 8.742/1993** (LOAS) organiza a **assistência social** e garante o **Benefício de Prestação Continuada (BPC)**, pago a idosos e a pessoas com deficiência que não podem prover a própria manutenção nem tê-la provida pela família (art. 20). O benefício equivale a **um salário mínimo mensal**.\n\nPara a pessoa com deficiência, a lei exige **impedimento de longo prazo**, de natureza física, mental, intelectual ou sensorial, com duração mínima de **dois anos** (art. 20, §§ 2º e 10). Para o idoso, a idade exigida é de **65 anos** (art. 20).\n\nO requisito de **renda** é cobrado pela renda familiar **per capita de até um quarto do salário mínimo** (art. 20, § 3º). O BPC é revisto a cada dois anos (art. 21) e pode ser suspenso quando a pessoa com deficiência exerce atividade remunerada (art. 21-A).\n\nA LOAS também prevê o **auxílio-inclusão** (arts. 26-A a 26-C), para quem recebe o BPC e passa a trabalhar.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Benefício', 'Requisito', 'Pegadinha'],
          linhas: [
            [
              'BPC (art. 20)',
              'Um salário mínimo mensal, para pessoa com deficiência ou idoso de 65 anos ou mais',
              'A idade de 60 anos define a pessoa idosa no Estatuto, mas o BPC exige 65 anos',
            ],
            [
              'Renda (art. 20, § 3º)',
              'Renda familiar per capita de até um quarto do salário mínimo',
              'Meio salário mínimo per capita já ultrapassa o limite',
            ],
            [
              'Deficiência (art. 20, §§ 2º e 10)',
              'Impedimento de longo prazo, com duração mínima de dois anos',
              'Impedimento de poucos meses não atende ao requisito',
            ],
            [
              'Revisão (art. 21)',
              'A cada dois anos, para confirmar que as condições continuam',
              'A revisão não é anual',
            ],
            [
              'Auxílio-inclusão (arts. 26-A a 26-C)',
              'Metade do valor do BPC, para pessoa com deficiência moderada ou grave que recebe o BPC e começa a trabalhar com remuneração de até dois salários mínimos',
              'Não é cumulável com o BPC, aposentadoria, pensão, benefício por incapacidade nem seguro-desemprego (art. 26-C)',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Renda e BPC',
        enunciado:
          'Uma pessoa com deficiência de longo prazo, que vive com a família com renda familiar per capita de meio salário mínimo, pede o BPC. Ela tem direito?',
        resolucao:
          'Não, pelo critério de renda do art. 20, § 3º: a renda familiar per capita deve ser de até um quarto do salário mínimo. A deficiência, mesmo comprovada, não afasta o requisito de renda.',
      },
      {
        tipo: 'atencao',
        texto:
          'O auxílio-inclusão não é o BPC: vale metade do benefício, exige que a pessoa já receba o BPC e que comece a trabalhar, e não pode ser cumulado com o próprio BPC.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (quatro questões, três da Cebraspe de 2024 e uma de 2019), a LOAS aparece em itens de certo ou errado que combinam a lei com o Estatuto da Pessoa com Deficiência. A banca cobra o valor e a idade do BPC, o limite de renda per capita, o prazo do impedimento de longo prazo e a diferença entre BPC e auxílio-inclusão. A pegadinha recorrente é atribuir ao auxílio-inclusão um valor ou uma cumulação que a lei não prevê. Como a amostra é pequena, use o padrão como orientação.',
      },
    ],
    fontes: [LOAS],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lg-seguranca-informacao ---------- */
  {
    temaId: 'lg-seguranca-informacao',
    titulo: 'Segurança da informação e crimes cibernéticos',
    resumo:
      'A banca cobra os crimes de invasão de dispositivo informático (Lei 12.737/2012), o regime de guarda de registros do Marco Civil da Internet (Lei 12.965/2014) e a coordenação da Rede Federal de Gestão de Incidentes Cibernéticos (Decreto 10.748/2021), com prazos e penas trocados como pegadinha.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Lei 12.737/2012** tipificou a **invasão de dispositivo informático** no Código Penal (art. 154-A): invadir dispositivo alheio, conectado ou não à rede, com a finalidade de obter, adulterar ou destruir dados ou informações. A pena do caput é de **reclusão de um a quatro anos, e multa**. Há formas qualificadas, como a obtenção de comunicações eletrônicas privadas, com **reclusão de dois a cinco anos, e multa**. A ação penal depende de **representação**, salvo quando o crime é cometido contra a administração pública ou contra empresa concessionária de serviços públicos (art. 154-B).\n\nO **Marco Civil da Internet** (Lei 12.965/2014) trata da guarda de **registros**. O provedor de **conexão** deve manter os registros de conexão, sob sigilo, pelo prazo de **um ano**, e não pode transferir essa responsabilidade a terceiros (art. 13). O provedor de **aplicações** deve manter os registros de acesso a aplicações pelo prazo de **seis meses**, sob sigilo (art. 15). É vedado ao provedor de conexão guardar registros de acesso a aplicações (art. 14).\n\nO **Decreto 10.748/2021** institui a Rede Federal de Gestão de Incidentes Cibernéticos, coordenada pelo Gabinete de Segurança Institucional da Presidência da República (art. 5º, § 1º).',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Norma', 'Regra', 'Pegadinha'],
          linhas: [
            [
              'Invasão de dispositivo (art. 154-A, caput)',
              'Reclusão de 1 a 4 anos, e multa',
              'Detenção de 3 meses a 1 ano era a pena da redação de 2012',
            ],
            [
              'Art. 154-A, § 1º',
              'Quem produz, oferece ou distribui dispositivo ou programa para a invasão responde com a mesma pena',
              'Não é preciso ser quem invade para responder pelo § 1º',
            ],
            [
              'Ação penal (art. 154-B)',
              'Depende de representação, salvo contra a administração pública ou empresa concessionária de serviços públicos',
              'Não é ação pública incondicionada em todos os casos',
            ],
            [
              'Marco Civil, art. 13',
              'Registros de conexão: um ano, sob sigilo, sem transferência a terceiros',
              'Seis meses é o prazo de aplicações, não de conexão',
            ],
            [
              'Marco Civil, art. 15',
              'Registros de acesso a aplicações: seis meses, sob sigilo, pelo provedor organizado, profissional e com fins econômicos',
              'Um ano é o prazo de conexão',
            ],
            [
              'Decreto 10.748/2021, art. 5º',
              'Coordenação pelo GSI, por meio do Departamento de Segurança da Informação e do Centro de Prevenção, Tratamento e Resposta a Incidentes Cibernéticos de Governo',
              'Não há colegiado técnico coordenador: quem coordena é o GSI',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Guarda de registros',
        enunciado:
          'Um provedor de conexão deve guardar, por um ano, os registros de acesso dos usuários a aplicações de internet. A obrigação está correta?',
        resolucao:
          'Não. O provedor de conexão guarda registros de conexão pelo prazo de um ano (art. 13), e a lei veda que ele guarde registros de acesso a aplicações (art. 14). Essa obrigação cabe ao provedor de aplicações, pelo prazo de seis meses (art. 15).',
      },
      {
        tipo: 'atencao',
        texto:
          'A banca troca o prazo e o tipo de provedor. Um ano é de conexão; seis meses é de aplicações. Na invasão de dispositivo, a pena do caput é reclusão de um a quatro anos, e a do § 3º é reclusão de dois a cinco anos.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (dez questões, a maioria Cebraspe de 2023), o tema aparece em itens sobre crimes informáticos, marco civil e o decreto da rede de incidentes. Os padrões são a troca de prazos (um ano para conexão, seis meses para aplicações), a troca de penas (detenção no lugar da reclusão no caput do art. 154-A) e a atribuição da coordenação da rede a um colegiado, quando a norma atribui ao GSI. A banca também testa quem pode iniciar a ação penal, que depende de representação, salvo contra a administração pública ou empresa concessionária de serviços públicos.',
      },
    ],
    fontes: [LEI_12737, MARCO, DEC_10748],
    atualizadoEm: ATUALIZADO,
  },
];
