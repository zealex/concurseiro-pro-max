import type { ResumoTema } from '../../../types';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- pericia-conceitos ---------- */
  {
    temaId: 'pericia-conceitos',
    titulo: 'Perícia médica: ato pericial, atestado e ética do perito',
    resumo:
      'A banca cobra a diferença entre o médico assistente e o médico perito, a independência técnica, o sigilo e o que o Código de Ética Médica proíbe no ato pericial, como atestar sem exame.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **perícia médica** é o ato em que o médico perito responde, por meio de **exame** e **análise de documentos**, a quesitos de natureza médica. Seu resultado serve a uma finalidade administrativa, como um benefício, uma licença ou uma readaptação, ou judicial. O perito não trata o periciado: ele avalia a capacidade de trabalho e o nexo de uma condição de saúde para quem precisa decidir.\n\nA distinção central é entre o **médico assistente**, que trata e emite **atestado** em favor do paciente, e o **médico perito**, que emite **laudo** para o órgão ou o juízo que decide. O atestado do assistente é prova relevante, mas **não vincula** a perícia: o perito pode concluir de forma diferente, desde que fundamente a conclusão no exame e nos documentos.\n\nO ato pericial tem três etapas: **exame** (anamnese, exame clínico e, quando necessário, exames complementares), **análise documental** (prontuário, atestados, exames anteriores e laudos de outros especialistas) e **conclusão fundamentada**, respondendo a cada quesito. O laudo registra identificação, histórico, exame, discussão e conclusão, com assinatura e número de inscrição no CRM.\n\nNo serviço público federal, o perito médico é, em regra, servidor de carreira. Ele atua com a mesma autonomia técnica de qualquer perito, e a sua independência é protegida pela ética, e não pela hierarquia do órgão.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Situações do ato pericial',
          colunas: ['Situação', 'Conduta correta', 'Pegadinha'],
          linhas: [
            [
              'Médico assistente pede benefício para o paciente',
              'Emite atestado e relatório clínico; não decide o benefício',
              'O atestado do assistente não vincula o perito',
            ],
            [
              'Perito recebe atestado de 60 dias, sem exame',
              'Analisa os documentos, examina o periciado e conclui com fundamento',
              'Atestar sem ter praticado o ato profissional é vedado pelo Código de Ética Médica',
            ],
            [
              'Perito tem vínculo pessoal ou profissional com o periciado',
              'Declara impedimento ou suspeição e não realiza o ato',
              'Conflito de interesses compromete a independência técnica',
            ],
            [
              'Órgão pede o diagnóstico completo do periciado',
              'Responde o quesito com o necessário à decisão, respeitando o sigilo',
              'Sigilo alcança o que não é indispensável ao quesito',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Independência técnica:** o perito decide conforme a ciência e a norma, sem se submeter a pressões do órgão, do segurado ou do empregador.',
          '**Fundamentação:** toda conclusão remete a exame, documento ou dado objetivo. Afirmação sem base não é perícia.',
          '**Sigilo:** o laudo ao órgão contém o necessário ao quesito. Informações íntimas ou irrelevantes não são repassadas.',
          '**Registro:** o ato fica documentado no processo administrativo ou judicial, com data, identificação e assinatura do perito.',
          '**Normas aplicáveis:** o Código de Ética Médica (Resolução CFM 2.217/2018) e as resoluções do CFM sobre atestado médico, como a Resolução CFM 1.658/2002, cuja vigência atual deve ser conferida. A Resolução CFM 2.183/2018, citada no currículo do app, teve trechos suspensos judicialmente e foi parcialmente revogada depois: confira o status antes de citá-la.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Item de banca sobre o ato pericial',
        enunciado:
          'Sobre a perícia médica, assinale a alternativa correta. (A) O médico assistente é o perito natural do segurado, e o seu atestado encerra a discussão. (B) O perito pode emitir laudo sem examinar o periciado, desde que haja atestado recente. (C) O perito responde aos quesitos com independência técnica, com base no exame e nos documentos. (D) O perito deve revelar ao órgão todo o diagnóstico, por ser dever do Estado. (E) O perito pode atuar no caso de paciente com quem mantém vínculo pessoal, desde que informe o órgão.',
        resolucao:
          'Gabarito C. A alternativa A confunde o atestado do assistente com a perícia, que não é vinculante. A B ignora que atestar sem o ato profissional é vedado. A D viola o sigilo, que alcança o que não é necessário ao quesito. A E ignora o impedimento e a suspeição: o conflito de interesses impede a atuação, e não basta informá-lo.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) atestado de médico assistente não vincula a perícia; (b) atestar sem ter examinado ou analisado o caso é infração ética, e não apenas um erro formal; (c) o perito não trata nem prescreve para o periciado; (d) sigilo não é sinônimo de sonegar ao órgão o que é indispensável ao quesito; (e) citar resoluções exige conferir a vigência atual no site do CFM, porque normas de ética e de atestado foram alteradas e parcialmente suspensas.',
      },
    ],
    fontes: [
      'Código de Ética Médica, Resolução CFM 2.217/2018 (cem.cfm.org.br)',
      'Lei 8.213/1991, art. 101, exame médico-pericial (planalto.gov.br/ccivil_03/leis/l8213cons.htm)',
      'Resolução CFM 1.658/2002, atestados (vigência a conferir)',
      'Resolução CFM 2.183/2018 (vigência a conferir)',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- incapacidade-laboral ---------- */
  {
    temaId: 'incapacidade-laboral',
    titulo: 'Incapacidade laborativa: conceito, datas da perícia e carência',
    resumo:
      'A banca cobra a diferença entre incapacidade e doença, o critério da atividade habitual × qualquer atividade, as datas da perícia (DID, DII, DER, DIB e DCB) e a regra de pré-existência, sempre com a carência e suas exceções.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Incapacidade laborativa** é a impossibilidade de exercer uma atividade de trabalho por causa de uma condição de saúde. Doença não é sinônimo de incapacidade: um diabético com glicemia controlada, uma hérnia assintomática ou um câncer em remissão podem não gerar incapacidade alguma. A perícia pergunta o que a pessoa não consegue fazer e para qual atividade, e não apenas qual é o diagnóstico.\n\nA lei usa dois parâmetros. O **auxílio por incapacidade temporária**, antigo auxílio-doença (Lei 8.213/1991, art. 59), exige incapacidade para a **atividade habitual** por mais de 15 dias consecutivos. A **aposentadoria por incapacidade permanente**, antiga aposentadoria por invalidez (art. 42), exige incapacidade insuscetível de reabilitação para o exercício de atividade que garanta a subsistência, ou seja, para **qualquer atividade**. Por isso, o mesmo quadro pode dar direito ao auxílio e não à aposentadoria.\n\nA incapacidade é **total** ou **parcial**, e **temporária** ou **permanente**. A temporária é a que tem prognóstico de recuperação, com data estimada. A permanente é a que não tem essa perspectiva. A parcial, com sequela definitiva que reduz a capacidade para a atividade habitual, é o pressuposto do auxílio-acidente (art. 86), e não do auxílio por incapacidade temporária.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'As datas da perícia',
          colunas: ['Sigla', 'Significado', 'Pegadinha'],
          linhas: [
            [
              'DID',
              'Data do início da doença, segundo os elementos do processo',
              'Não é necessariamente a data do diagnóstico',
            ],
            [
              'DII',
              'Data do início da incapacidade, fixada pelo perito',
              'Pode ser anterior à DER; define a carência e a pré-existência',
            ],
            [
              'DER',
              'Data da entrada do requerimento no INSS',
              'É a base da DIB quando o pedido é feito depois de 30 dias do afastamento',
            ],
            [
              'DIB',
              'Data do início do benefício',
              'Em regra, a DER; se o pedido vier em até 30 dias do afastamento, a DII (conferir o regulamento, Decreto 3.048/1999)',
            ],
            [
              'DCB',
              'Data de cessação do benefício, fixada na concessão ou na revisão',
              'Pode ser prorrogada a pedido do segurado, antes do vencimento',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Carência:** são exigidas 12 contribuições mensais para o auxílio e a aposentadoria por incapacidade (art. 25, I), salvo em acidente de qualquer natureza ou em doença profissional e do trabalho (art. 26, II).',
          '**Pré-existência:** não tem direito ao auxílio o segurado que se filiou ao RGPS já portador da doença ou lesão invocada, salvo se a incapacidade sobrevier por progressão ou agravamento (art. 59, parágrafo único).',
          '**Prognóstico:** a perícia estima quando a incapacidade deve cessar. Havendo recuperação prevista, o benefício é temporário, com DCB.',
          '**Reavaliação:** o segurado pode pedir prorrogação antes da DCB, e o benefício pode ser revisto por nova perícia.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Pré-existência com agravamento',
        enunciado:
          'Trabalhador tem o primeiro vínculo com a Previdência em janeiro, já com lombalgia crônica diagnosticada em 2019. Em março, requer auxílio por incapacidade temporária, porque a dor piorou e impede o trabalho com carga. A perícia verifica piora clínica, com início da incapacidade em fevereiro. Há direito?',
        resolucao:
          'Não. A pré-existência do art. 59, parágrafo único, impede o benefício, e a exceção de **progressão ou agravamento** não resolve o caso sozinha. A doença não é acidente nem doença do trabalho informada, então a carência de 12 contribuições (art. 25, I) é exigida. Como o vínculo começou em janeiro, a carência não está cumprida, e o pedido seria negado mesmo com o agravamento comprovado. A análise seria outra se a incapacidade decorresse de acidente ou de doença do trabalho (art. 26, II).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) DID, DII e DER não são a mesma data, e a banca troca a DII pela DER para testar o prazo de carência; (b) o auxílio exige incapacidade para a atividade habitual, e a aposentadoria exige incapacidade para qualquer atividade; (c) doença crônica não gera benefício por si só; (d) pré-existência não é exclusão automática, porque há a exceção de progressão ou agravamento; (e) a carência de 12 contribuições é dispensada em acidente de qualquer natureza e em doença do trabalho, e não em doença comum.',
      },
    ],
    fontes: [
      'Lei 8.213/1991, arts. 25, 26, 42, 59 e 60 (planalto.gov.br/ccivil_03/leis/l8213cons.htm)',
      'Decreto 3.048/1999, regulamento da Previdência Social, datas e DIB (planalto.gov.br/ccivil_03/decreto/d3048.htm, conferir)',
      'Emenda Constitucional 103/2019, art. 201, § 1º (aposentadoria por incapacidade permanente)',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- pericia-previdenciaria ---------- */
  {
    temaId: 'pericia-previdenciaria',
    titulo: 'Benefícios por incapacidade, reabilitação e estabilidade acidentária',
    resumo:
      'A banca cobra os quatro instrumentos do RGPS ligados à perícia (auxílio por incapacidade temporária, aposentadoria por incapacidade permanente, auxílio-acidente e reabilitação profissional), a carência, a estabilidade acidentária de 12 meses e a cota de reabilitados nas empresas (art. 93).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O Regime Geral de Previdência Social oferece benefícios que dependem da perícia médica do INSS. Três deles lidam com a incapacidade para o trabalho, e um programa, a **reabilitação profissional**, existe para recolocar o segurado. A distinção entre eles depende de dois critérios: o grau da incapacidade (temporária ou permanente, total ou parcial) e a atividade de referência (a habitual ou qualquer outra).\n\nA **carência** é de 12 contribuições mensais para o auxílio por incapacidade temporária e para a aposentadoria por incapacidade permanente (Lei 8.213/1991, art. 25, I). Ela é dispensada, pelo art. 26, II, quando a causa é acidente de qualquer natureza ou doença profissional ou do trabalho. O auxílio-acidente não exige carência (art. 26, I).\n\nA legislação recente, incluindo a Emenda Constitucional 103/2019, adotou nomenclatura nova: o antigo auxílio-doença passou a ser chamado de auxílio por incapacidade temporária, e a antiga aposentadoria por invalidez, de aposentadoria por incapacidade permanente. As duas denominações aparecem em prova, e a banca costuma exigir que o candidato reconheça o mesmo benefício nos dois nomes. Convém conferir a norma que introduziu cada denominação.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Os benefícios e a reabilitação',
          colunas: ['Prestação', 'Requisito central', 'Quando termina ou o que é pago'],
          linhas: [
            [
              'Auxílio por incapacidade temporária (antigo auxílio-doença)',
              'Incapacidade para a atividade habitual por mais de 15 dias consecutivos, com carência quando não há acidente',
              'Cessa com a recuperação, com a DCB ou com a conversão em aposentadoria',
            ],
            [
              'Aposentadoria por incapacidade permanente (antiga aposentadoria por invalidez)',
              'Incapacidade insuscetível de reabilitação para qualquer atividade que garanta a subsistência',
              'Mantida enquanto perdurar a incapacidade, com reavaliação periódica',
            ],
            [
              'Auxílio-acidente',
              'Sequela definitiva após a consolidação das lesões, que reduz a capacidade para a atividade habitual (art. 86)',
              'Indenização de 50% do salário de benefício; é cessado com a concessão de aposentadoria',
            ],
            [
              'Reabilitação profissional',
              'Segurado incapaz para a atividade habitual, mas recuperável para outra (art. 62 e arts. 89 a 93)',
              'O benefício não cessa até a habilitação em nova atividade',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Estabilidade acidentária (art. 118):** o segurado que recebeu auxílio por incapacidade temporária de origem acidentária tem garantia de emprego por 12 meses após a cessação, independentemente de ter recebido auxílio-acidente. A Súmula 378 do TST segue esse entendimento.',
          '**Cota de reabilitados (art. 93):** empresas com 100 ou mais empregados preenchem de 2% a 5% dos cargos com beneficiários reabilitados ou pessoas com deficiência. São 2% de 100 a 200 empregados, 3% de 201 a 500, 4% de 501 a 1.000 e 5% acima de 1.000.',
          '**Reabilitação em curso:** o INSS deve oferecer o programa ao segurado que não pode voltar à atividade habitual, e o benefício continua até a habilitação (art. 62).',
          '**Prazo de recuperação:** a concessão do benefício temporário deve indicar prazo estimado de recuperação, e a cessação depende de nova avaliação. Conferir a redação atual do art. 60 sobre esse ponto.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Sequela após lesão no trabalho',
        enunciado:
          'Operador de máquinas, 45 anos, sofre lesão no ombro em acidente de trabalho e recebe auxílio por incapacidade temporária por oito meses. Na alta, a perícia constata sequela definitiva, que o impede de operar máquinas, mas permite atividades administrativas. Qual é a prestação devida e há outra garantia?',
        resolucao:
          'A sequela definitiva, com redução da capacidade para a atividade habitual e sem incapacidade para outra atividade, caracteriza o **auxílio-acidente** (art. 86), indenização de 50% do salário de benefício, sem carência (art. 26, I). A reabilitação para atividade administrativa deve ser oferecida, porque a incapacidade é para a atividade habitual (art. 62). Como o auxílio foi de origem acidentária, há ainda a **estabilidade de 12 meses** após a cessação (art. 118).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o auxílio-acidente exige sequela definitiva, e não incapacidade total; ele é cessado com a aposentadoria; (b) a estabilidade de 12 meses (art. 118) vale para o auxílio acidentário, mesmo sem auxílio-acidente; (c) a carência não é exigida no auxílio-acidente (art. 26, I) nem, nos benefícios por incapacidade, em acidente e doença do trabalho (art. 26, II), mas é exigida em doença comum; (d) a cota do art. 93 é calculada pelo número de empregados da empresa, e não pela folha de pagamento; (e) durante a reabilitação, o benefício não cessa.',
      },
    ],
    fontes: [
      'Lei 8.213/1991, arts. 25, 26, 42, 62, 86, 89 a 93 e 118 (planalto.gov.br/ccivil_03/leis/l8213cons.htm)',
      'Emenda Constitucional 103/2019 (planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc103.htm)',
      'Súmula 378 do TST (tst.jus.br)',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- pericia-deficiencia-bpc ---------- */
  {
    temaId: 'pericia-deficiencia-bpc',
    titulo: 'BPC/LOAS e avaliação biopsicossocial da deficiência',
    resumo:
      'A banca cobra os requisitos do BPC (idoso de 65 anos ou mais, ou pessoa com deficiência de longo prazo, com renda familiar per capita limitada e sem acumulação), o conceito de deficiência da Lei 13.146/2015 e o modelo biopsicossocial da CIF, que orienta a avaliação.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **Benefício de Prestação Continuada** (BPC), previsto na Lei Orgânica da Assistência Social (Lei 8.742/1993, art. 20), é benefício **assistencial**, e não previdenciário. Ele é pago a idosos com 65 anos ou mais e a pessoas com deficiência que não têm meios de prover a própria manutenção nem de tê-la provida pela família. Por ser assistencial, não exige contribuição nem carência, e seu valor é de um salário mínimo.\n\nO critério de **renda** é a renda familiar mensal **per capita** inferior a um quarto do salário mínimo (art. 20, § 3º). O STF já julgou pontos desse critério e a legislação foi alterada, por isso a banca costuma pedir o texto vigente: confira antes de responder sobre um caso concreto. O BPC **não pode ser acumulado** com outro benefício da seguridade social, salvo exceções legais (art. 20, § 4º). O benefício deve ser revisto a cada dois anos (art. 21).',
      },
      {
        tipo: 'texto',
        texto:
          'O conceito de **pessoa com deficiência** foi reescrito pela Lei Brasileira de Inclusão (Lei 13.146/2015, art. 2º): é quem tem **impedimento de longo prazo** de natureza física, mental, intelectual ou sensorial, que, em interação com uma ou mais barreiras, pode obstruir a participação plena e efetiva na sociedade, em igualdade de condições com as demais pessoas. O **impedimento de longo prazo** é o que produz efeitos pelo prazo mínimo de dois anos. A regra está na Lei 8.742/1993, art. 20, § 2º, II, com a redação dada pela Lei 12.435/2011; a numeração mudou com alterações posteriores, então confira o texto vigente.\n\nO modelo é **biopsicossocial**: combina a condição de saúde (função e estrutura do corpo), as atividades e a participação, e os fatores ambientais e pessoais. A referência técnica é a **Classificação Internacional de Funcionalidade, Incapacidade e Saúde (CIF)**, da OMS. Assim, o diagnóstico do CID é apenas um dado, e a avaliação mede as barreiras e a participação. A Lei 15.077/2024 tornou obrigatória a avaliação biopsicossocial no BPC (conferir o texto).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Três modelos de deficiência',
          colunas: ['Modelo', 'Ideia central', 'Relação com a prova'],
          linhas: [
            [
              'Médico',
              'A deficiência é atributo da pessoa, medido pela lesão ou pela doença',
              'Superado para o BPC; o diagnóstico sozinho não define deficiência',
            ],
            [
              'Social',
              'A deficiência resulta também das barreiras da sociedade, e não só do corpo',
              'Origem da ideia de barreiras incorporada pela Lei 13.146/2015',
            ],
            [
              'Biopsicossocial',
              'Interação entre condição de saúde, funcionalidade, barreiras e fatores pessoais',
              'Padrão da avaliação atual, com base na CIF',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Avaliação:** é feita por equipe multiprofissional e interdisciplinar (Lei 13.146/2015, art. 2º, § 1º). No BPC, a avaliação combina a perícia médica com a avaliação social, que considera barreiras e participação.',
          '**Impedimento de longo prazo:** dois anos mínimos de efeitos. Uma condição temporária de seis meses, com recuperação prevista, não é deficiência para o BPC, ainda que cause incapacidade.',
          '**Idoso:** não precisa de avaliação de deficiência. Basta a idade de 65 anos e o critério de renda.',
          '**Renda per capita:** divide-se a renda familiar pelo número de pessoas da família, conforme a definição legal de família (art. 20, § 1º).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Idoso e pessoa com fratura',
        enunciado:
          'Caso 1: idoso de 67 anos, sem deficiência, com renda familiar per capita de um quinto do salário mínimo. Caso 2: adulto de 40 anos com fratura de fêmur, incapacitado por seis meses, com recuperação total prevista. Qual dos dois pode receber BPC?',
        resolucao:
          'O caso 1 preenche os requisitos: a idade de 65 anos basta para o idoso, e a renda está abaixo de um quarto do salário mínimo. O caso 2 não atende, ainda que haja incapacidade temporária, porque o impedimento precisa durar no mínimo dois anos. Para ele, a via é o auxílio por incapacidade temporária do RGPS, desde que a carência seja cumprida ou que o caso seja de acidente, em que a carência é dispensada (art. 26, II).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o BPC é assistencial, sem contribuição nem carência; (b) idoso é a partir de 65 anos, e a deficiência exige impedimento de longo prazo de no mínimo dois anos, e não apenas incapacidade; (c) incapacidade temporária curta não gera BPC, mas pode gerar benefício previdenciário; (d) o BPC não se acumula com outros benefícios da seguridade, salvo exceções legais; (e) o critério de renda tem interpretação do STF e alterações legais: não responda sobre um caso concreto sem conferir o texto vigente.',
      },
    ],
    fontes: [
      'Lei 8.742/1993 (LOAS), arts. 20 e 21 (planalto.gov.br/ccivil_03/leis/l8742compilado.htm)',
      'Lei 13.146/2015 (Estatuto da Pessoa com Deficiência), art. 2º (planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm)',
      'Decreto 6.214/2007, regulamento do BPC (planalto.gov.br/ccivil_03/_ato2007-2010/2007/decreto/d6214compilado.htm)',
      'Lei 10.741/2003 (Estatuto do Idoso), art. 34 (conferir)',
      'Lei 15.077/2024, avaliação biopsicossocial no BPC (conferir)',
      'CIF, Classificação Internacional de Funcionalidade, OMS (2001)',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- pericia-servidor ---------- */
  {
    temaId: 'pericia-servidor',
    titulo: 'Perícia do servidor federal: Lei 8.112, junta médica e RPPS',
    resumo:
      'A banca cobra as regras da perícia oficial do servidor federal (Lei 8.112/1990): a licença para tratamento de saúde com perícia e suas dispensas, a readaptação, a aposentadoria por invalidez com licença prévia e os proventos no RPPS após a EC 103/2019.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'No serviço público federal, a **Lei 8.112/1990** regula as licenças e a aposentadoria por incapacidade. A regra é a **perícia oficial**: a licença para tratamento de saúde é concedida com base em perícia oficial, por junta médica ou órgão designado, e a remuneração é mantida durante o afastamento (arts. 202 e 203). O **atestado** do médico particular não substitui a perícia quando ela é exigida.\n\nHá, porém, uma exceção importante: a licença para tratamento de saúde inferior a 15 dias, dentro de um ano, pode ser dispensada de perícia oficial, na forma do regulamento (art. 204). O regulamento é o Decreto 7.003/2009, alterado pelo Decreto 11.255/2022, que passou a tratar o prazo em dias corridos; confira o texto atual. Afastamentos maiores dependem de perícia.\n\nA **readaptação** é a investidura do servidor em cargo com atribuições e responsabilidades compatíveis com a limitação que sofreu, verificada em inspeção médica (art. 24). Ela é **diferente de desvio de função**: é formal, depende da inspeção médica e ocorre em cargo compatível, e não em tarefas improvisadas.',
      },
      {
        tipo: 'texto',
        texto:
          'A **aposentadoria por invalidez** do servidor federal é precedida de licença para tratamento de saúde de até 24 meses (art. 188, § 1º). Quando a causa é **acidente em serviço**, **doença profissional** ou **doença grave, contagiosa ou incurável**, na forma da lei, os proventos são integrais, e não proporcionais (art. 186, § 1º; conferir a redação vigente).\n\nNo **RPPS**, regime próprio de previdência que a Lei 9.717/1998 regula em normas gerais, a Emenda Constitucional 103/2019 trouxe a regra constitucional: a aposentadoria por incapacidade permanente (art. 40, § 1º, I, da CF/88) tem proventos **proporcionais ao tempo de contribuição**, exceto nas hipóteses de acidente em serviço, moléstia profissional e doenças graves, contagiosas ou incuráveis, na forma da lei. Estados e municípios têm lei própria, que pode diferir da federal, e a banca costuma separar a regra da União das regras locais.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Quadro de regras do servidor federal',
          colunas: ['Situação', 'Regra', 'Atenção'],
          linhas: [
            [
              'Afastamento de 10 dias para tratamento de saúde',
              'Dispensa de perícia oficial, na forma do regulamento (art. 204)',
              'O limite é de 15 dias, e não de 30; confira a redação atual do decreto',
            ],
            [
              'Afastamento de 40 dias por doença, com atestado de médico particular',
              'Depende de perícia oficial, por junta médica',
              'Atestado isolado não basta acima do limite',
            ],
            [
              'Servidor sem condição para a função original, com limitação verificada em inspeção',
              'Readaptação em cargo compatível (art. 24)',
              'Não é desvio de função nem promoção',
            ],
            [
              'Aposentadoria por invalidez do servidor',
              'Precedida de licença de até 24 meses (art. 188, § 1º)',
              'Proventos integrais em acidente em serviço ou doença grave (art. 186, § 1º)',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Junta médica oficial:** a perícia do servidor é feita por junta ou órgão médico oficial. O atestado de médico particular é prova a ser analisada, e não decide sozinho.',
          '**Lei 9.717/1998:** normas gerais do RPPS, com regras de equilíbrio financeiro e atuarial e de benefícios mínimos. Cada ente federativo tem a sua lei.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Dispensa de perícia',
        enunciado:
          'Servidor federal estável afasta-se por tratamento de saúde por 10 dias, com atestado de médico particular, sem outro afastamento no ano. Depois, ele tem outro afastamento de 25 dias, com atestado semelhante. Quais dos dois exigem perícia oficial?',
        resolucao:
          'O primeiro afastamento, inferior a 15 dias e único no ano, pode ser dispensado de perícia oficial (art. 204). O segundo, de 25 dias, depende de perícia oficial: o atestado de médico particular não basta, e a licença só é concedida após a perícia. A regra é objetiva, e não depende da conveniência do servidor.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o limite de dispensa de perícia é de 15 dias (art. 204, com a redação do decreto regulamentar a conferir), e não de 30; (b) readaptação não é desvio de função; (c) a aposentadoria por invalidez de servidor federal é precedida de licença de até 24 meses; (d) proventos integrais por acidente em serviço e doença grave são exceção, e não regra; (e) o RPPS de estados e municípios tem lei própria, que pode mudar a regra federal.',
      },
    ],
    fontes: [
      'Lei 8.112/1990, arts. 24, 186, 188 e 202 a 205 (planalto.gov.br/ccivil_03/leis/l8112cons.htm)',
      'Decreto 7.003/2009, licença para tratamento de saúde',
      'Decreto 11.255/2022, alteração da regulamentação da licença (conferir)',
      'Constituição Federal, art. 40, § 1º, I, com a redação da EC 103/2019',
      'Lei 9.717/1998, normas gerais do RPPS',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- nexo-causal ---------- */
  {
    temaId: 'nexo-causal',
    titulo: 'Acidente do trabalho, doença ocupacional, nexo causal e CAT',
    resumo:
      'A banca cobra as definições legais de acidente do trabalho e de doença ocupacional (arts. 19 a 21 da Lei 8.213/1991), a diferença entre doença profissional e doença do trabalho, o NTEP como presunção de nexo, a CAT (art. 22) e a estabilidade de 12 meses (art. 118), além da classificação de Schilling, que é apoio técnico e não lei.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **acidente do trabalho** é o que acontece a serviço da empresa ou pelo exercício do trabalho, causando lesão corporal ou perturbação funcional que leve à morte, à perda ou à redução, permanente ou temporária, da capacidade para o trabalho (Lei 8.213/1991, art. 19). Ele costuma ter um evento **súbito** e identificável, como uma queda ou um corte.\n\nA **doença ocupacional** tem outra lógica: é a que se instala ou se agrava pelo trabalho, de forma gradual. O art. 20 a divide em duas. A **doença profissional** é produzida ou desencadeada pelo exercício de trabalho peculiar a determinada atividade ou agente, como a silicose do mineiro, e consta da lista do Anexo II do Regulamento da Previdência Social (Decreto 3.048/1999). A **doença do trabalho** é adquirida em função de condições especiais em que o trabalho é realizado, como a LER/DORT do digitador, também listada no Anexo II.\n\nNão são ocupacionais, pelo art. 20, § 1º, as doenças degenerativas, as inerentes ao grupo etário, as que não produzem incapacidade e as endêmicas, salvo quando a exposição decorre diretamente da natureza do trabalho. Já a doença não listada, mas resultante comprovadamente das condições de trabalho, é acidente (art. 20, § 2º).',
      },
      {
        tipo: 'texto',
        texto:
          'A **concausa** não afasta o nexo. Pelo art. 21, I, o acidente é do trabalho mesmo que o trabalho tenha contribuído de forma direta, mas não única, para a lesão, a incapacidade ou a morte. Basta a contribuição direta. Essa é uma das regras mais cobradas, porque a banca troca “causa única” por “contribuição direta”.\n\nO **NTEP**, nexo técnico epidemiológico previdenciário, foi criado pela Lei 11.430/2006 (art. 21-A). Ele presume o nexo quando há associação estatística entre o CID do segurado e o CNAE da empresa, conforme as listas do regulamento. É uma **presunção relativa**: a empresa pode contestá-la, e a perícia pode afastá-la com fundamento.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Classificação prática do nexo',
          colunas: ['Conceito', 'Base legal', 'Pegadinha'],
          linhas: [
            ['Acidente do trabalho típico', 'Lei 8.213/1991, art. 19', 'Exige evento súbito, e não exposição lenta'],
            ['Doença profissional', 'Art. 20, I, e Anexo II do regulamento', 'O agente ou a atividade é que é peculiar'],
            ['Doença do trabalho', 'Art. 20, II, e Anexo II do regulamento', 'O que conta são as condições especiais de trabalho'],
            ['Concausa', 'Art. 21, I', 'Não precisa ser causa única; basta a contribuição direta'],
            ['NTEP', 'Art. 21-A (Lei 11.430/2006)', 'Presunção relativa, que a empresa pode contestar'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Schilling (apoio técnico, não lei):** grupo I, o trabalho sempre causa a doença, como a asbestose de quem trabalha com amianto. Grupo II, o trabalho é fator de risco em doença de causas múltiplas, como as osteomusculares e as coronarianas. Grupo III, o trabalho desencadeia ou agrava um distúrbio latente, como a alergia a produto químico usado na função.',
          '**Vigência a conferir:** o currículo do app cita a Resolução CFM 2.183/2018 para o nexo e a classificação. Ela teve trechos suspensos judicialmente e revogação parcial posterior. Não a cite como fonte vigente sem checar o status, e lembre que a classificação de Schilling não depende dela.',
          '**CAT (art. 22):** a empresa deve comunicar o acidente ao INSS até o primeiro dia útil seguinte ao da ocorrência; em caso de morte, de imediato à autoridade competente. Também podem comunicá-lo o próprio acidentado, dependentes, entidade sindical, médico que o assistiu e autoridade pública (§ 2º).',
          '**Estabilidade (art. 118):** garantia de emprego de 12 meses após a cessação do auxílio por incapacidade temporária de origem acidentária, independentemente de auxílio-acidente.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Digitador com LER/DORT',
        enunciado:
          'Digitador de banco, com LER/DORT, afasta-se por três meses. A empresa não emitiu CAT. O perito verifica que a doença consta da lista de doença do trabalho para a atividade, com condições de digitação repetitiva. Quais são as consequências?',
        resolucao:
          'O nexo é reconhecido pelo art. 20, II, por se tratar de doença do trabalho constante do Anexo II. A falta de CAT é descumprimento da empresa, mas não impede o reconhecimento: o próprio segurado, o sindicato ou o médico podem comunicar o acidente (art. 22, § 2º). Como o benefício é de origem acidentária, há estabilidade de 12 meses após a cessação (art. 118), e a carência não é exigida (art. 26, II).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) doença profissional depende do agente ou da atividade listada, e doença do trabalho depende das condições especiais; (b) concausa não exclui o nexo; (c) doença degenerativa e endêmica ficam fora, salvo exposição direta; (d) o NTEP é presunção relativa, e a empresa pode contestá-lo; (e) a CAT é devida no primeiro dia útil seguinte, ou de imediato em caso de morte; (f) a estabilidade de 12 meses independe do auxílio-acidente; (g) a classificação de Schilling é apoio técnico, e a norma do CFM citada exige conferência de vigência.',
      },
    ],
    fontes: [
      'Lei 8.213/1991, arts. 19 a 22, 26, 118 e 21-A (planalto.gov.br/ccivil_03/leis/l8213cons.htm)',
      'Lei 11.430/2006, NTEP',
      'Decreto 3.048/1999, Anexo II (planalto.gov.br/ccivil_03/decreto/d3048.htm)',
      'Classificação de Schilling, apoio técnico (não é norma)',
      'Resolução CFM 2.183/2018 (vigência a conferir)',
      'Súmula 378 do TST',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- pericia-saude-mental ---------- */
  {
    temaId: 'pericia-saude-mental',
    titulo: 'Perícia em saúde mental: transtornos mais periciados e simulação',
    resumo:
      'A banca cobra os transtornos que mais geram pedidos de benefício (depressivos, ansiosos, psicóticos, bipolares, por uso de substâncias e de estresse), a distinção entre simulação, dissimulação e agravação, e o método pericial: exame do estado mental, histórico, tratamento e confronto de dados.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A perícia psiquiátrica tem uma dificuldade que a perícia de fratura não tem: o sintoma é **relatado**, e não visto. Por isso, o método é o **exame do estado mental** (aparência, atitude, humor, pensamento, percepção, cognição e juízo crítico), somado ao **histórico** do quadro, ao **prontuário** e aos **tratamentos** já feitos, com a adesão ao tratamento e a resposta a ele. Nenhum desses elementos, isolado, decide a perícia.\n\nA incapacidade psiquiátrica também é **funcional**: a pergunta é o que a pessoa não consegue fazer no trabalho, com que frequência e em que intensidade. Um transtorno pode existir sem gerar incapacidade para a atividade habitual, e uma condição controlada, com tratamento regular, em regra não gera incapacidade por si só. Avalia-se a carga do transtorno, e não o rótulo.\n\nAs perícias do INSS costumam usar a **CID-10**, capítulo V (transtornos mentais e comportamentais, códigos F). Os diagnósticos mais periciados são os depressivos (F32 e F33), os ansiosos (F41), o estresse pós-traumático (F43.1), os psicóticos (F20, esquizofrenia, e F2x), o bipolar (F31) e os transtornos por uso de substâncias (F10 a F19). A OMS já publicou a CID-11, então confira a versão adotada pelo órgão antes de citar um código.\n\nQuadros sem achado objetivo correspondente, como dor ou fadiga sem exame que as sustente, dependem mais do relato e exigem cuidado redobrado na análise. Nesses casos, a coerência entre o que se relata, o que se observa e o que consta no histórico pesa mais do que qualquer escala isolada.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Simulação, dissimulação e agravação',
          colunas: ['Conceito', 'O que acontece', 'Como a perícia trata'],
          linhas: [
            [
              'Simulação',
              'Produção consciente e intencional de sintomas que não existem',
              'Exige confronto de dados; não se conclui só pelo relato, e o registro é factual',
            ],
            [
              'Dissimulação',
              'Ocultação de sintomas que existem',
              'Aparece quando o exame e o histórico mostram sinais que o periciado nega',
            ],
            [
              'Agravação',
              'Exagero consciente de sintoma real',
              'Descreve-se o exagero e a diferença entre relato e observação, sem rotular',
            ],
            [
              'Transtorno factício',
              'Sintomas produzidos com motivação interna, para ocupar o papel de doente',
              'É diagnóstico psiquiátrico, diferente da simulação, que costuma ter ganho externo como o benefício',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Coerência:** compare queixa, exame e histórico. A distância entre eles não prova simulação, mas exige registro e explicação.',
          '**Dados objetivos:** prontuários, internações, uso de medicação, adesão e resposta ao tratamento. Escalas padronizadas ajudam, mas são apoio, e não diagnóstico.',
          '**Registro factual:** descreva o que foi observado, como fala, postura, relato e contradições, sem usar a palavra “simulador” como conclusão.',
          '**Psiquiatra assistente:** o laudo do médico que trata é prova relevante, e a discordância deve ser fundamentada.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Relato sem coerência',
        enunciado:
          'Periciado de 38 anos relata crises psicóticas graves e incapacidade total. Na entrevista, mantém conversa coerente e organizada, sem alterações do pensamento. O prontuário mostra adesão regular ao tratamento, com boa resposta e sem internações há dois anos. Como conduzir a perícia?',
        resolucao:
          'O perito não conclui simulação apenas pela distância entre o relato e a observação. Ele confronta os dados: o exame do estado mental e o prontuário indicam sintomas controlados, sem alteração do pensamento no momento da perícia. O laudo descreve esses fatos, avalia a incapacidade para a atividade habitual e, se necessário, indica avaliação complementar ou especializada, sem rótulo de simulação.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) simulação é intencional, e dissimulação é ocultação; a banca troca os dois termos com frequência; (b) transtorno controlado não gera incapacidade automática; (c) o perito não conclui simulação apenas pelo relato ou pela distância entre o relato e o exame; (d) o transtorno factício é diagnóstico, e não simples simulação; (e) confira a versão da CID adotada pelo órgão, porque a CID-11 já foi publicada.',
      },
    ],
    fontes: [
      'CID-10, OMS, capítulo V (transtornos mentais e comportamentais)',
      'Lei 8.213/1991, arts. 59 e 62 (planalto.gov.br/ccivil_03/leis/l8213cons.htm)',
      'Código de Ética Médica, Resolução CFM 2.217/2018 (cem.cfm.org.br)',
      'OMS, CID-11 (conferir a versão adotada pelo órgão)',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- telepericia ---------- */
  {
    temaId: 'telepericia',
    titulo: 'Telessaúde, telemedicina e teleperícia',
    resumo:
      'A banca cobra o marco legal da telessaúde (Lei 14.510/2022), a distinção entre teleconsulta, telediagnóstico, telemonitoramento e teleperícia e os limites da perícia à distância, que exige o exame presencial quando ele é indispensável ao quesito.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **telessaúde** é o gênero: a prestação de serviços de saúde mediada por tecnologias de informação e comunicação. A **telemedicina** é a sua parte médica. A **Lei 14.510/2022** autorizou e disciplinou a telessaúde em todo o território nacional, com regras sobre a prestação, o registro e a proteção de dados. No plano ético, a Resolução CFM 2.314/2022 trata da telemedicina; a vigência de normas do CFM mudou mais de uma vez, então confira a versão atual antes de responder.\n\nA **teleperícia** é a perícia realizada à distância, por videoconferência ou sistema equivalente, com base em documentos, entrevista e observação do periciado pela tela. Ela não se confunde com a teleconsulta comum, porque tem outro objetivo: responder a quesitos administrativos ou judiciais, com efeito sobre o direito de terceiro. Por isso, exige identificação do periciado, consentimento informado, registro do ato e a garantia de que o exame possível é suficiente para o quesito.\n\nO limite é claro: quando o quesito depende de **exame físico**, como amplitude de movimento, força, sinais de inflamação, cicatriz ou exame neurológico, a perícia presencial é necessária, porque a tela não reproduz o exame. Em saúde mental, a observação remota pode bastar em parte, desde que o perito registre o alcance e a limitação.\n\nNa prática, a teleperícia tende a ser aceita para análise documental, revisão de processo e acompanhamento, e tende a ser recusada quando o quesito depende de exame físico. Em qualquer caso, o perito deve dizer no laudo o que examinou e o que não examinou, e o órgão decide com essa ressalva. Vale também separar perícia de atendimento: quem trata o paciente não deve, em regra, periciá-lo, pelo mesmo motivo de conflito de interesses que afasta o perito do caso presencial.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Modalidades de atuação remota',
          colunas: ['Modalidade', 'O que é', 'Limite'],
          linhas: [
            [
              'Teleconsulta',
              'Atendimento médico remoto, com vínculo assistencial',
              'Exame físico limitado; não substitui o presencial quando ele é indispensável',
            ],
            [
              'Telediagnóstico',
              'Laudo de exame ou imagem à distância',
              'Depende do material enviado e de responsável registrado',
            ],
            [
              'Telemonitoramento',
              'Acompanhamento de dados de saúde à distância',
              'Não é perícia e não gera decisão administrativa sobre benefício',
            ],
            [
              'Teleperícia',
              'Perícia à distância para quesito administrativo ou judicial',
              'Exige normativo do órgão, consentimento e exame compatível com o quesito',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Identificação:** confirme a identidade do periciado por meio seguro, antes do ato, e registre o método usado.',
          '**Consentimento:** o periciado deve concordar com o atendimento remoto, com as limitações explicadas.',
          '**Registro:** o ato é anotado com data, modalidade, participantes e os exames que foram possíveis.',
          '**Sigilo e dados:** use plataforma segura, como exige a Lei 13.709/2018 (LGPD) para dados pessoais e de saúde.',
          '**Responsabilidade:** o médico responde pelo ato praticado, com a mesma exigência ética do atendimento presencial.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Teleperícia de fratura',
        enunciado:
          'Periciado com fratura de punho, em tratamento, pede avaliação de capacidade para o trabalho por videoconferência. O quesito pede amplitude de movimento e força de preensão. A perícia pode ser feita à distância?',
        resolucao:
          'Não, para esse quesito. Amplitude de movimento e força são exames físicos que a tela não reproduz. A perícia deve ser presencial. Se o normativo do órgão admitir a remota, o perito registra expressamente o que não pôde examinar, e a decisão do órgão considera essa ressalva.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) telessaúde é o gênero, e telemedicina é a parte médica; (b) teleperícia tem efeito sobre direito de terceiro e não se confunde com teleconsulta; (c) exame físico indispensável ao quesito exige perícia presencial; (d) consentimento e registro são obrigatórios; (e) as normas do CFM sobre telemedicina foram alteradas: confira a resolução vigente e o normativo do próprio órgão antes de responder.',
      },
    ],
    fontes: [
      'Lei 14.510/2022, telessaúde (planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14510.htm)',
      'Resolução CFM 2.314/2022, telemedicina (vigência a conferir)',
      'Código de Ética Médica, Resolução CFM 2.217/2018 (cem.cfm.org.br)',
      'Lei 13.709/2018 (LGPD), tratamento de dados pessoais',
    ],
    atualizadoEm: '2026-12-02',
  },
];
