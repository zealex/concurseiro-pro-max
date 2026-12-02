import type { ResumoTema } from '../../../types';

/* Fontes (nomes e versões vigentes; conferir o link oficial antes de publicar nova versão). */
const ATUALIZADO = '2026-12-02';

const FONTE_MS_PRENATAL =
  'BRASIL. Ministério da Saúde. Atenção ao pré-natal de baixo risco (Cadernos de Atenção Básica, n. 32) e Caderneta da Gestante, versões vigentes.';
const FONTE_FEBRASGO =
  'FEBRASGO. Protocolos e manuais de obstetrícia (pré-natal, hipertensão na gestação, parto e puerpério), versões vigentes.';
const FONTE_ACOG_HAS =
  'ACOG. Practice Bulletin: Gestational Hypertension and Preeclampsia (versão vigente); critérios de pré-eclâmpsia e de gravidade.';
const FONTE_IADPSG =
  'IADPSG (2010) e ADA, Standards of Care in Diabetes, seção sobre diabetes gestacional (versão vigente), adotados no Brasil pela FEBRASGO.';
const FONTE_MS_IST =
  'BRASIL. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com Infecções Sexualmente Transmissíveis (IST), versão vigente.';
const FONTE_LEI_11108 =
  'BRASIL. Lei nº 11.108, de 7 de abril de 2005, que acrescentou o art. 19-J à Lei nº 8.080/1990 (acompanhante no SUS durante o trabalho de parto, o parto e o pós-parto imediato). Planalto: https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11108.htm';
const FONTE_OMS_HPP =
  'OMS. Recomendações para a prevenção e o tratamento da hemorragia pós-parto (versão vigente); MS, Atenção ao parto e ao nascimento.';
const FONTE_LEI_9263 =
  'BRASIL. Lei nº 9.263, de 12 de janeiro de 1996 (planejamento familiar), com a redação da Lei nº 14.443, de 2022. Planalto: https://www.planalto.gov.br/ccivil_03/leis/l9263.htm';
const FONTE_CDC_IST =
  'CDC. Sexually Transmitted Infections Treatment Guidelines (2021), versão vigente.';
const FONTE_FIGO =
  'FIGO. Classificação PALM-COEIN do sangramento uterino anormal (2011).';
const FONTE_OMS_MEC =
  'OMS. Critérios Médicos de Elegibilidade para o Uso de Métodos Anticoncepcionais (MEC), versão vigente; adaptação do MS.';
const FONTE_INCA =
  'INCA. Diretrizes brasileiras para o rastreamento do câncer do colo do útero, versão vigente.';
const FONTE_SBM =
  'Sociedade Brasileira de Menopausa e FEBRASGO. Diretrizes sobre climatério e terapia hormonal, versões vigentes.';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- go-pre-natal ---------- */
  {
    temaId: 'go-pre-natal',
    titulo: 'Pré-natal de risco habitual: exames, suplementação e vacinas',
    resumo:
      'A banca cobra o calendário e o conteúdo do pré-natal de baixo risco: início precoce, exames da primeira consulta, suplementação de ácido fólico e de ferro, vacinas permitidas e proibidas na gestação, Rh e imunoglobulina anti-D. O diabetes gestacional tem resumo próprio em intercorrências.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **pré-natal** é o conjunto de ações de promoção, prevenção e assistência à gestante e ao concepto. Seu objetivo é identificar **precocemente** os fatores de risco, prevenir complicações e preparar a mulher para o parto e o puerpério. A primeira consulta deve ser feita **no primeiro trimestre**, de preferência até a 12ª semana, e o acompanhamento é feito pela equipe da Atenção Básica, com a Caderneta da Gestante como instrumento de registro.\n\nA **idade gestacional** é calculada pela data da última menstruação (DUM), com a regra de Naegele: DUM mais 7 dias, menos 3 meses, mais 1 ano. Na prática, a DPP cai cerca de 9 meses e 7 dias depois da DUM. Quando a DUM é incerta ou há discrepância com a clínica, a **ultrassonografia do primeiro trimestre** define a datação, o que muda a conduta em casos como a ameaça de prematuridade.\n\nA gestação de **risco habitual** é aquela sem fator de risco identificado. A estratificação de risco é refeita em **toda consulta**: quando surge um fator (hipertensão, diabetes, doença prévia, idade extrema, gemelaridade, antecedente obstétrico desfavorável), a gestante é encaminhada ao pré-natal de alto risco. Segundo o protocolo vigente, o número mínimo de consultas e a periodicidade variam conforme a idade gestacional, com consultas mais frequentes à medida que a gestação avança.\n\nO pré-natal também inclui **orientação** sobre sinais de alarme (sangramento, perda de líquido, redução dos movimentos fetais, cefaleia intensa, edema súbito e dor abdominal) e a vinculação ao local do parto.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Exames da primeira consulta e a pegadinha de cada um',
          colunas: ['Exame', 'Para que serve', 'Atenção (pegadinha)'],
          linhas: [
            ['Tipagem ABO e fator Rh', 'Identificar gestante Rh negativo, com risco de aloimunização', 'Se Rh negativo, pesquisar anticorpos irregulares (Coombs indireto) e seguir a profilaxia com imunoglobulina anti-D nas indicações'],
            ['Hemograma completo', 'Detectar anemia e plaquetopenia', 'Anemia na gestação é definida por hemoglobina abaixo de 11 g/dL no primeiro e no terceiro trimestres'],
            ['Glicemia de jejum', 'Rastrear diabetes pré-gestacional', 'O rastreio do diabetes gestacional é outro exame, feito entre 24 e 28 semanas'],
            ['Sorologia para sífilis (VDRL ou teste treponêmico)', 'Sífilis gestacional e congênita são evitáveis', 'Repetir no terceiro trimestre e no parto em populações de risco; tratar o parceiro'],
            ['Teste anti-HIV', 'Reduzir a transmissão vertical', 'A oferta é de rotina; o tratamento antirretroviral é a principal medida de prevenção'],
            ['HBsAg e anti-HCV', 'Identificar hepatites com risco de transmissão ao concepto', 'HBsAg positivo exige conduta específica para o recém-nascido e acompanhamento de alto risco'],
            ['Toxoplasmose IgG e IgM', 'Avaliar imunidade prévia', 'IgG positivo e IgM negativo indica imunidade; gestante suscetível precisa de orientação de prevenção'],
            ['Urina tipo I e urocultura', 'Detectar infecção urinária', 'Bacteriúria assintomática deve ser tratada na gestação, por risco de pielonefrite'],
          ],
          nota: 'Os valores e os intervalos seguem a Caderneta da Gestante e o protocolo vigente do Ministério da Saúde. Confirme-os na versão atual antes de responder questões com números exatos.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Ácido fólico:** dose preventiva de 0,4 mg/dia (400 mcg), idealmente iniciada pelo menos 3 meses antes da concepção e mantida até o 3º mês de gestação, para prevenir defeitos do tubo neural. Gestante com antecedente de defeito do tubo neural recebe dose maior, por indicação médica.',
          '**Sulfato ferroso:** suplementação de ferro a partir da **20ª semana**, com dose diária de ferro elementar definida pelo protocolo do MS (40 mg/dia). Não confunda com o ácido fólico, que começa antes da concepção.',
          '**Vacinas permitidas:** dTpa (difteria, tétano e coqueluche), preferencialmente entre a 27ª e a 36ª semana, a cada gestação; influenza inativada, em qualquer trimestre, durante a campanha; hepatite B, se não imune; COVID-19, conforme a campanha vigente.',
          '**Vacinas de vírus vivo evitadas na gestação:** tríplice viral, varicela, febre amarela e BCG. Se a gestante foi vacinada sem saber, não há indicação de interromper a gestação; a decisão é individual e segue o protocolo.',
          '**Rubéola:** gestante não imune não recebe a tríplice viral na gestação e deve ser vacinada no pós-parto imediato.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Gestante Rh negativo',
        enunciado:
          'Gestante de 30 anos, primeira gestação, tipagem Rh negativo, Coombs indireto negativo. Está na 28ª semana. Qual a conduta?',
        resolucao:
          'Aplicar **imunoglobulina anti-D** como profilaxia de aloimunização. Coombs indireto negativo indica que ainda não há sensibilização, e a profilaxia impede que ela ocorra. Após o parto, se o recém-nascido for Rh positivo, a dose é repetida nas primeiras 72 horas. A mesma profilaxia vale após aborto, sangramento ou procedimento invasivo, conforme o protocolo.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Cálculo da DPP',
        enunciado: 'A DUM foi em 1º de março. Qual é a data provável do parto?',
        resolucao:
          'Pela regra de Naegele, somam-se 7 dias e subtraem-se 3 meses, e depois se soma 1 ano. O resultado é **8 de dezembro** do mesmo ano, o que equivale a 9 meses e 7 dias depois da DUM.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) ácido fólico começa **antes** da concepção, e o ferro começa na **20ª semana**. (b) dTpa é aplicada a partir da 20ª semana, idealmente entre a 27ª e a 36ª. (c) Vacinas de vírus vivo, como a tríplice viral e a varicela, são **evitadas** na gestação. (d) Anemia na gestação tem limite de 11 g/dL no primeiro e no terceiro trimestres. (e) Gestante Rh negativo com Coombs indireto negativo recebe imunoglobulina anti-D na 28ª semana. (f) Bacteriúria assintomática é tratada, não apenas observada.',
      },
    ],
    fontes: [FONTE_MS_PRENATAL, FONTE_FEBRASGO],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- go-intercorrencias ---------- */
  {
    temaId: 'go-intercorrencias',
    titulo: 'Intercorrências na gestação: síndromes hipertensivas, DMG, hemorragias e infecções',
    resumo:
      'A banca cobra a classificação das síndromes hipertensivas, com os critérios de pré-eclâmpsia e de gravidade, o uso do sulfato de magnésio e dos anti-hipertensivos, o rastreio e o diagnóstico do diabetes gestacional, a diferença entre placenta prévia e descolamento prematuro de placenta, e o tratamento das infecções na gestação.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **pré-eclâmpsia** é uma síndrome hipertensiva específica da gestação, com início após a 20ª semana em gestante previamente normotensa. O critério básico é a pressão arterial de **140 × 90 mmHg** ou mais, somada a **proteinúria** significativa ou a **disfunção de órgão-alvo**. Na ausência de proteinúria, o diagnóstico também é possível com sinais de gravidade: plaquetas abaixo de 100 mil/mm³, creatinina acima de 1,1 mg/dL (ou o dobro do valor basal), transaminases elevadas ao dobro, edema pulmonar, cefaleia ou sintomas visuais (ACOG, versão vigente).\n\nA **eclâmpsia** é a ocorrência de convulsão em gestante com pré-eclâmpsia, sem outra causa neurológica. É uma emergência obstétrica, porque o risco de morte materna e fetal é alto. A **síndrome HELLP** é uma forma grave, com hemólise, enzimas hepáticas elevadas e plaquetas baixas.\n\nA hipertensão gestacional sem proteinúria nem sinais de órgão-alvo é diferente da pré-eclâmpsia, e a hipertensão crônica prévia com piora na gestação é a **pré-eclâmpsia sobreposta**. A **gravidade** é definida por pressão igual ou superior a 160 × 110 mmHg persistente, sinais neurológicos, dor epigástrica, edema agudo de pulmão, plaquetopenia, insuficiência renal ou alteração hepática. Nesse caso a gestante é internada.\n\nO **sulfato de magnésio** é o fármaco de escolha para prevenir e tratar a eclâmpsia. Não é anti-hipertensivo. Na hipertensão grave, usam-se **anti-hipertensivos** como labetalol, hidralazina ou nifedipina de ação curta, com o objetivo de reduzir a pressão sem queda brusca. **IECA e BRA são contraindicados** na gestação por teratogenicidade.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Síndromes hipertensivas: critério e conduta',
          colunas: ['Condição', 'Critério', 'Conduta'],
          linhas: [
            ['Hipertensão gestacional', 'PA de 140 × 90 mmHg ou mais após a 20ª semana, sem proteinúria e sem sinais de órgão-alvo', 'Monitorar a pressão e os sinais de evolução; a resolução é avaliada pelo obstetra conforme a idade gestacional'],
            ['Pré-eclâmpsia sem gravidade', 'Hipertensão com proteinúria ou disfunção de órgão-alvo, sem sinais de gravidade', 'Acompanhamento e interrupção da gestação a partir de 37 semanas, conforme o protocolo'],
            ['Pré-eclâmpsia grave', 'PA de 160 × 110 mmHg ou mais, ou sinal de gravidade', 'Internação, sulfato de magnésio, anti-hipertensivo e interrupção após a estabilização materna'],
            ['Eclâmpsia', 'Convulsão em gestante com pré-eclâmpsia', 'Sulfato de magnésio, controle da pressão, proteção das vias aéreas e interrupção após a estabilização'],
            ['Síndrome HELLP', 'Hemólise, enzimas hepáticas elevadas e plaquetas abaixo de 100 mil/mm³', 'Forma grave: internação, sulfato de magnésio e interrupção após estabilização'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Diabetes gestacional (DMG):** rastreio entre a **24ª e a 28ª semana**, com teste de tolerância oral à glicose de 75 g e glicemias de jejum, 1 hora e 2 horas.',
          '**Diagnóstico:** basta **um** valor alterado. Os critérios do IADPSG, adotados pela ADA e pela FEBRASGO, são jejum de 92 mg/dL ou mais, 1 hora de 180 mg/dL ou mais, ou 2 horas de 153 mg/dL ou mais (confira a versão vigente).',
          '**Tratamento:** dieta, atividade física e monitorização da glicemia. Se as metas não forem atingidas, usa-se **insulina**, que é a escolha clássica. Metformina é alternativa em parte dos casos, conforme o protocolo.',
          '**Placenta prévia:** placenta inserida no segmento inferior do útero. O sangramento é **indolor**, vermelho-vivo e recorrente, e o diagnóstico é feito por ultrassonografia transvaginal. O **toque vaginal é contraindicado**, porque pode provocar hemorragia grave.',
          '**Descolamento prematuro de placenta (DPP):** separação da placenta antes do parto. O sangramento é **doloroso**, o útero fica hipertônico e pode haver sofrimento fetal. A hipertensão é fator de risco importante.',
          '**Infecção urinária na gestação:** tratar com antibiótico seguro para a gestação, conforme a urocultura. Tetraciclinas são contraindicadas.',
          '**Sífilis na gestação:** a **penicilina G benzatina** é o único tratamento recomendado. Em caso de alergia, há indicação dessensibilização. O parceiro também é tratado.',
          '**Toxoplasmose na gestação:** o tratamento depende da idade gestacional e do diagnóstico fetal. Espiramicina é usada no início, e pirimetamina com sulfadiazina e ácido folínico, depois, conforme o protocolo vigente.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Pré-eclâmpsia grave',
        enunciado:
          'Gestante de 34 semanas apresenta PA de 170 × 115 mmHg, cefaleia intensa, plaquetas de 90 mil/mm³ e proteinúria 2+. Qual o diagnóstico e a conduta imediata?',
        resolucao:
          'Diagnóstico de **pré-eclâmpsia grave**, porque a pressão é igual ou superior a 160 × 110 mmHg e há plaquetopenia abaixo de 100 mil. Conduta: internação, **sulfato de magnésio** para prevenir eclâmpsia, anti-hipertensivo para reduzir a pressão sem queda brusca, monitorização materna e fetal, e avaliação de corticoide para maturação pulmonar conforme a idade gestacional. A interrupção ocorre após a estabilização materna.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Sangramento indolor no terceiro trimestre',
        enunciado:
          'Gestante de 32 semanas com sangramento vermelho-vivo, indolor, útero relaxado e batimentos cardíacos fetais normais. A ultrassonografia mostra placenta inserida no orifício interno do colo. Qual o diagnóstico e a conduta?',
        resolucao:
          'Diagnóstico de **placenta prévia**, pelo sangramento indolor e pela inserção baixa. Conduta: internação, monitorização fetal e materna, reposição volêmica se necessária e **cesárea**, quando houver sangramento ativo ou placenta prévia total. Não se faz toque vaginal.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) sulfato de magnésio é o fármaco de escolha contra a eclâmpsia e **não é anti-hipertensivo**. (b) IECA e BRA são **contraindicados** na gestação. (c) Placenta prévia causa sangramento **indolor**, e o descolamento prematuro, sangramento **doloroso**. (d) Toque vaginal é contraindicado na placenta prévia. (e) DMG: basta um valor alterado no teste de 75 g, e o rastreio é entre 24 e 28 semanas. (f) Penicilina G benzatina é o único tratamento de sífilis na gestação. (g) Tetraciclinas são contraindicadas na gestação.',
      },
    ],
    fontes: [FONTE_ACOG_HAS, FONTE_IADPSG, FONTE_FEBRASGO, FONTE_MS_IST],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- go-parto-puerperio ---------- */
  {
    temaId: 'go-parto-puerperio',
    titulo: 'Parto, puerpério e lactação',
    resumo:
      'A banca cobra o acompanhamento do trabalho de parto (partograma e mecanismo do parto), o manejo ativo do terceiro período, a definição e as causas da hemorragia pós-parto (com a atonia uterina à frente), as fases do puerpério, as complicações e o aleitamento, com as medicações compatíveis.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **trabalho de parto** é caracterizado por contrações uterinas regulares, com dilatação e apagamento do colo. Ele é dividido em fase **latente** e fase **ativa**, e o acompanhamento é feito pelo **partograma**, que registra a dilatação cervical, a altura da apresentação e a frequência das contrações e da frequência cardíaca fetal. A **linha de alerta** é traçada a partir da dilatação de 4 cm e representa a evolução esperada, com uma dilatação de cerca de 1 cm por hora. A **linha de ação** fica 4 horas à direita da linha de alerta. Quando a curva cruza a linha de ação, a conduta deve ser revista.\n\nO **mecanismo do parto** em apresentação cefálica segue uma sequência: insinuação, descida, flexão, rotação interna, extensão, rotação externa (restituição) e expulsão. Cada etapa tem ponto de referência, e a banca costuma cobrar a ordem.\n\nO **terceiro período** é o intervalo entre o nascimento do bebê e a expulsão da placenta. O **manejo ativo** inclui ocitocina logo após o parto, tração controlada do cordão e massagem uterina. A **ocitocina** é a primeira escolha para prevenir a hemorragia pós-parto.\n\nA **Lei nº 11.108/2005** garante à mulher o direito a um acompanhante de sua escolha durante o trabalho de parto, o parto e o pós-parto imediato, no SUS.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Hemorragia pós-parto: definição e causas (os 4 T)',
          colunas: ['Causa', 'Como aparece', 'Conduta (pegadinha)'],
          linhas: [
            ['Tônus (atonia uterina)', 'Útero mole, hipotônico, sangramento contínuo; é a causa mais comum', 'Massagem uterina, esvaziamento vesical e ocitocina; misoprostol como alternativa; a metilergometrina é contraindicada em hipertensas'],
            ['Trauma', 'Lacerações do canal de parto, rotura uterina, hematoma', 'Reparo da lesão e, nos casos graves, avaliação cirúrgica'],
            ['Tecido', 'Retenção de restos placentários ou de membranas', 'Revisão uterina manual ou curetagem, conforme o caso'],
            ['Trombina (coagulopatia)', 'Sangramento sem causa uterina clara, com alteração da coagulação', 'Investigar a coagulopatia e tratar com hemoderivados conforme a gravidade'],
          ],
          nota: 'Definição da OMS e da FEBRASGO: perda sanguínea de 500 mL ou mais no parto vaginal, ou de 1.000 mL ou mais na cesárea.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Puerpério imediato:** primeiras 24 horas. **Mediato:** até o 10º dia. **Tardio:** até o 42º dia.',
          '**Involução uterina:** o útero retorna ao tamanho pré-gestacional ao longo do puerpério. Os **lóquios** passam de rubros a sanguinolentos, depois serosos e, por fim, alvos.',
          '**Endometrite:** febre e útero doloroso após o parto, principalmente após cesárea. Tratada com antibiótico de amplo espectro, conforme o protocolo.',
          '**Mastite:** dor, calor, rubor e febre na mama. O aleitamento deve continuar, e o tratamento inclui antibiótico quando indicado.',
          '**Depressão pós-parto:** tristeza persistente e alterações do sono e do apetite. A Escala de Depressão Pós-Natal de Edimburgo (EPDS) é o instrumento de rastreio.',
          '**Psicose puerperal:** emergência psiquiátrica, com delírios, confusão e alucinações. Exige encaminhamento imediato e avaliação de risco.',
          '**Aleitamento:** exclusivo até os 6 meses, com complemento até os 2 anos ou mais. Medicações devem ser checadas quanto à compatibilidade com a lactação.',
          '**Contraindicações ao aleitamento:** a infecção pelo HIV, no contexto brasileiro, e o uso de drogas ilícitas, conforme o protocolo vigente do Ministério da Saúde.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Hemorragia após parto vaginal',
        enunciado:
          'Parto vaginal normal. Trinta minutos depois, perda de cerca de 900 mL, útero mole e sem contração. Qual a causa mais provável e a primeira medida?',
        resolucao:
          'Causa mais provável: **atonia uterina** (falha do tônus). Primeira medida: **massagem uterina bimanual**, esvaziamento da bexiga e ocitocina endovenosa. Em seguida, avaliar lacerações e restos placentários, monitorar sinais de choque e checar a coagulação. A metilergometrina não é usada se a paciente tiver hipertensão.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a hemorragia pós-parto é de 500 mL no parto vaginal e de 1.000 mL na cesárea. (b) A causa mais comum é a **atonia uterina**, que pertence ao grupo do tônus. (c) **Metilergometrina é contraindicada** em hipertensas e em pré-eclâmpsia. (d) O puerpério tardio vai até o **42º dia**. (e) Psicose puerperal é emergência, e não se trata como depressão comum. (f) Aleitamento exclusivo até os **6 meses**. (g) Ocitocina é a primeira escolha para prevenir a hemorragia pós-parto.',
      },
    ],
    fontes: [FONTE_LEI_11108, FONTE_OMS_HPP, FONTE_FEBRASGO],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- go-ginecologia ---------- */
  {
    temaId: 'go-ginecologia',
    titulo: 'Corrimentos, ISTs, sangramento uterino anormal e dor pélvica',
    resumo:
      'A banca cobra o diagnóstico diferencial dos corrimentos pelo pH, pelo teste das aminas e pelo exame a fresco (vaginose, candidíase e tricomoníase), o tratamento das ISTs e da doença inflamatória pélvica, a classificação PALM-COEIN do sangramento uterino anormal e a conduta diante da dor pélvica.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **corrimento vaginal** fisiológico é transparente ou branco, sem odor forte, e o pH vaginal normal fica em torno de **4,5 ou menos**. A diferenciação dos corrimentos patológicos é feita com três exames simples: o **pH** do conteúdo vaginal, o **teste das aminas** (adição de KOH a 10% ao material, que libera odor de peixe quando positivo) e o **exame a fresco** em solução salina, que mostra protozoários móveis ou células-guia.\n\nA **vaginose bacteriana** resulta da substituição dos lactobacilos por bactérias anaeróbias, como a Gardnerella. Não é uma IST típica, e o parceiro não precisa ser tratado de rotina. A **candidíase** é causada por Candida, em geral Candida albicans, e tem pH normal. A **tricomoníase** é uma IST causada pelo Trichomonas vaginalis, e o parceiro deve ser tratado junto.\n\nA **doença inflamatória pélvica (DIP)** é uma infecção ascendente do trato genital superior, geralmente por Chlamydia e gonococo. Os critérios mínimos são dor no baixo ventre com dor à palpação dos anexos, do útero ou à mobilização do colo. A gravidez ectópica precisa ser excluída com beta-hCG antes de qualquer conduta.\n\nO **sangramento uterino anormal** (SUA) é classificado pelo sistema **PALM-COEIN**, da FIGO. As causas estruturais são pólipo, adenomiose, leiomioma e malignidade ou hiperplasia (PALM). As não estruturais são coagulopatia, disfunção ovulatória, alterações endometriais, causas iatrogênicas e as não classificadas (COEIN). Em toda mulher em idade fértil, o beta-hCG é feito antes da investigação.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Corrimentos: diferencial pelo pH e pelo exame',
          colunas: ['Condição', 'Corrimento e pH', 'Exame e tratamento (pegadinha)'],
          linhas: [
            ['Vaginose bacteriana', 'Fino, acinzentado, com odor de peixe, pior após o coito e a menstruação; pH acima de 4,5', 'Teste das aminas positivo e células-guia no exame; metronidazol. Parceiro não é tratado de rotina'],
            ['Candidíase', 'Branco, grumoso (aspecto de queijo), com prurido e sem odor forte; pH normal', 'Hifas ou pseudo-hifas no KOH; azóis tópicos ou fluconazol por via oral. Parceiro não é tratado de rotina'],
            ['Tricomoníase', 'Amarelo-esverdeado, espumoso, com odor fétido e ardor; pH acima de 4,5', 'Protozoários móveis no exame a fresco; metronidazol. O parceiro é tratado junto, por ser IST'],
          ],
          nota: 'Pegadinha clássica: pH normal fala contra vaginose e tricomoníase, e a candidíase tem pH normal.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Clamídia:** muitas vezes assintomática. Tratada com azitromicina em dose única ou doxiciclina por 7 dias, conforme o CDC.',
          '**Gonorreia:** tratada com ceftriaxona intramuscular, associada a cobertura para clamídia.',
          '**Sífilis:** tratada com penicilina G benzatina. Na gestação, é o único tratamento recomendado.',
          '**Herpes genital:** tratamento episódico com aciclovir ou valaciclovir. Lesão ativa no parto é indicação de cesárea.',
          '**DIP:** tratamento ambulatorial com ceftriaxona intramuscular, doxiciclina e metronidazol por 14 dias, conforme o CDC. Abscesso tubo-ovariano ou quadro grave exige internação.',
          '**Investigação do SUA:** beta-hCG, hemograma, ultrassonografia transvaginal e exames hormonais (TSH e prolactina) conforme a história. A biópsia endometrial é indicada em mulheres com fatores de risco para hiperplasia ou malignidade, como idade a partir de 45 anos ou sangramento persistente.',
          '**Rastreio do câncer do colo do útero:** segue o protocolo do INCA e do MS, com citologia ou teste de HPV conforme a faixa etária e o resultado anterior. Sangramento pós-coito e sangramento pós-menopausa exigem investigação.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Sangramento com mioma submucoso',
        enunciado:
          'Mulher de 38 anos com sangramento menstrual abundante há 6 meses, ciclos irregulares, hemoglobina de 9 g/dL. Beta-hCG negativo. A ultrassonografia mostra mioma submucoso de 3 cm. Qual a classificação e a conduta?',
        resolucao:
          'Pela classificação **PALM-COEIN**, trata-se de causa **estrutural** (leiomioma, letra L). Conduta: corrigir a anemia com ferro, completar a investigação com histeroscopia e tratar o mioma. As opções incluem ressecção histeroscópica, miomectomia ou tratamento hormonal, conforme o desejo reprodutivo.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) pH acima de 4,5 com teste das aminas positivo é vaginose, e pH normal é candidíase. (b) Na tricomoníase, o parceiro **deve** ser tratado, e na vaginose não é necessário. (c) DIP se trata de forma empírica, sem esperar cultura. (d) Antes de investigar qualquer SUA, exclui-se gravidez com beta-hCG. (e) Leiomioma é a letra L de PALM; sangramento sem alteração estrutural cai em COEIN. (f) Sangramento pós-coito ou pós-menopausa nunca é considerado normal.',
      },
    ],
    fontes: [FONTE_CDC_IST, FONTE_MS_IST, FONTE_FIGO, FONTE_INCA],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- go-contracepcao-climaterio ---------- */
  {
    temaId: 'go-contracepcao-climaterio',
    titulo: 'Planejamento reprodutivo, contracepção e climatério',
    resumo:
      'A banca cobra os critérios de elegibilidade dos métodos contraceptivos (OMS), as contraindicações do estrogênio, a diferença entre contracepção de emergência e aborto, as regras da esterilização voluntária pela Lei 9.263/1996, e o manejo da menopausa e da terapia hormonal conforme a presença ou não de útero.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **planejamento reprodutivo** é um direito, e o SUS oferece os métodos reversíveis e a esterilização voluntária. A escolha do método deve considerar as **condições clínicas** da mulher e do casal, e o instrumento de referência é o **Critério Médico de Elegibilidade (MEC)** da OMS. Cada método recebe uma categoria para cada condição: **categoria 1**, sem restrição; **categoria 2**, as vantagens superam os riscos; **categoria 3**, os riscos superam as vantagens; **categoria 4**, risco inaceitável, com contraindicação.\n\nA **Lei 9.263/1996** regula o planejamento familiar e a esterilização voluntária. Para a laqueadura ou a vasectomia, exige-se capacidade civil plena, idade mínima de 21 anos ou pelo menos dois filhos vivos, prazo mínimo de **60 dias** entre a manifestação de vontade e o ato cirúrgico, e consentimento por escrito após orientação sobre riscos e métodos reversíveis. Não se considera válida a manifestação dada sob alteração do discernimento, como o efeito do álcool. A histerectomia e a ooforectomia **não** são métodos de esterilização para fins contraceptivos.\n\nA **contracepção de emergência** é diferente do aborto: ela impede a ovulação ou a fecundação, e não interrompe gestação já estabelecida. Pode ser feita com levonorgestrel, até 72 horas após a relação, ou com DIU de cobre, em até 5 dias.\n\nNo **climatério**, a **menopausa** é definida retrospectivamente, pela última menstruação seguida de 12 meses de amenorreia, em média por volta dos 51 anos. O diagnóstico é clínico, e o FSH isolado tem pouca utilidade nessa faixa etária.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Métodos contraceptivos: característica e pegadinha',
          colunas: ['Método', 'Característica', 'Pegadinha'],
          linhas: [
            ['DIU de cobre', 'Não hormonal, com efeito espermicida; dura até 10 anos', 'Aumenta o sangramento e a cólica menstrual; pode ser usado por nulíparas'],
            ['DIU de levonorgestrel (LNG-IUS)', 'Hormonal local, dura até 5 anos', 'Reduz o sangramento menstrual e costuma ser indicado para SUA'],
            ['Implante subdérmico (etonogestrel)', 'Hormonal, de longa duração, inserido no braço', 'Pode causar sangramento irregular; não depende de adesão diária'],
            ['Injetável trimestral (medroxiprogesterona)', 'Hormonal, aplicado a cada 3 meses', 'Causa perda de densidade óssea, por isso é cuidado em adolescentes e em mulheres com osteoporose'],
            ['Anticoncepcional oral combinado', 'Estrogênio e progestagênio', 'Contraindicado em enxaqueca com aura, em trombose prévia e em hipertensão não controlada'],
            ['Método da lactação e amenorreia (MELA)', 'Amamentação exclusiva, sem menstruação, até 6 meses pós-parto', 'Só vale se todos os critérios forem cumpridos; falha se houver mamada complementar'],
            ['Preservativos', 'Barreira', 'Único método com proteção contra ISTs, por isso é indicado junto com outro método'],
          ],
          nota: 'Confira as categorias de elegibilidade do MEC para cada condição clínica, porque as bancas costumam cobrar a categoria, e não só o método.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Contracepção de emergência:** levonorgestrel 1,5 mg até 72 horas após a relação; DIU de cobre em até 5 dias. Não é abortivo.',
          '**Esterilização:** laqueadura tubária e vasectomia são permitidas pela Lei 9.263/1996, com os requisitos de idade ou filhos e prazo de 60 dias. A esterilização pode ser feita na cesárea, desde que observados os requisitos.',
          '**Menopausa:** sintomas vasomotores (fogachos e sudorese noturna), atrofia urogenital e perda de densidade óssea. O tratamento é individualizado e começa com medidas não farmacológicas.',
          '**Terapia hormonal com útero:** estrogênio associado a **progestagênio**, para proteger o endométrio de hiperplasia e de câncer.',
          '**Terapia hormonal sem útero:** **estrogênio isolado**, porque não há endométrio a proteger.',
          '**Contraindicações absolutas à terapia hormonal:** câncer de mama, tromboembolismo venoso ou AVC prévio, sangramento genital não investigado e doença hepática ativa.',
          '**Osteoporose na pós-menopausa:** cálcio, vitamina D e exercício; a escolha de medicamentos específicos segue o protocolo vigente.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Terapia hormonal após histerectomia',
        enunciado:
          'Mulher de 50 anos, histerectomizada por miomatose há 2 anos, com fogachos intensos. Qual a terapia hormonal indicada?',
        resolucao:
          'Como não há útero, indica-se **estrogênio isolado**, sem progestagênio, porque não há endométrio a proteger. Se a paciente tivesse útero, a escolha seria estrogênio associado a progestagênio. Em qualquer caso, deve-se checar as contraindicações absolutas antes de iniciar.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) estrogênio isolado é indicado **só sem útero**. Com útero, sempre se associa progestagênio. (b) Contracepção de emergência **não é aborto**. (c) Laqueadura exige 60 dias entre a manifestação de vontade e o ato, e a histerectomia não é método de esterilização. (d) Enxaqueca com aura é contraindicação ao estrogênio. (e) O injetável trimestral causa perda de densidade óssea. (f) O preservativo é o único método com proteção contra ISTs. (g) A menopausa é definida depois de 12 meses de amenorreia.',
      },
    ],
    fontes: [FONTE_OMS_MEC, FONTE_LEI_9263, FONTE_SBM],
    atualizadoEm: ATUALIZADO,
  },
];
