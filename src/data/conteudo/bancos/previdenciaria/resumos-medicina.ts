import type { ResumoTema } from '../../../types';

const CF =
  'Constituição Federal de 1988, arts. 194 a 203 e ADCT, art. 10 (Planalto): https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
const L8212 =
  'Lei 8.212/1991 (Plano de Custeio da Seguridade), texto compilado (Planalto): https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm';
const L8213 =
  'Lei 8.213/1991 (Planos de Benefícios da Previdência Social), texto compilado (Planalto): https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm';
const L8742 =
  'Lei 8.742/1993 (LOAS), texto compilado (Planalto): https://www.planalto.gov.br/ccivil_03/leis/l8742compilado.htm';
const L10666 = 'Lei 10.666/2003 (FAP, art. 10) (Planalto): https://www.planalto.gov.br/ccivil_03/leis/2003/l10.666.htm';
const DEC3048 =
  'Decreto 3.048/1999 (Regulamento da Previdência Social), texto compilado (Planalto): https://www.planalto.gov.br/ccivil_03/decreto/d3048.htm';
const CLT =
  'Consolidação das Leis do Trabalho (Decreto-Lei 5.452/1943), arts. 154 a 201 (Planalto): https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm';
const LBI = 'Lei 13.146/2015 (Lei Brasileira de Inclusão), art. 2º (Planalto)';
const DEC6214 = 'Decreto 6.214/2007 (regulamento do BPC) (Planalto)';
const EPI = 'Lei 10.741/2003 (Estatuto da Pessoa Idosa), art. 34 (Planalto)';
const L11430 = 'Lei 11.430/2006, que incluiu o art. 21-A na Lei 8.213/1991 (Planalto)';
const L11770 = 'Lei 11.770/2008 (Programa Empresa Cidadã) (Planalto)';
const SUM378 = 'Súmula 378 do TST, item II (jurisprudência, tst.jus.br)';
const PORT_LDRT =
  'Portaria GM/MS 1.999, de 27/11/2023 (cópia Fiocruz/RENAST): https://renastonline.ensp.fiocruz.br/sites/default/files/wiki/portaria_gmms_n_1999_de_27_de_novembro_de_2023_0.pdf';

const ATUALIZADO = '2026-12-02';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- seguridade ---------- */
  {
    temaId: 'seguridade',
    titulo: 'Seguridade social (CF, arts. 194 a 204) e custeio (Lei 8.212/91)',
    resumo:
      'A banca cobra o tripé da seguridade (saúde, previdência e assistência), os sete objetivos do art. 194, o custeio do art. 195 com a regra da precedência da fonte e as alíquotas de contribuição (Lei 8.212/91, arts. 22 e 30).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **seguridade social** é o conjunto de ações de iniciativa dos Poderes Públicos e da sociedade destinadas a assegurar os direitos relativos à **saúde**, à **previdência** e à **assistência social** (CF/88, art. 194, caput). Essas três áreas têm regras diferentes, e a banca gosta de trocá-las: a saúde é universal e não exige contribuição; a previdência é **contributiva** e de **filiação obrigatória** para o regime geral; a assistência é devida a quem dela precisa, **independentemente de contribuição** (arts. 196 a 200, 201 e 203).\n\nQuem financia a seguridade é toda a sociedade, de forma direta e indireta, com recursos dos orçamentos da União, dos Estados, do Distrito Federal e dos Municípios e com as contribuições sociais do art. 195. Ou seja, o custeio não é só de quem recebe o benefício: a conta é dividida entre o empregador, o trabalhador e a receita de concursos de prognósticos.',
      },
      {
        tipo: 'texto',
        texto:
          'Os **objetivos** da seguridade estão no parágrafo único do art. 194, e sete deles aparecem em quase toda prova: **universalidade** da cobertura e do atendimento; **uniformidade** e **equivalência** dos benefícios e serviços para as populações urbanas e rurais; **seletividade** e **distributividade** na prestação; **irredutibilidade** do valor dos benefícios; **equidade** na forma de participação no custeio; **diversidade** da base de financiamento; e **caráter democrático e descentralizado** da administração.\n\nNo custeio, o art. 195 prevê as contribuições do empregador (sobre a folha, o faturamento e o lucro), do trabalhador e demais segurados, e a receita de concursos de prognósticos. Pelo § 5º do mesmo artigo, nenhum benefício ou serviço pode ser criado, majorado ou estendido sem a correspondente fonte de custeio total.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Principais contribuições (custeio)',
          colunas: ['Contribuição', 'Base de cálculo', 'Alíquota e observação'],
          linhas: [
            ['Patronal sobre a folha (Lei 8.212/91, art. 22, I)', 'Remunerações pagas, devidas ou creditadas no mês', '20%, como regra geral'],
            ['RAT (Lei 8.212/91, art. 22, II)', 'Remunerações pagas, devidas ou creditadas no mês', '1%, 2% ou 3%, conforme o risco leve, médio ou grave da atividade; o FAP ajusta essa alíquota'],
            ['Do empregador sobre faturamento e lucro (CF, art. 195, I)', 'Receita ou faturamento; lucro', 'Financiam a COFINS e a CSLL, respectivamente'],
            ['Do trabalhador e demais segurados (CF, art. 195, II)', 'Salário de contribuição', 'Alíquotas em faixas (sistema progressivo introduzido pela EC 103/2019)'],
            ['Receita de concursos de prognósticos (CF, art. 195, III)', 'Receita dos concursos', 'Fonte específica da seguridade'],
          ],
          nota: 'O RAT e o FAP só recaem sobre a folha de salários. A patronal de 20% não muda com o FAP.',
        },
      },
      {
        tipo: 'texto',
        texto:
          'O **plano de custeio** é a Lei 8.212/91, e o **plano de benefícios** é a Lei 8.213/91. O art. 11 da Lei 8.212 define as receitas do orçamento da seguridade. O **salário de contribuição** (art. 28) é a base sobre a qual incidem as alíquotas, e o § 9º desse artigo traz as parcelas que **não** o integram, em rol **exclusivo**, por isso o que não estiver ali integra a base. O prazo de recolhimento é o **dia 20 do mês seguinte** ao da competência (art. 30, I, b).\n\nCom o **FAP** (Lei 10.666/2003, art. 10), a alíquota do RAT pode ser reduzida em até 50% ou aumentada em até 100%, ou seja, o multiplicador varia de **0,5 a 2,0**. O FAP sai do desempenho da empresa em acidentes e benefícios, e não é uma alíquota nova.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Calculando o RAT com o FAP',
        enunciado:
          'Uma empresa tem folha mensal de R$ 80.000,00, a atividade foi classificada como risco leve e o FAP é 1,25. Quanto ela recolhe de RAT no mês?',
        resolucao:
          'O RAT de risco leve é 1%. Ajustado pelo FAP: 1% × 1,25 = 1,25%. Sobre a folha: 1,25% × R$ 80.000,00 = **R$ 1.000,00**. O FAP multiplica o RAT, e não a contribuição patronal de 20%, que continua sendo 20% sobre a folha (art. 22, I).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **saúde** é universal e não depende de contribuição; **assistência** independe de contribuição; só a **previdência** é contributiva (art. 201). (b) **Universalidade** trata de cobertura e atendimento; **seletividade** é a escolha de quais contingências e serviços atender, conforme a necessidade social. (c) Pelo § 5º do art. 195, nenhum benefício pode ser criado sem fonte de custeio total. (d) A anterioridade nonagesimal (§ 6º do art. 195) exige 90 dias após a publicação da lei que instituiu ou modificou a contribuição, sem prejuízo da anterioridade anual do art. 150, III, b. (e) O FAP **não** altera a patronal de 20%: ele ajusta só o RAT. (f) Lei 8.212 é o **custeio**; Lei 8.213 é o **benefício**.',
      },
    ],
    fontes: [CF, L8212, L10666],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- lei8213 ---------- */
  {
    temaId: 'lei8213',
    titulo: 'Lei 8.213/91: qualidade de segurado, carências, benefícios e acidente do trabalho',
    resumo:
      'A banca cobra a qualidade de segurado e o período de graça (art. 15), as carências e as dispensas (arts. 25 e 26), os benefícios por incapacidade (arts. 42, 45, 59 a 62), o conceito de acidente do trabalho e a CAT (arts. 19 a 22), o auxílio-acidente (art. 86) e a estabilidade acidentária (art. 118).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Lei 8.213/91** organiza os **planos de benefícios** da Previdência Social. Três ideias sustentam quase todas as questões. A **qualidade de segurado** é o vínculo que dá direito aos benefícios. A **carência** é o número mínimo de contribuições exigido para alguns deles. O **período de graça** é o tempo em que a qualidade de segurado se mantém sem novas contribuições. Carência é contada em contribuições; período de graça não conta como carência.',
      },
      {
        tipo: 'texto',
        texto:
          'Pelo **art. 15**, a qualidade de segurado se mantém: **I** – sem limite de prazo, para quem está em gozo de benefício, exceto o auxílio-acidente; **II** – por **12 meses** após a cessação das contribuições, para quem deixou de exercer atividade remunerada abrangida pela Previdência; **§ 1º** – o prazo do inciso II sobe para **24 meses** se o segurado já tiver pago mais de **120 contribuições** mensais sem interrupção; **§ 2º** – acrescentam-se **12 meses** para o desempregado, desde que comprovada a situação pelo registro no órgão do Ministério do Trabalho.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Carências e dispensas',
          colunas: ['Benefício', 'Carência', 'Base legal'],
          linhas: [
            ['Auxílio-doença e aposentadoria por invalidez', '12 contribuições mensais', 'art. 25, I'],
            ['Aposentadoria por idade, por tempo de serviço e especial', '180 contribuições mensais', 'art. 25, II'],
            ['Salário-maternidade', '10 contribuições mensais', 'art. 25, III'],
            ['Pensão por morte, auxílio-reclusão, salário-família e auxílio-acidente', 'Dispensada', 'art. 26, I'],
            ['Auxílio-doença e aposentadoria por invalidez por acidente de qualquer natureza, doença profissional ou do trabalho e doenças da lista', 'Dispensada', 'art. 26, II'],
          ],
          nota: 'A lista de doenças isentas de carência é a do art. 26, II, c/c o art. 151.',
        },
      },
      {
        tipo: 'texto',
        texto:
          'O **auxílio-doença** (art. 59) é devido ao segurado que fica incapaz para o trabalho ou para a atividade habitual por **mais de 15 dias consecutivos**. Nos **primeiros 15 dias** de afastamento, quem paga o salário integral do empregado é a **empresa** (art. 60, § 3º). A partir do **16º dia**, o benefício passa a ser pago pelo INSS (art. 60, caput). A **aposentadoria por invalidez** (art. 42) exige incapacidade para qualquer atividade que garanta a subsistência e insuscetibilidade de reabilitação. Se o segurado precisar de assistência permanente de outra pessoa, o benefício recebe acréscimo de **25%** (art. 45).',
      },
      {
        tipo: 'texto',
        texto:
          'O **acidente do trabalho** é definido no **art. 19**: é o que ocorre pelo exercício do trabalho a serviço da empresa e provoca lesão corporal ou perturbação funcional que cause a morte ou a perda ou redução, permanente ou temporária, da capacidade para o trabalho. O **art. 20** trata de duas entidades mórbidas, a **doença profissional** (decorrente do trabalho peculiar à atividade e constante da lista) e a **doença do trabalho** (adquirida em condições especiais em que o trabalho é realizado e com ele se relaciona diretamente). Não são doença do trabalho a degenerativa, a inerente a grupo etário, a que não produz incapacidade laborativa e a endêmica, salvo comprovação de nexo (art. 20, § 1º). O **art. 21** traz outras equiparações, como a agressão e o caso fortuito ou a força maior.',
      },
      {
        tipo: 'lista',
        itens: [
          '**CAT** (art. 22): a empresa comunica o acidente à Previdência até o **primeiro dia útil seguinte** ao da ocorrência; em caso de morte, **de imediato** à autoridade competente. Se a empresa não comunicar, podem formalizar a CAT o próprio acidentado, seus dependentes, o sindicato, o médico que o assistiu ou qualquer autoridade pública.',
          '**Auxílio-acidente** (art. 86): indenização mensal de **50%** do salário de benefício, devida após a consolidação das lesões que reduzam a capacidade habitual. Vai até a véspera de qualquer aposentadoria ou até a morte do segurado.',
          '**Reabilitação e perícias** (arts. 62 e 101): o segurado em auxílio-doença insuscetível de recuperação para a atividade habitual deve submeter-se à reabilitação profissional. Quem recebe auxílio por incapacidade temporária, auxílio-acidente ou aposentadoria por incapacidade permanente deve submeter-se a exame médico periódico, sob pena de suspensão.',
          '**Salário-maternidade** (art. 71): 120 dias, com início entre 28 dias antes do parto e a data do parto. Pela Lei 11.770/2008 (Empresa Cidadã), a licença pode ser prorrogada por 60 dias nas empresas que aderirem.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Carência e incapacidade',
        enunciado:
          'Um empregado com 14 contribuições mensais, sem interrupção, sofre um acidente comum (não do trabalho) e fica incapaz por 40 dias. Quais são as regras aplicáveis?',
        resolucao:
          'A carência do auxílio-doença é de 12 contribuições (art. 25, I), e ele tem 14, então a carência está cumprida. Como o afastamento passa de 15 dias (art. 59), a empresa paga o salário integral nos primeiros 15 dias (art. 60, § 3º), e o INSS paga a partir do 16º dia (art. 60, caput), depois de a perícia confirmar a incapacidade. Se fosse acidente do trabalho, a carência seria dispensada (art. 26, II), e a CAT deveria ser feita até o primeiro dia útil seguinte.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o período de graça mantém o direito, mas não conta como carência. (b) Acidente do trabalho e doença profissional **dispensam** carência (art. 26, II). (c) Quem está recebendo auxílio-acidente não mantém a qualidade de segurado sem limite de prazo, pois o art. 15, I exclui esse benefício. (d) O auxílio-acidente é indenização de 50%, e não aposentadoria: cessa com qualquer aposentadoria. (e) A estabilidade acidentária (art. 118) é de **12 meses após a cessação** do auxílio-doença acidentário, e não 12 meses após o acidente; ela independe de receber auxílio-acidente. (f) A empresa paga 15 dias (art. 60, § 3º), e o INSS, a partir do 16º dia.',
      },
    ],
    fontes: [L8213, SUM378, L11770],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- dec3048-ntep ---------- */
  {
    temaId: 'dec3048-ntep',
    titulo: 'Decreto 3.048/99: Anexo II, nexo técnico (profissional e NTEP) e FAP',
    resumo:
      'A banca cobra o Anexo II do regulamento da Previdência (agentes e doenças relacionadas ao trabalho), o NTEP do art. 21-A da Lei 8.213 (cruzamento CID × CNAE) e o FAP, que multiplica o RAT entre 0,5 e 2,0.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **Decreto 3.048/99** é o **Regulamento da Previdência Social** (RPS). Ele não cria direito novo: detalha a Lei 8.213/91 e a Lei 8.212/91 e traz as regras operacionais de acidente, nexo e alíquotas. Nas questões, a pergunta costuma ser onde está a regra: a definição de acidente e de doença ocupacional está na lei, e o detalhamento técnico está no decreto e nos seus anexos.',
      },
      {
        tipo: 'texto',
        texto:
          'O **Anexo II** do Decreto 3.048 traz a **lista de agentes patogênicos** causadores de doenças profissionais ou do trabalho, em consonância com o art. 20 da Lei 8.213. Quando a doença e o agente constam da lista para a atividade do trabalhador, há **nexo técnico profissional**, que é o vínculo técnico entre a doença e o trabalho. Quando a doença não consta, a Lei 8.213 (art. 20, § 2º) admite o reconhecimento em **caso excepcional**, se as condições especiais em que o trabalho é realizado resultarem da doença. Essa é uma exceção, e não a regra.',
      },
      {
        tipo: 'texto',
        texto:
          'O **NTEP** (nexo técnico epidemiológico previdenciário), criado pelo **art. 21-A** da Lei 8.213 (incluído pela Lei 11.430/2006), é a associação estatística entre a **CID** da doença e a **CNAE** da empresa, isto é, a atividade econômica. Quando essa associação existe, a perícia médica do INSS considera caracterizada a **natureza acidentária** da incapacidade. A empresa pode contestar essa caracterização com prova em contrário. O NTEP, portanto, funciona por estatística, e não caso a caso.',
      },
      {
        tipo: 'texto',
        texto:
          'O **FAP** (Fator Acidentário de Prevenção), previsto na Lei 10.666/2003 (art. 10) e regulamentado pelo Decreto 3.048, é um **multiplicador** aplicado sobre o **RAT** (1%, 2% ou 3%). Ele varia de **0,5 a 2,0**: pode reduzir a alíquota em até 50% ou aumentá-la em até 100%, conforme o desempenho da empresa em acidentes e benefícios previdenciários. Acima de 1 o FAP agrava a contribuição; abaixo de 1, ela cai.',
      },
      {
        tipo: 'texto',
        texto:
          'Por que o nexo importa: se a incapacidade é reconhecida como acidentária, a empresa deve emitir a CAT (art. 22 da Lei 8.213), o segurado tem estabilidade de **12 meses** após o auxílio-doença acidentário (art. 118), a carência é dispensada (art. 26, II) e, havendo sequela, cabe o auxílio-acidente (art. 86). É por isso que o nexo é a porta de entrada de todos os direitos acidentários.',
      },
      {
        tipo: 'texto',
        texto:
          'Além do nexo, a **alíquota do RAT** depende do enquadramento de risco da atividade preponderante. O Ministério pode alterar esse enquadramento, com base nas estatísticas de acidentes apuradas em inspeção (Lei 8.212/91, art. 22, § 3º). Em prova, a classificação de risco é o ponto de partida (1%, 2% ou 3%), e o FAP é a correção individual da empresa que vem depois. Não confunda as duas camadas: o enquadramento define a alíquota-base, e o FAP a multiplica.',
      },
      {
        tipo: 'formula',
        formula: 'Alíquota final do RAT = RAT (1%, 2% ou 3%) × FAP (de 0,5 a 2,0)',
        legenda: 'Contribuição do RAT = alíquota final × folha de salários. A patronal de 20% (Lei 8.212/91, art. 22, I) não entra nesse cálculo.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Mecanismos de nexo e de custeio',
          colunas: ['Instrumento', 'O que faz', 'Base legal'],
          linhas: [
            ['Anexo II (nexo técnico profissional)', 'Relaciona agentes patogênicos e doenças à atividade', 'Lei 8.213, art. 20; Decreto 3.048, Anexo II'],
            ['NTEP', 'Cruza a CID da incapacidade com a CNAE da empresa; a perícia considera a natureza acidentária', 'Lei 8.213, art. 21-A'],
            ['CAT', 'Comunicação do acidente pela empresa, com prazo de 1º dia útil', 'Lei 8.213, art. 22'],
            ['FAP', 'Multiplicador de 0,5 a 2,0 aplicado ao RAT', 'Lei 10.666/2003, art. 10; Decreto 3.048'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'FAP sobre o RAT',
        enunciado:
          'Uma empresa tem folha mensal de R$ 80.000,00, RAT de 2% (risco médio) e FAP de 1,25. Qual é o valor do RAT no mês, e por que ele aumentou?',
        resolucao:
          'Alíquota final = 2% × 1,25 = 2,5%. RAT = 2,5% × R$ 80.000,00 = **R$ 2.000,00**. Sem o FAP, o RAT seria R$ 1.600,00. O FAP acima de 1 aumentou a contribuição em 25% porque a empresa teve desempenho pior que a média do setor em acidentes e benefícios.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) doença **degenerativa**, **inerente a grupo etário**, a que **não produz incapacidade** e a **endêmica** (sem comprovação de nexo) **não** são doença do trabalho (Lei 8.213, art. 20, § 1º). (b) O NTEP se baseia na **CID × CNAE** (estatística), e não no agente. (c) O FAP ajusta só o **RAT**, nunca a patronal de 20%. (d) O FAP vai de 0,5 a 2,0: redução máxima de 50% e aumento máximo de 100%. (e) O caso excepcional (art. 20, § 2º) é a porta para doença **fora** do Anexo II, e não uma regra geral. (f) Não confunda: o Anexo II é a lista de agentes do regulamento; o NTEP é o cruzamento estatístico da lei.',
      },
    ],
    fontes: [DEC3048, L8213, L11430, L10666],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- loas ---------- */
  {
    temaId: 'loas',
    titulo: 'LOAS (Lei 8.742/93): BPC, deficiência e avaliação biopsicossocial',
    resumo:
      'A banca cobra os requisitos do BPC (LOAS, art. 20): 65 anos ou mais, ou deficiência de impedimento de longo prazo (2 anos), renda familiar per capita de até 1/4 do salário mínimo, avaliação biopsicossocial e não cumulação com outro benefício.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **assistência social** é, pela Constituição (art. 203), devida **independentemente de contribuição**. A LOAS (Lei 8.742/93, art. 1º) a define como política de seguridade social **não contributiva**, que provê os mínimos sociais. Seu benefício mais cobrado é o **BPC** (benefício de prestação continuada), que garante **um salário mínimo mensal** à pessoa com deficiência e ao idoso que comprovem não possuir meios de prover a própria manutenção nem de tê-la provida pela família (CF, art. 203, V; LOAS, art. 20, caput).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Requisitos do BPC',
          colunas: ['Requisito', 'Regra', 'Base legal'],
          linhas: [
            ['Idade (idoso)', '65 anos ou mais', 'LOAS, art. 20, caput; Estatuto da Pessoa Idosa, art. 34'],
            ['Deficiência', 'Impedimento de longo prazo (físico, mental, intelectual ou sensorial) que produza efeitos por pelo menos 2 anos', 'LOAS, art. 20, §§ 2º e 10; LBI, art. 2º'],
            ['Renda', 'Renda familiar mensal per capita de até 1/4 do salário mínimo', 'LOAS, art. 20, § 3º (o regulamento pode ampliar até 1/2, § 11-A)'],
            ['Avaliação', 'Avaliação médica e social por médicos peritos e assistentes sociais, no modelo biopsicossocial', 'LOAS, art. 20, § 6º'],
            ['Acumulação', 'Não pode ser acumulado com outro benefício da seguridade ou de outro regime, salvo assistência médica e pensão especial indenizatória', 'LOAS, art. 20, § 4º'],
          ],
          nota: 'Confira no texto vigente a faixa de renda ampliada pelo regulamento (§ 11-A).',
        },
      },
      {
        tipo: 'texto',
        texto:
          'O conceito de **pessoa com deficiência** vem da **LBI (Lei 13.146/2015, art. 2º)**: é aquela que tem impedimento de longo prazo de natureza física, mental, intelectual ou sensorial, o qual, em interação com uma ou mais barreiras, pode obstruir sua participação plena e efetiva na sociedade em igualdade de condições com as demais pessoas. A deficiência, portanto, é avaliada pela **interação** entre a condição de saúde e o ambiente, e não só pelo diagnóstico. O **Decreto 6.214/2007** regulamenta o BPC no plano infralegal.',
      },
      {
        tipo: 'texto',
        texto:
          'O **idoso** é quem tem 65 anos ou mais. A idade de 60 anos é o marco de início do Estatuto da Pessoa Idosa para outros direitos, mas não basta para o BPC. A **renda** é medida per capita, ou seja, a renda familiar dividida pelo número de pessoas da família, e o limite legal é **1/4 do salário mínimo** (art. 20, § 3º). O Supremo Tribunal Federal (RE 567.985 e RE 580.963, julgados em 2013) entendeu que esse critério não é o único meio de comprovar a miserabilidade, de modo que a análise pode considerar outras provas. Confira o alcance do julgado antes de afirmar em prova.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Impedimento de longo prazo** (art. 20, § 10): é o que produz efeitos por no mínimo **2 anos**. Uma incapacidade temporária de semanas não basta.',
          '**Revisão** (LOAS, art. 21): o BPC deve ser revisto a cada 2 anos para verificar se as condições continuam presentes (confira a redação vigente).',
          '**Não acumulação** (art. 20, § 4º): o BPC não se soma a outro benefício da seguridade ou de outro regime. A exceção é a assistência médica e a pensão especial de natureza indenizatória.',
          '**Regulamento** (Decreto 6.214/2007): detalha a concessão, a renda e a avaliação da deficiência.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Idade, renda e acumulação',
        enunciado:
          'Uma idosa de 67 anos, sem renda própria, mora com a filha. A renda familiar per capita é de 1/5 do salário mínimo. Ela tem direito ao BPC? E se ela já recebe pensão por morte de um salário mínimo?',
        resolucao:
          'Sim, quanto aos requisitos de idade (67 ≥ 65) e de renda (1/5 é menos que 1/4). Mas, se ela já recebe pensão por morte, o BPC não pode ser acumulado com outro benefício da seguridade (art. 20, § 4º). Ela tem de optar por um dos dois. Ou seja, a presença da pensão afasta o BPC, mesmo com os requisitos de idade e renda atendidos.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o BPC do idoso exige **65 anos**; 60 anos não basta. (b) Impedimento de longo prazo é o que dura **pelo menos 2 anos** (art. 20, § 10). (c) O critério de renda é **1/4** do salário mínimo; o regulamento pode ampliá-lo, e o STF afastou o critério como único meio de prova. (d) O BPC não é aposentadoria: não depende de contribuição, logo não tem carência. (e) O BPC não se acumula com outro benefício (§ 4º). (f) A deficiência é avaliada no modelo biopsicossocial, e não só pelo diagnóstico médico.',
      },
    ],
    fontes: [L8742, LBI, EPI, DEC6214, CF],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- clt-sst ---------- */
  {
    temaId: 'clt-sst',
    titulo: 'CLT, arts. 154 a 201: segurança do trabalho, SESMT, CIPA, insalubridade e periculosidade',
    resumo:
      'A banca cobra as obrigações de empresa e empregado (arts. 157 e 158), o SESMT e a CIPA (arts. 162 e 163), os exames médicos (art. 168), os adicionais de insalubridade (40%, 20% e 10%) e de periculosidade (30%) e a estabilidade acidentária (art. 118 da Lei 8.213 e Súmula 378 do TST).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O Capítulo V do Título II da **CLT** (arts. 154 a 201) trata da **segurança e medicina do trabalho**. A regra técnica vem das **Normas Regulamentadoras (NRs)** editadas pelo Ministério do Trabalho (art. 200). A CLT fixa as obrigações gerais. À **empresa** cabe cumprir e fazer cumprir as normas, instruir os empregados, por ordens de serviço, sobre as precauções a tomar, adotar as medidas determinadas pelo órgão regional competente e facilitar a fiscalização (art. 157). Ao **empregado** cabe observar as normas e colaborar com a empresa na aplicação delas (art. 158, I e II). A recusa injustificada ao uso do EPI fornecido pela empresa é **ato faltoso** (art. 158, parágrafo único, b).',
      },
      {
        tipo: 'lista',
        itens: [
          '**SESMT** (art. 162; NR-4): serviço especializado em engenharia de segurança e em medicina do trabalho, obrigatório conforme o grau de risco e o número de empregados.',
          '**CIPA** (art. 163; NR-5): comissão interna de prevenção de acidentes, com representantes da empresa e dos empregados. Seus membros têm **estabilidade** desde o registro da candidatura até um ano após o fim do mandato (ADCT, art. 10, II, a).',
          '**Exames médicos** (art. 168; NR-7): admissional, periódico, de retorno ao trabalho, de mudança de função e demissional, conforme o PCMSO.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Adicionais de insalubridade e periculosidade',
          colunas: ['Adicional', 'Base de cálculo', 'Percentual', 'Base legal'],
          linhas: [
            ['Insalubridade, grau máximo', 'Salário mínimo', '40%', 'CLT, art. 192'],
            ['Insalubridade, grau médio', 'Salário mínimo', '20%', 'CLT, art. 192'],
            ['Insalubridade, grau mínimo', 'Salário mínimo', '10%', 'CLT, art. 192'],
            ['Periculosidade', 'Salário sem gratificações, prêmios ou participação nos lucros', '30%', 'CLT, art. 193, § 1º'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          '**Insalubridade** é o trabalho acima dos **limites de tolerância** fixados pelo Ministério do Trabalho (art. 189; NR-15). **Periculosidade** é o trabalho em atividades perigosas, como as que envolvem inflamáveis, explosivos, eletricidade, radiações ionizantes e roubos ou violência física (art. 193; NR-16). A eliminação ou a neutralização é o primeiro caminho (art. 191): medidas que mantenham o ambiente dentro dos limites, ou o EPI que reduza a intensidade do agente a esses limites. Quando a exposição é eliminada, o adicional cessa.',
      },
      {
        tipo: 'texto',
        texto:
          'A **caracterização** da insalubridade e da periculosidade é feita por **perito médico ou engenheiro do trabalho** registrado no Ministério do Trabalho (art. 195). Pela CLT, a base do adicional de insalubridade é o salário mínimo, e a da periculosidade é o salário do empregado, sem as gratificações da tabela. Os dois adicionais não se acumulam, e o § 2º do art. 193 prevê a opção pelo adicional de insalubridade que seja devido.',
      },
      {
        tipo: 'texto',
        texto:
          'A **estabilidade acidentária** (Lei 8.213/91, art. 118) garante ao segurado a manutenção do contrato por **12 meses** após a cessação do auxílio-doença acidentário, independentemente de receber auxílio-acidente. A Súmula 378, II, do TST exige, para a estabilidade, afastamento superior a 15 dias e a consequente percepção do auxílio-doença acidentário.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Insalubridade e periculosidade juntas',
        enunciado:
          'Um empregado com salário de R$ 3.000,00 trabalha exposto a agente insalubre de grau médio e também a inflamáveis. Para o exemplo, considere o salário mínimo de R$ 1.000,00. Quanto ele pode receber de adicional?',
        resolucao:
          'Insalubridade de grau médio: 20% × R$ 1.000,00 = R$ 200,00. Periculosidade: 30% × R$ 3.000,00 = R$ 900,00. Os dois adicionais não se acumulam: a regra do art. 193, § 2º, dá a opção pelo adicional de insalubridade devido, e a leitura usual é a de escolher o mais vantajoso. Nos números do exemplo, o mais vantajoso é a periculosidade, de R$ 900,00. Confira a redação do § 2º antes de cobrar a regra em prova.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) empresa tem obrigações (art. 157) e empregado tem deveres (art. 158); a recusa ao EPI é ato faltoso. (b) Insalubridade: 40%, 20% e 10% **sobre o salário mínimo**; periculosidade: 30% **sobre o salário**, sem gratificações. (c) Quem caracteriza é perito médico ou engenheiro do trabalho (art. 195). (d) Eliminar o risco faz o adicional cessar (art. 191). (e) A estabilidade acidentária é de **12 meses após a cessação** do auxílio-doença acidentário, e não 12 meses após o acidente. (f) O cipeiro tem estabilidade do registro até um ano após o fim do mandato (ADCT, art. 10, II, a).',
      },
    ],
    fontes: [CLT, L8213, SUM378, CF],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- ldrt ---------- */
  {
    temaId: 'ldrt',
    titulo: 'LDRT: Lista de Doenças Relacionadas ao Trabalho (Portaria GM/MS 1.999/2023)',
    resumo:
      'A banca cobra o que é a LDRT, quem a edita e para que serve (vigilância e notificação em saúde do trabalhador), a estrutura em duas listas (agentes → doenças e doenças → agentes) e a diferença para o nexo previdenciário, que segue a Lei 8.213 e o Decreto 3.048.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Lista de Doenças Relacionadas ao Trabalho (LDRT)** é um instrumento do **Ministério da Saúde** que relaciona agentes, fatores de risco e doenças ligados ao trabalho. Ela serve à **vigilância em saúde do trabalhador**, à **notificação** e à orientação das ações do SUS, no âmbito da Rede Nacional de Atenção Integral à Saúde do Trabalhador (**RENAST**).',
      },
      {
        tipo: 'texto',
        texto:
          'A **Portaria GM/MS 1.999, de 27 de novembro de 2023**, atualizou a LDRT. Segundo a imprensa e os resumos especializados, foi a primeira revisão em cerca de 24 anos, e a portaria altera o **Anexo LXXX** da Portaria de Consolidação GM/MS 5/2017. A atualização acrescentou dezenas de condições, entre elas doenças mentais, como burnout, ansiedade e depressão, e a covid-19. Os números variam conforme a fonte, por isso o que se cobra é o conteúdo da portaria, e não um total de doenças.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Lista A**: relaciona **agentes ou fatores de risco** às doenças que eles podem desencadear. Parte do agente para a doença.',
          '**Lista B**: relaciona **doenças** aos seus agentes ou fatores de risco. Parte da doença para o agente.',
          '**Uso**: a lista orienta a investigação e a notificação da relação trabalho-doença. Ela não é a lista de nexo previdenciário.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Qual instrumento serve para quê',
          colunas: ['Instrumento', 'Órgão', 'Finalidade', 'Base'],
          linhas: [
            ['LDRT', 'Ministério da Saúde', 'Vigilância, notificação e orientação da saúde do trabalhador', 'Portaria GM/MS 1.999/2023'],
            ['Anexo II do Decreto 3.048', 'Previdência Social (INSS)', 'Nexo técnico profissional para benefícios acidentários', 'Decreto 3.048/99; Lei 8.213, art. 20'],
            ['NTEP', 'INSS', 'Nexo epidemiológico (CID × CNAE) que caracteriza a natureza acidentária', 'Lei 8.213, art. 21-A'],
            ['CAT', 'Empresa, com comunicação ao INSS', 'Registro do acidente ou da doença relacionada ao trabalho', 'Lei 8.213, art. 22'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **pegadinha central**: a LDRT **não** substitui o nexo previdenciário. Para o INSS, o reconhecimento de acidente ou doença ocupacional segue a Lei 8.213 (arts. 19 a 21-A) e o Decreto 3.048 (Anexo II), e a perícia decide com base no caso e, quando aplicável, no NTEP. Constar na LDRT não garante benefício acidentário. Da mesma forma, não estar na lista não impede o reconhecimento em caso excepcional (art. 20, § 2º, da Lei 8.213).',
      },
      {
        tipo: 'texto',
        texto:
          'Para a prova, memorize o essencial: quem edita a lista (Ministério da Saúde, por portaria), o número e a data da portaria vigente (GM/MS 1.999, de 27/11/2023), a estrutura em duas listas com a direção de cada uma e a diferença entre a LDRT (saúde, vigilância) e o nexo da Previdência (Lei 8.213 e Decreto 3.048). Não decore o número total de doenças: ele muda com as atualizações e varia conforme a fonte consultada.',
      },
      {
        tipo: 'texto',
        texto:
          'Na prática, a LDRT orienta a **investigação** do agente e da atividade e a **notificação** pelo serviço de saúde, com apoio da rede de vigilância em saúde do trabalhador, como os CEREST. Esse é o papel técnico da lista. Ela não se confunde com a decisão de benefício, que é do INSS, com base na Lei 8.213 e no Decreto 3.048.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Doença na LDRT e no INSS',
        enunciado:
          'Um trabalhador tem uma doença constante da LDRT como relacionada ao agente a que está exposto, mas o INSS não reconheceu natureza acidentária. Isso é possível?',
        resolucao:
          'Sim. A LDRT é instrumento da saúde (vigilância e notificação). O reconhecimento previdenciário depende da Lei 8.213 e do Decreto 3.048, com a perícia do INSS e, quando for o caso, o NTEP. Constar na lista é um indício relevante, mas não substitui a análise do nexo. O trabalhador pode recorrer administrativamente, com prova do nexo.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a LDRT é do **Ministério da Saúde** (portaria); o Anexo II é do regulamento previdenciário (Decreto 3.048). (b) Lista A parte do **agente**; Lista B parte da **doença**. (c) A Portaria GM/MS 1.999 é de **27/11/2023**: trocar o ano é erro comum. (d) A LDRT não gera benefício; quem decide o nexo previdenciário é a perícia do INSS, com base na Lei 8.213. (e) Antes de afirmar números ou datas de vigência em prova, confira o texto da portaria no Diário Oficial.',
      },
    ],
    fontes: [PORT_LDRT, L8213, DEC3048],
    atualizadoEm: ATUALIZADO,
  },
];
