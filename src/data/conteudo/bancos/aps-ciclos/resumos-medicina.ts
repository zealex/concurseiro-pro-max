import type { ResumoTema } from '../../../types';

const ATUALIZADO = '2026-12-02';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- cm-saude-mental ---------- */
  {
    temaId: 'cm-saude-mental',
    titulo: 'Saúde mental na APS: depressão, ansiedade, bipolar, psicoses e substâncias',
    resumo:
      'A banca cobra os prazos de duração de cada transtorno pelo DSM-5, a conduta inicial na APS, a avaliação de risco de suicídio, a diferença entre mania e hipomania e as regras da internação psiquiátrica da Lei 10.216/2001, com 72 horas e Ministério Público Estadual à frente.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Reforma Psiquiátrica** brasileira, consolidada pela **Lei 10.216/2001**, redirecionou o cuidado em saúde mental para serviços comunitários e tornou a **internação** um último recurso. A rede é a **RAPS** (Portaria GM/MS 3.088/2011), com a APS como porta de entrada, o matriciamento e os **CAPS**, que se dividem por público e porte, como CAPS I, II e III, CAPS infantojuvenil e CAPS álcool e drogas.\n\nA maior parte dos transtornos comuns é manejada na própria APS, com escuta qualificada, psicoterapia breve quando disponível, medicamento quando indicado e encaminhamento ao CAPS nos casos graves, refratários ou com risco. Para o diagnóstico, a referência é o **DSM-5**, que exige **duração** e **número mínimo de sintomas**. Por isso a banca troca os prazos: episódio depressivo, pelo menos **2 semanas**; transtorno de ansiedade generalizada, pelo menos **6 meses**; hipomania, pelo menos **4 dias**; mania, pelo menos **1 semana** (ou qualquer duração, se houver necessidade de internação); esquizofrenia, **6 meses**, com pelo menos **1 mês** de sintomas ativos.\n\nEm qualquer transtorno, a avaliação de **risco de suicídio** é obrigatória. Pergunte diretamente sobre ideação, plano, meio disponível, intenção e tentativas prévias. Perguntar não induz o ato. Ideação com plano e intenção, ou tentativa recente, exige encaminhamento urgente, em geral ao CAPS ou à urgência.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Transtornos mais cobrados: critério de duração, conduta inicial e pegadinha',
          colunas: ['Transtorno', 'Critério de duração ou marco (DSM-5)', 'Conduta inicial na APS', 'Pegadinha'],
          linhas: [
            [
              'Depressão (episódio depressivo)',
              'Humor deprimido ou anedonia, com 5 ou mais sintomas, por pelo menos 2 semanas',
              'Psicoterapia (ex.: TCC) e/ou ISRS, como sertralina ou escitalopram; reavaliar após algumas semanas de dose plena',
              'Antes de prescrever antidepressivo, pergunte sobre episódios de energia aumentada, para não confundir com bipolaridade',
            ],
            [
              'Transtorno de ansiedade generalizada',
              'Preocupação excessiva e difícil de controlar, por pelo menos 6 meses',
              'ISRS ou IRSN, associado a TCC',
              'Ansiedade transitória, com fator desencadeante claro, não é TAG',
            ],
            [
              'Transtorno bipolar',
              'Mania: humor elevado ou irritável e energia aumentada por pelo menos 1 semana. Hipomania: pelo menos 4 dias, sem psicose nem internação',
              'Encaminhamento ao especialista; estabilizadores do humor (lítio, valproato, lamotrigina) ou antipsicóticos',
              'Antidepressivo em monoterapia pode precipitar mania ou ciclagem rápida',
            ],
            [
              'Esquizofrenia',
              'Sintomas psicóticos por pelo menos 6 meses, com pelo menos 1 mês de sintomas ativos',
              'Encaminhamento ao CAPS; antipsicótico conforme o protocolo',
              'Clozapina é reservada a casos refratários e exige monitoração de neutrófilos',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Depressão leve a moderada:** psicoterapia e/ou ISRS. A resposta costuma ser avaliada após 4 a 6 semanas de dose plena. Sem melhora, reavalie adesão, dose e diagnóstico antes de trocar o medicamento.',
          '**Álcool:** o **AUDIT**, questionário da OMS com 10 itens, rastreia o uso de risco. Para uso de risco, faça **intervenção breve**. Para dependência, encaminhe ao CAPS AD.',
          '**Tabagismo:** intervenção breve (perguntar, aconselhar, orientar) e tratamento farmacológico conforme o Programa Nacional de Controle do Tabagismo.',
          '**Lítio:** janela terapêutica estreita. Exige controle da função renal, da tireoide e do nível sérico.',
          '**Clozapina:** indicada na esquizofrenia refratária, com monitoração hematológica conforme o protocolo do serviço.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'A **Lei 10.216/2001** define três modalidades de internação psiquiátrica (art. 6º, parágrafo único): a **voluntária**, com consentimento do usuário; a **involuntária**, feita **sem o consentimento** do usuário e **a pedido de terceiro**; e a **compulsória**, determinada pela **Justiça**. Toda internação exige **laudo médico circunstanciado** (art. 6º, caput), e a voluntária ou involuntária só é autorizada por médico devidamente registrado (art. 8º, caput).\n\nA internação involuntária deve ser comunicada, em até **72 horas**, pelo responsável técnico do estabelecimento ao **Ministério Público Estadual** (art. 8º, § 1º). A saída da involuntária se dá por solicitação escrita do familiar ou responsável legal, ou quando o especialista responsável determina (art. 8º, § 2º). A lei também veda a internação em instituições com características asilares (art. 4º, § 3º).',
      },
      {
        tipo: 'exemplo',
        titulo: 'Depressão ou bipolaridade?',
        enunciado:
          'Mulher de 34 anos, com humor deprimido, anedonia e insônia há 3 semanas, sem ideação suicida. Ao perguntar sobre antecedentes, relata um período de 5 dias de energia muito alta, sem dormir, com gastos excessivos, sem internação e sem sintomas psicóticos, há 2 anos. Qual a hipótese e a conduta?',
        resolucao:
          'O quadro atual atende ao critério de **episódio depressivo** (mais de 2 semanas, com anedonia e insônia). O episódio prévio de **5 dias** de energia aumentada, sem internação e sem psicose, preenche o critério de **hipomania** (mínimo de 4 dias). A hipótese é **transtorno bipolar tipo II**, e não depressão unipolar. A conduta é encaminhar ao especialista e evitar **antidepressivo em monoterapia**, que pode precipitar nova hipomania ou ciclagem. A avaliação de risco de suicídio é feita em todas as consultas.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Internação involuntária',
        enunciado:
          'Um paciente com surto psicótico é internado em hospital psiquiátrico a pedido da família, sem o seu consentimento. Quem deve ser comunicado e em quanto tempo?',
        resolucao:
          'A internação é **involuntária**, pois ocorre sem o consentimento do usuário e a pedido de terceiro (art. 6º, parágrafo único, II). O responsável técnico do estabelecimento deve comunicar o caso ao **Ministério Público Estadual** em até **72 horas** (art. 8º, § 1º). Não se trata de internação compulsória, que é determinada pela Justiça. A alta depende de solicitação escrita do familiar ou responsável legal, ou de determinação do especialista responsável (art. 8º, § 2º).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) involuntária é **a pedido de terceiro**, sem consentimento; compulsória é a **determinada pela Justiça**. (b) A comunicação da involuntária vai ao **Ministério Público Estadual**, em **72 horas**, e não ao juiz. (c) **Hipomania** dura pelo menos 4 dias e não exige internação; **mania** dura pelo menos 1 semana, ou exige internação. (d) Esquizofrenia exige **6 meses** de evolução, com 1 mês de sintomas ativos. (e) Em bipolar, o antidepressivo isolado é evitado. (f) Toda consulta de saúde mental inclui a pergunta sobre suicídio.',
      },
    ],
    fontes: [
      'Lei 10.216/2001, arts. 4º, 6º e 8º (Planalto)',
      'Portaria GM/MS 3.088/2011, institui a Rede de Atenção Psicossocial (RAPS)',
      'APA, DSM-5-TR: critérios diagnósticos dos transtornos depressivos, bipolares, ansiedade e psicóticos',
      'OMS, AUDIT: teste para identificação do uso de risco de álcool',
      'Ministério da Saúde, Cadernos de Atenção Básica sobre saúde mental (versão vigente)',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cm-saude-mulher ---------- */
  {
    temaId: 'cm-saude-mulher',
    titulo: 'Saúde da mulher na APS: rastreamento de câncer de colo do útero e de mama',
    resumo:
      'A banca cobra quem rastrear, em qual faixa etária e com qual intervalo, a diferença entre rastreamento e investigação de sintomas e a classificação BI-RADS. Faixas e intervalos mudam com as diretrizes, então confira a versão vigente antes de responder.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **câncer do colo do útero** tem como causa necessária a infecção persistente pelo **HPV oncogênico**, sobretudo os tipos 16 e 18. Ele evolui de lesões precursoras, as **neoplasias intraepiteliais cervicais**, detectáveis e tratáveis antes de virar câncer. Por isso o rastreamento é um dos programas de maior impacto da APS. A vacinação contra o HPV reduz a infecção, mas não substitui o rastreamento das mulheres já expostas.\n\nHá duas ferramentas. A **citopatologia** (papanicolau) é o método historicamente usado no SUS, com laudo pela classificação de Bethesda, como ASC-US, lesão de baixo grau (LSIL) e lesão de alto grau (HSIL). O **teste molecular de DNA-HPV** é mais sensível para detectar o vírus de alto risco. A **3ª edição das Diretrizes do INCA (2025)** o incorpora ao rastreamento, e a implantação no SUS começou em 2025, em parte dos estados. A faixa etária e o intervalo do teste molecular são definidos pela diretriz vigente.\n\nPelo esquema citológico tradicional, o rastreamento é indicado de **25 a 64 anos**: após **dois exames anuais negativos consecutivos**, o intervalo passa a ser de **3 anos**. Mulheres abaixo de 25 anos não entram no rastreamento de rotina, mesmo com vida sexual ativa.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Faixas e intervalos (confira a versão vigente de cada diretriz)',
          colunas: ['Rastreamento', 'Faixa etária', 'Método', 'Intervalo ou conduta'],
          linhas: [
            [
              'Colo do útero (esquema citológico tradicional)',
              '25 a 64 anos',
              'Citopatologia',
              'Dois exames anuais negativos; depois, a cada 3 anos',
            ],
            [
              'Colo do útero (teste de DNA-HPV)',
              'Conforme a diretriz de 2025 do INCA',
              'DNA-HPV oncogênico',
              'Intervalo definido pela diretriz vigente',
            ],
            [
              'Mama',
              '50 a 69 anos',
              'Mamografia',
              'A cada 2 anos (posição histórica do INCA)',
            ],
            [
              'Mama',
              '40 a 49 anos',
              'Mamografia por decisão compartilhada',
              'Dúvida de conduta vigente: conferir o programa atual',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'O **câncer de mama** é o mais frequente em mulheres no Brasil. O rastreamento é feito com **mamografia** em mulheres assintomáticas. O exame clínico das mamas e o autoexame não substituem a mamografia nessa função. O autoexame não é método de rastreamento, mas a mulher deve conhecer as mamas e procurar atendimento diante de qualquer alteração.\n\nQuando há **sintoma**, como nódulo, retração, secreção sanguinolenta ou alteração cutânea, não se fala em rastreamento, e sim em **investigação diagnóstica**, com mamografia e ultrassonografia conforme o caso. O laudo segue o **BI-RADS**, de 0 a 6. A categoria 3 (provavelmente benigna) leva a controle em curto prazo; as categorias 4 e 5 exigem biópsia.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Rastreamento é para assintomáticos.** Mulher com sangramento pós-coito ou corrimento fétido recebe investigação diagnóstica, não rastreamento.',
          '**Citologia alterada:** ASC-US, LSIL e HSIL seguem fluxos próprios, que podem incluir repetição ou colposcopia, conforme o protocolo vigente. A HSIL exige colposcopia.',
          '**Mama abaixo de 40 anos e sem sintomas:** não há mamografia de rotina. O exame clínico das mamas é feito na consulta.',
          '**Registro:** resultado de citologia e de mamografia, com data e conduta, no prontuário, para acompanhar a paciente no programa.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Mamografia na consulta de rotina',
        enunciado:
          'Mulher de 52 anos, assintomática, com última mamografia há 3 anos, de resultado normal. Qual a conduta?',
        resolucao:
          'A paciente está na faixa de **50 a 69 anos**, com indicação de **mamografia bienal**. O último exame foi há 3 anos, e o intervalo de 2 anos já está vencido: a mamografia deve ser solicitada. A consulta inclui também o exame clínico das mamas e a orientação sobre sintomas. O autoexame não substitui o rastreamento.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Colo do útero: quando começar',
        enunciado:
          'Mulher de 23 anos, sexualmente ativa, sem sintomas, quer fazer o exame preventivo. Pelo esquema citológico tradicional, qual a indicação?',
        resolucao:
          'Pelo esquema citológico tradicional, o rastreamento começa aos **25 anos**. A mulher de 23 anos não entra no rastreamento de rotina. A orientação é esclarecer a indicação, reforçar a vacinação contra o HPV conforme o calendário vigente e agendar o rastreamento para a faixa dos 25 anos. Se houver sintomas, o caso passa a ser investigação diagnóstica, e a indicação muda.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o colo do útero começa aos **25** anos, e não aos 21, como em algumas diretrizes norte-americanas. (b) Pelo esquema tradicional, o rastreamento termina aos **64** anos. (c) Mama: **50 a 69 anos**, a cada **2 anos**. (d) Quem tem **sintoma** não é rastreado; é investigado. (e) **BI-RADS 3** leva a controle curto; **BI-RADS 4 e 5** exigem biópsia. (f) Exame clínico e autoexame não substituem a mamografia no rastreamento.',
      },
    ],
    fontes: [
      'INCA, Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 3ª ed. (2025), vol. 1',
      'INCA, notas técnicas e posicionamento sobre a detecção precoce do câncer de mama (versão vigente)',
      'ACR, BI-RADS Atlas: classificação dos laudos de mamografia',
      'Ministério da Saúde, Cadernos de Atenção Básica sobre controle dos cânceres do colo do útero e da mama (versão vigente)',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cm-saude-crianca ---------- */
  {
    temaId: 'cm-saude-crianca',
    titulo: 'Puericultura: aleitamento, crescimento, desenvolvimento e imunização',
    resumo:
      'A banca cobra o aleitamento exclusivo, a leitura das curvas de crescimento pelo escore z, a vigilância do desenvolvimento, as triagens neonatais e o calendário do PNI nas primeiras idades, com a versão vigente do calendário como referência.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **puericultura** é o acompanhamento longitudinal da criança sadia, para promover o crescimento e o desenvolvimento e prevenir doenças. Na APS, a **Caderneta de Saúde da Criança** é o instrumento principal, e as orientações técnicas estão no **Caderno de Atenção Básica nº 33** (Saúde da criança: crescimento e desenvolvimento, Ministério da Saúde, 2012). A consulta combina medidas antropométricas, avaliação do desenvolvimento, orientação às famílias e atualização vacinal.\n\nO **aleitamento materno exclusivo** é recomendado até os **6 meses**. Depois, o aleitamento continua, complementado com alimentação adequada, até **2 anos ou mais**. A criança em aleitamento exclusivo não deve receber água, chá ou outros líquidos, porque isso reduz a ingestão de leite e favorece o desmame precoce. Os alimentos complementares começam após os 6 meses, sem açúcar e sem sal adicionados.\n\nComo o crescimento é o principal indicador de saúde infantil, as curvas da **OMS** (0 a 5 anos) são a referência. Os indicadores são peso para idade, estatura para idade, IMC para idade e peso para estatura. A leitura é feita por **escore z** ou percentil. Escore z abaixo de −2 indica risco ou desnutrição moderada, e abaixo de −3, desnutrição grave. Um ponto isolado importa menos do que a **trajetória** da curva ao longo das consultas.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Triagens e vigilância no primeiro ano de vida',
          colunas: ['Triagem ou vigilância', 'Momento', 'O que detecta', 'Pegadinha'],
          linhas: [
            [
              'Teste do pezinho',
              'Entre 48 horas e o 5º dia de vida',
              'Fenilcetonúria, hipotireoidismo congênito e hemoglobinopatias, como a doença falciforme; a lista está sendo ampliada',
              'Coleta antes de 48 horas pode resultar em exame inconclusivo',
            ],
            [
              'Triagem auditiva (teste da orelhinha)',
              'Na maternidade',
              'Perda auditiva neonatal',
              'Falha nas duas tentativas do teste exige avaliação audiológica',
            ],
            [
              'Teste do olhinho (reflexo vermelho)',
              'Na maternidade e nas consultas',
              'Catarata, tumor de retina e outras alterações oculares',
              'Reflexo vermelho ausente ou assimétrico exige encaminhamento oftalmológico',
            ],
            [
              'Desenvolvimento (vigilância)',
              'Em todas as consultas de puericultura',
              'Atrasos motores, de linguagem, cognitivos e sociais',
              'Esperar a criança “recuperar sozinha” não é conduta',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'O **desenvolvimento** é avaliado por marcos, como sustentar a cabeça, sentar, engatinhar, andar, falar as primeiras palavras e formar frases. A vigilância usa a observação e instrumentos padronizados, como a escala de Denver II. Os marcos são uma faixa de idade, e não um ponto exato. A banca cobra a diferença entre **variação normal**, dentro da faixa, e **atraso**, quando o marco não é atingido para a idade. Atraso exige investigação.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Ao nascer:** BCG (dose única, para as formas graves e disseminadas da tuberculose) e hepatite B (1 dose), conforme o calendário de 2026.',
          '**2 meses:** penta (DTP + Hib + HB, 1ª dose), VIP (poliomielite inativada, 1ª dose), rotavírus humano (1ª dose) e pneumocócica 20-valente (1ª dose).',
          '**3 meses:** meningocócica C (1ª dose).',
          '**Demais idades:** reforços e vacinas a partir dos 4 meses seguem o calendário vigente. Confira a versão atual na página do Ministério antes de responder.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Recém-nascido na maternidade',
        enunciado:
          'Recém-nascido a termo, nascido de parto normal, em boas condições ao nascer. Quais as condutas de imunização e triagem nas primeiras horas e dias?',
        resolucao:
          'Ao nascer, aplicam-se a **BCG** (dose única) e a **hepatite B** (1 dose), conforme o calendário de 2026. Na maternidade, fazem-se a triagem auditiva e o **reflexo vermelho**. O **teste do pezinho** é coletado entre **48 horas e o 5º dia de vida**, e não antes de 48 horas. Na alta, orienta-se o aleitamento exclusivo e agenda-se a consulta de puericultura.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Escore z e a trajetória',
        enunciado:
          'Lactente de 8 meses com peso no escore z de −2,2, que estava em −1,0 na consulta de 4 meses. Qual a interpretação?',
        resolucao:
          'O escore z atual está abaixo de −2, o que indica risco nutricional. Mais importante, houve queda de **mais de um escore z** em 4 meses, o que sugere desaceleração do ganho de peso. A conduta é investigar alimentação, ingestão, infecções e o cuidado recebido, e acompanhar a curva de perto, sem esperar a próxima consulta de rotina.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) aleitamento **exclusivo** até 6 meses: nada de água ou chá. (b) Escore z abaixo de −2 indica risco; abaixo de −3, desnutrição grave. (c) Teste do pezinho **entre 48 horas e o 5º dia**; antes de 48 horas o resultado pode ser inconclusivo. (d) Atraso de marco do desenvolvimento se investiga; não se espera. (e) BCG e hepatite B são **ao nascer**; penta, VIP, rotavírus e pneumocócica começam aos **2 meses**; meningocócica C, aos **3 meses** (calendário de 2026). (f) Reflexo vermelho alterado exige encaminhamento.',
      },
    ],
    fontes: [
      'Ministério da Saúde, Calendário Nacional de Vacinação 2026 (criança)',
      'Ministério da Saúde, Cadernos de Atenção Básica nº 33: Saúde da criança: crescimento e desenvolvimento (2012)',
      'Ministério da Saúde, Caderneta de Saúde da Criança (versão vigente)',
      'Ministério da Saúde, triagem neonatal: janela de coleta do teste do pezinho (48 horas a 5º dia)',
      'OMS, curvas de crescimento da criança de 0 a 5 anos',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cm-idoso ---------- */
  {
    temaId: 'cm-idoso',
    titulo: 'Saúde do idoso: avaliação geriátrica ampla, fragilidade e cognição',
    resumo:
      'A banca cobra a definição legal de idoso, a avaliação funcional com Katz e Lawton, a interpretação do MEEM pela escolaridade, os critérios de fragilidade de Fried e a lógica da avaliação geriátrica ampla na APS.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'No Brasil, o **Estatuto da Pessoa Idosa** (Lei 10.741/2003, com alterações da Lei 14.423/2022) considera idosa a pessoa com **60 anos ou mais**. A OMS usa 65 anos como corte em países desenvolvidos e 60 anos em países em desenvolvimento. Em prova brasileira, vale o corte da legislação, de 60 anos. A **Política Nacional de Saúde da Pessoa Idosa** (Portaria GM/MS 2.528/2006) orienta o cuidado, e a **Política Nacional do Idoso** (Lei 8.842/1994) define a ação do Estado e da sociedade.\n\nO eixo do cuidado é a **avaliação geriátrica ampla**, que vai além da doença do dia. Ela inclui funcionalidade, cognição, humor, mobilidade, nutrição, sono, uso de medicamentos, quedas, incontinências e a rede de apoio do idoso e de quem cuida dele. O princípio é que **envelhecer não é adoecer**, e a pergunta central é a capacidade de manter a autonomia. Um idoso com várias doenças estáveis pode estar funcionalmente bem; outro, sem doença grave, pode estar frágil e dependente.\n\nNa APS, o idoso apresenta **quadros atípicos**: infecção sem febre, delirium como primeiro sinal de doença aguda, quedas e depressão mascarada por queixas somáticas. Declínio funcional e mudança de comportamento são sinais de alerta, mesmo sem sintomas clássicos.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Instrumentos de avaliação e pegadinhas',
          colunas: ['Instrumento', 'O que avalia', 'Pegadinha'],
          linhas: [
            [
              'Índice de Katz',
              'Atividades básicas de vida diária (AVD), como banho, vestuário e transferência',
              'Dependência nas básicas indica perda grave de autonomia',
            ],
            [
              'Escala de Lawton',
              'Atividades instrumentais (AIVD), como finanças, compras, telefone e medicamentos',
              'É mais sensível para detectar declínio precoce',
            ],
            [
              'Mini Exame do Estado Mental (MEEM)',
              'Cognição global',
              'A pontuação depende da escolaridade; o ponto de corte é menor para analfabetos',
            ],
            [
              'Fenótipo de Fried',
              'Fragilidade física',
              'Pré-frágil (1 ou 2 critérios) é reversível; frágil tem 3 ou mais',
            ],
            [
              'Escala de depressão geriátrica (GDS)',
              'Sintomas depressivos no idoso',
              'Queixas somáticas podem ser atribuídas à idade e mascarar depressão',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **funcionalidade** tem duas escalas. A de **Katz** avalia as atividades básicas, e a de **Lawton** avalia as instrumentais. A de Lawton costuma detectar o declínio mais cedo, porque tarefas como finanças e compras são perdidas antes do banho e da higiene.\n\nO **Mini Exame do Estado Mental** rastreia a cognição, mas sua pontuação depende da **escolaridade**. Um escore baixo em analfabeto não tem o mesmo significado que em quem tem ensino superior. A **demência** exige declínio cognitivo que comprometa a funcionalidade. Sem prejuízo funcional, o rastreamento alterado indica investigação, e não diagnóstico.\n\nA **fragilidade** é a síndrome de vulnerabilidade a desfechos adversos e é definida pelos cinco critérios de **Fried**: perda de peso não intencional, exaustão, baixa atividade física, lentidão da marcha e fraqueza (força de preensão reduzida). Três ou mais critérios definem fragilidade; um ou dois, pré-fragilidade; nenhum, idoso robusto. A pré-fragilidade é reversível e é o alvo da intervenção preventiva.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Polifarmácia:** revise a lista de medicamentos a cada consulta. Os critérios de Beers, da American Geriatrics Society, apontam medicamentos potencialmente inapropriados, como benzodiazepínicos e anticolinérgicos, que aumentam quedas, confusão e delirium.',
          '**Quedas:** avalie a causa de forma multifatorial, com medicamentos, visão, calçados, força, equilíbrio, hipotensão postural e ambiente.',
          '**Cuidador:** avalie a sobrecarga de quem cuida, pois o desgaste do cuidador é fator relevante para a piora do cuidado e para a institucionalização.',
          '**Demência:** o diagnóstico exige investigação de causas reversíveis, como depressão, hipotireoidismo e deficiência de vitamina B12, antes de rotular.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Escolaridade e MEEM',
        enunciado:
          'Idosa de 78 anos, analfabeta, com perda de memória há um ano. O MEEM foi de 17 pontos. Ela continua cuidando da casa e das próprias medicações. Qual a interpretação?',
        resolucao:
          'O MEEM precisa ser interpretado pela **escolaridade**. Como a pontuação de corte é menor em analfabetos, 17 pontos está abaixo do esperado e exige investigação. Mas a funcionalidade é o dado decisivo: se ela cuida da casa e das medicações, a atividade instrumental está preservada, o que afasta **demência** com comprometimento funcional. A conduta é investigar causas reversíveis, como depressão e alterações metabólicas, reavaliar em médio prazo e acompanhar a funcionalidade, em vez de rotular demência só pelo escore.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Fragilidade pelo fenótipo de Fried',
        enunciado:
          'Idoso de 82 anos, com perda de peso não intencional de 5 kg em 6 meses, cansaço frequente, marcha lenta e força de preensão reduzida. Ele caminha sozinho e não tem perda funcional. Qual o diagnóstico de fragilidade?',
        resolucao:
          'Há quatro dos cinco critérios de Fried (perda de peso, exaustão, lentidão da marcha e fraqueza), o que caracteriza **fragilidade**, mesmo sem dependência funcional. A fragilidade é preditor de quedas, internação e morte, e é alvo de intervenção. A conduta é investigar causas, como desnutrição, depressão, neoplasia e medicamentos, introduzir exercício resistido e suporte nutricional, e reavaliar.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) para o Brasil, idoso tem 60 anos ou mais; a OMS usa 65 em países desenvolvidos. (b) Katz avalia as **básicas**; Lawton, as **instrumentais**. (c) O MEEM depende da escolaridade. (d) Fried: 3 ou mais critérios = frágil; 1 ou 2 = pré-frágil. (e) Declínio funcional deve ser investigado, mesmo sem sintomas clássicos. (f) Critérios de Beers apontam medicamentos a evitar em idosos, e não proibições absolutas.',
      },
    ],
    fontes: [
      'Lei 10.741/2003 (Estatuto da Pessoa Idosa), com alterações da Lei 14.423/2022 (Planalto)',
      'Lei 8.842/1994, Política Nacional do Idoso',
      'Portaria GM/MS 2.528/2006, Política Nacional de Saúde da Pessoa Idosa',
      'Fried LP et al., Frailty in older adults: evidence for a phenotype (2001)',
      'American Geriatrics Society, Beers Criteria (versão vigente)',
      'Ministério da Saúde, Caderneta de Saúde da Pessoa Idosa (versão vigente)',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cm-rastreamento ---------- */
  {
    temaId: 'cm-rastreamento',
    titulo: 'Rastreamento, prevenção e vacinação do adulto',
    resumo:
      'A banca cobra a diferença entre rastreamento e diagnóstico, os critérios de rastreio e seus vieses, os níveis de prevenção, a conduta diante de um teste positivo e as indicações vacinais do adulto, incluindo o reforço da dT a cada 10 anos.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Prevenção** é o conjunto de ações que evitam a doença ou reduzem seus danos, em quatro níveis: **primária** (evitar que a doença ocorra), **secundária** (diagnosticar precocemente), **terciária** (reduzir sequelas e reabilitar) e **quaternária** (evitar intervenções excessivas e a iatrogenia). O **rastreamento** é a aplicação de testes em pessoas **assintomáticas**, para identificar doença ou lesão pré-clínica. Ele é prevenção secundária. Quem tem sintomas é **investigado**, e isso é diagnóstico, não rastreamento.\n\nPara que um programa de rastreamento seja justificável, os critérios clássicos de **Wilson e Jungner** (OMS, 1968) exigem que a doença seja importante, que exista teste válido e aceitável, que haja tratamento eficaz e que o programa seja custo-efetivo. Um teste de rastreio é avaliado por **sensibilidade** (detectar os doentes), **especificidade** (excluir os sadios), **valor preditivo positivo** e **valor preditivo negativo**. Como a prevalência influencia o VPP, um teste positivo em população de baixo risco quase sempre traz muitos falsos positivos.\n\nOs **vieses** do rastreamento são o centro de muitas questões. O **viés de tempo de antecipação** (lead time) faz a sobrevida parecer maior, sem que a morte tenha sido adiada. O **viés de duração** faz o programa detectar mais casos de evolução lenta. O **sobrediagnóstico** detecta lesões que jamais causariam sintomas e expõe a pessoa a tratamento desnecessário. Por isso, a melhor evidência de benefício é a **redução de mortalidade**, e não só o aumento da sobrevida.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Vacinas do adulto: indicação geral e pegadinha',
          colunas: ['Vacina', 'Indicação geral no adulto', 'Pegadinha'],
          linhas: [
            [
              'dT (dupla tipo adulto)',
              'Reforço a cada 10 anos; também após ferimento, conforme a situação vacinal',
              'Não tem componente da coqueluche; não é a DTP infantil',
            ],
            [
              'dTpa',
              'Gestante, a cada gestação, para proteger o recém-nascido da coqueluche',
              'É a vacina de coqueluche da gestação, e não a dT',
            ],
            [
              'Hepatite B',
              'Esquema completo em quem não tem comprovação de vacinação',
              'Sem registro de vacinação, considere a pessoa não vacinada',
            ],
            [
              'Influenza',
              'Dose anual na campanha, para grupos prioritários',
              'A composição muda a cada ano, por isso a dose é anual',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'Na consulta do adulto, o rastreamento segue o risco individual e as diretrizes vigentes. A **aferição da pressão arterial** é feita em todas as consultas, e a investigação de diabetes e dislipidemia parte de fatores de risco, como idade, sobrepeso, história familiar e sedentarismo. Para o câncer, há rastreamento organizado do colo do útero, da mama e do colorretal.\n\nO **câncer de próstata** não tem rastreamento populacional. O INCA não recomenda a triagem com PSA para toda a população, e a decisão é individual, após informar benefícios e danos, como o sobrediagnóstico. Para o **câncer colorretal**, o Ministério da Saúde adotou em 2026 o FIT (pesquisa de sangue oculto nas fezes, imunoquímica) como método de referência para assintomáticos de **50 a 75 anos**, com periodicidade bienal. A conduta é recente, e a portaria e o fluxo de seguimento após um FIT positivo devem ser conferidos antes de responder.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Tétano em ferimentos:** a prevenção é feita com **vacina**. Em ferimento de risco com vacinação incompleta ou desconhecida, acrescenta-se a **imunoglobulina antitetânica humana (IGHAT)**.',
          '**Ferimento tetanogênico** (contaminado, perfurante, com corpo estranho ou esmagamento) exige avaliação mais rigorosa do que o ferimento limpo e superficial.',
          '**Sem registro de vacinação:** considere a pessoa não vacinada e inicie o esquema, sem esperar a comprovação.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'PSA a pedido do paciente',
        enunciado:
          'Homem de 58 anos, assintomático, sem história familiar de câncer de próstata, pede PSA em consulta de rotina. Qual a conduta?',
        resolucao:
          'No Brasil não há rastreamento populacional com PSA. A conduta é a **decisão compartilhada**: explicar que o exame pode detectar tumores de evolução lenta que nunca causariam sintomas (sobrediagnóstico), que um resultado alterado leva a biópsia e a possíveis complicações, e que o benefício em mortalidade é incerto. Se ele decidir fazer, o exame é registrado e o seguimento é planejado. Uma história familiar de câncer mudaria a avaliação de risco.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Teste positivo não é diagnóstico',
        enunciado:
          'Em uma campanha, um teste rápido de rastreio para uma doença de prevalência baixa dá positivo em uma pessoa assintomática. Qual a conduta?',
        resolucao:
          'Um teste de rastreio **positivo** é um sinal de alerta. Em população com prevalência baixa, o **valor preditivo positivo** é baixo, e muitos positivos são falsos. A conduta é **confirmar** com teste diagnóstico adequado antes de rotular a pessoa ou iniciar tratamento, e orientar sobre o resultado e o acompanhamento.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) rastreamento é para **assintomáticos**; sintomático recebe diagnóstico. (b) Teste de rastreio positivo exige **confirmação**. (c) Aumento de sobrevida sem redução de mortalidade é viés de tempo de antecipação. (d) Câncer de próstata: sem rastreamento populacional; decisão individual. (e) A **dT** é reforçada a cada **10 anos**; a **dTpa** é da gestação. (f) Tétano: ferimento de risco com vacinação incompleta pede **vacina e IGHAT**.',
      },
    ],
    fontes: [
      'Wilson JMG e Jungner G, Principles and practice of screening for disease (OMS, 1968)',
      'Ministério da Saúde, Calendário Nacional de Vacinação do adulto e do idoso (versão vigente)',
      'INCA, posicionamento sobre o rastreamento do câncer de próstata (versão vigente)',
      'Ministério da Saúde, protocolo de rastreamento do câncer colorretal com FIT (2026): conferir a portaria',
      'Ministério da Saúde, Cadernos de Atenção Básica sobre hipertensão e diabetes (versão vigente)',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cm-mfc ---------- */
  {
    temaId: 'cm-mfc',
    titulo: 'Medicina de Família e Comunidade: método centrado na pessoa, abordagem familiar e prevenção quaternária',
    resumo:
      'A banca cobra os atributos da APS de Starfield, os seis componentes do método clínico centrado na pessoa, os instrumentos de abordagem familiar (genograma, ecomapa e APGAR familiar) e os níveis de prevenção, com a prevenção quaternária como conceito de maior pegadinha.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Medicina de Família e Comunidade** é a especialidade do cuidado longitudinal, integral e contínuo, centrada na pessoa, na família e na comunidade. Barbara Starfield definiu os **atributos essenciais** da APS: **primeiro contato** (porta de entrada), **longitudinalidade** (vínculo ao longo do tempo), **integralidade** (abrangência de serviços) e **coordenação** (articulação com a rede). Os **atributos derivados** são a **orientação familiar**, a **orientação comunitária** e a **competência cultural**. A pegadinha é confundir longitudinalidade, que é vínculo e continuidade, com integralidade, que é a abrangência das ações.\n\nO **método clínico centrado na pessoa** (MCCP), descrito por Stewart e colaboradores (1995), tem seis componentes: explorar a **doença** e a **experiência de adoecer**; compreender a pessoa como um todo; **encontrar um terreno comum** no plano de cuidado; incorporar prevenção e promoção; fortalecer a **relação** médico-paciente; e ser **realista** quanto a recursos e limites. A ideia central é que o médico cuida da pessoa que adoece, e não apenas da doença.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Níveis de prevenção',
          colunas: ['Nível', 'Objetivo', 'Exemplo na APS'],
          linhas: [
            ['Primária', 'Impedir que a doença surja', 'Vacinação e orientação sobre tabagismo'],
            ['Secundária', 'Detectar a doença cedo', 'Rastreamento do câncer do colo do útero'],
            ['Terciária', 'Reduzir sequelas e recuperar a função', 'Reabilitação após AVC'],
            [
              'Quaternária',
              'Evitar intervenção excessiva e iatrogenia',
              'Não solicitar exames sem indicação e explicar os riscos antes de intervir',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **abordagem familiar** usa instrumentos próprios. O **genograma** representa a família, em geral em três gerações, com estrutura, relações e eventos de vida, como doenças, óbitos e separações. O **ecomapa** representa a rede externa da família, como escola, igreja, serviços e vizinhança, com a força de cada vínculo. O **APGAR familiar**, de Smilkstein, avalia cinco componentes: **adaptação**, **participação**, **crescimento**, **afeto** e **resolução**. Pontuação de **7 a 10** indica família funcional; de **4 a 6**, disfunção moderada; e de **0 a 3**, disfunção grave.\n\nA **prevenção quaternária**, termo atribuído ao médico de família belga Marc Jamoulle, evita que a pessoa sofra **intervenções excessivas ou desnecessárias**, como exames e medicamentos sem indicação clara. Ela não é o mesmo que prevenção primária: não evita a doença, e sim o dano causado pelo cuidado. O médico de família decide quando não agir, explica os riscos da intervenção e negocia um plano realista, sobretudo em idosos com múltiplas doenças e em fim de vida.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Genograma:** registre sexo, idade, estado civil, profissão e doenças de cada membro, com símbolos padronizados. Repetição de doenças e perdas são o foco.',
          '**Ecomapa:** a família no centro e as instituições e pessoas em volta, com linhas que indicam a força do vínculo (forte, fraca ou conflituosa).',
          '**Ciclo de vida familiar:** a fase (casal jovem, filhos pequenos, adolescentes, ninho vazio, idosos) explica as demandas de cuidado, e as transições costumam ser gatilhos de conflito.',
          '**APGAR familiar:** use como triagem rápida e reavalie depois de intervenções.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Plano centrado na pessoa e prevenção quaternária',
        enunciado:
          'Idoso de 81 anos com insuficiência cardíaca, diabetes e demência leve, internado várias vezes no último ano. A filha, única cuidadora, relata exaustão. A família pede novos exames para investigar o cansaço. Qual a conduta da equipe de saúde da família?',
        resolucao:
          'A conduta centrada na pessoa começa pela **experiência de adoecer**: o idoso e a filha são ouvidos sobre prioridades, como evitar novas internações e manter a autonomia. O **genograma** e o **ecomapa** revelam a sobrecarga da cuidadora e a rede de apoio disponível. Em **prevenção quaternária**, a equipe avalia se os novos exames mudariam a conduta; se não mudarem, a indicação é discutida e os riscos são explicados. O plano é realista, com apoio à cuidadora e revisão da medicação.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **longitudinalidade** é vínculo ao longo do tempo; **integralidade** é a abrangência das ações. (b) O MCCP inclui a **experiência do adoecimento**, e não só a doença. (c) **APGAR familiar**: 4 a 6 indica disfunção moderada, e não grave. (d) O **genograma** tem, em geral, três gerações; o **ecomapa** mostra a rede externa. (e) **Prevenção quaternária** evita o dano do excesso de cuidado; não é prevenção primária. (f) Orientação familiar, comunitária e competência cultural são atributos derivados, e não essenciais.',
      },
    ],
    fontes: [
      'Starfield B, Atenção Primária: equilíbrio entre necessidades de saúde, serviços e tecnologia (UNESCO e Ministério da Saúde, 2002)',
      'Stewart M et al., Patient-centered medicine: transforming the clinical method (1995)',
      'Smilkstein G, The Family APGAR (1978)',
      'Ministério da Saúde, Política Nacional de Atenção Básica (Portaria GM/MS 2.436/2017)',
    ],
    atualizadoEm: ATUALIZADO,
  },
];
