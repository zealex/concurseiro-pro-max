import type { ResumoTema } from '../../../types';

/*
 * Resumos teóricos da disciplina Clínica Médica por sistemas (14 temas).
 * Público: médico generalista que presta Clínico Geral/ESF/Plantonista.
 * Conteúdo conferido com as diretrizes citadas em `fontes` (edição vigente de cada uma).
 */

const HOJE = '2026-12-02';

const FONTE_HAS_BR =
  'Sociedades Brasileiras de Cardiologia, Hipertensão e Nefrologia. Diretrizes Brasileiras de Hipertensão Arterial, 2020 (Arq Bras Cardiol, 2021).';
const FONTE_HAS_ESC = 'Williams B et al. 2018 ESC/ESH Guidelines for the management of arterial hypertension. Eur Heart J, 2018.';
const FONTE_DISLIP_BR =
  'Sociedade Brasileira de Cardiologia. Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose, 2017 (Arq Bras Cardiol, 2017).';
const FONTE_DISLIP_ESC = 'Mach F et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias. Eur Heart J, 2020.';
const FONTE_SBD = 'Sociedade Brasileira de Diabetes. Diretrizes da SBD (edição vigente).';
const FONTE_ADA = 'American Diabetes Association. Standards of Care in Diabetes (edição vigente).';
const FONTE_PCDT_DM2 = 'Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas do Diabetes Mellitus tipo 2 (edição vigente).';
const FONTE_IADPSG =
  'International Association of Diabetes and Pregnancy Study Groups (IADPSG). Critérios para o diagnóstico do diabetes na gestação, 2010.';
const FONTE_SBC_IC =
  'Sociedade Brasileira de Cardiologia. Diretriz Brasileira de Insuficiência Cardíaca Crônica e Aguda, 2021 (Arq Bras Cardiol, 2021).';
const FONTE_ESC_IC =
  'McDonagh TA et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. Eur Heart J, 2021.';
const FONTE_SBC_FA = 'Sociedade Brasileira de Cardiologia. Diretriz Brasileira de Fibrilação Atrial (edição vigente).';
const FONTE_ESC_FA =
  'Hindricks G et al. 2020 ESC Guidelines for the diagnosis and management of atrial fibrillation. Eur Heart J, 2021.';
const FONTE_SBC_DAC = 'Sociedade Brasileira de Cardiologia. Diretriz de Doença Arterial Coronariana Crônica (edição vigente).';
const FONTE_ESC_ENDO = 'Delgado V et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J, 2023.';
const FONTE_AHA_ENDO =
  'Wilson W et al. Prevention of viridans group streptococcal infective endocarditis: AHA scientific statement. Circulation, 2007.';
const FONTE_AHA_JONES =
  'Gewitz MH et al. Revision of the Jones Criteria for the diagnosis of acute rheumatic fever: AHA scientific statement. Circulation, 2015.';
const FONTE_AHA_KAWASAKI =
  'McCrindle BW et al. Diagnosis, treatment, and long-term management of Kawasaki disease: AHA scientific statement. Circulation, 2017.';
const FONTE_GINA = 'Global Initiative for Asthma (GINA). Global Strategy for Asthma Management and Prevention (edição vigente).';
const FONTE_GOLD =
  'Global Initiative for Chronic Obstructive Lung Disease (GOLD). Global Strategy for Prevention, Diagnosis and Management of COPD (edição vigente).';
const FONTE_SBPT = 'Sociedade Brasileira de Pneumologia e Tisiologia (SBPT). Diretrizes de asma e DPOC (edição vigente).';
const FONTE_ATS_CAP =
  'Metlay JP et al. Diagnosis and treatment of adults with community-acquired pneumonia: ATS/IDSA guideline. Am J Respir Crit Care Med, 2019.';
const FONTE_ESC_TEP =
  'Konstantinides SV et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J, 2020.';
const FONTE_MS_TB = 'Ministério da Saúde. Manual de Recomendações para o Controle da Tuberculose no Brasil (edição vigente).';
const FONTE_LIGHT = 'Light RW et al. Pleural effusions: the diagnostic separation of transudates and exudates. Ann Intern Med, 1972.';
const FONTE_KDIGO_DRC = 'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD. Kidney Int, 2024.';
const FONTE_KDIGO_LRA = 'KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl, 2012.';
const FONTE_KDIGO_PA = 'KDIGO 2021 Clinical Practice Guideline for the Management of Blood Pressure in CKD. Kidney Int, 2021.';
const FONTE_HIPONA = 'Spasovski G et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol, 2014.';
const FONTE_AASLD =
  'Biggins SW et al. Diagnosis, evaluation, and management of ascites, spontaneous bacterial peritonitis and hepatorenal syndrome: AASLD practice guidance. Hepatology, 2021.';
const FONTE_MAASTRICHT =
  'Malfertheiner P et al. Management of Helicobacter pylori infection: Maastricht VI/Florence Consensus Report. Gut, 2022.';
const FONTE_ATLANTA = 'Banks PA et al. Classification of acute pancreatitis: revised Atlanta classification. Gut, 2013.';
const FONTE_ECCO = 'Torres J et al. ECCO Guidelines on the Medical Management of Crohn’s Disease. J Crohns Colitis, 2020.';
const FONTE_BLATCHFORD =
  'Blatchford O et al. A risk score to predict need for treatment for upper-gastrointestinal haemorrhage. Lancet, 2000.';
const FONTE_ATA_HIPO = 'Jonklaas J et al. Guidelines for the treatment of hypothyroidism. Thyroid, 2014.';
const FONTE_ATA_NOD = 'Haugen BR et al. 2015 American Thyroid Association guidelines for adult nodules. Thyroid, 2016.';
const FONTE_ENDO_CUSH =
  'Nieman LK et al. Treatment of Cushing’s syndrome: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab, 2008.';
const FONTE_SBEM = 'Sociedade Brasileira de Endocrinologia e Metabologia (SBEM). Diretrizes de tireoide e osteoporose (edição vigente).';
const FONTE_ABESO = 'ABESO. Diretrizes Brasileiras de Obesidade (edição vigente).';
const FONTE_CFM_BARIA = 'Conselho Federal de Medicina. Resolução sobre cirurgia bariátrica (edição vigente).';
const FONTE_ICHD3 =
  'Headache Classification Committee of the IHS. The International Classification of Headache Disorders, 3rd edition. Cephalalgia, 2018.';
const FONTE_OTTAWA = 'Perry JJ et al. Clinical decision rules to rule out subarachnoid hemorrhage. JAMA, 2013.';
const FONTE_ILAE = 'Fisher RS et al. ILAE official report: a practical clinical definition of epilepsy. Epilepsia, 2014.';
const FONTE_ILAE_SE =
  'Trinka E et al. A definition and classification of status epilepticus: report of the ILAE Task Force. Epilepsia, 2015.';
const FONTE_AHA_AVC = 'Powers WJ et al. 2019 Guidelines for the early management of patients with acute ischemic stroke. Stroke, 2019.';
const FONTE_ABN = 'Academia Brasileira de Neurologia. Diretrizes de cefaleia, epilepsia e demências (edição vigente).';
const FONTE_OMS_PAL = 'OMS. Definição de cuidados paliativos e escada analgésica (edição vigente).';
const FONTE_OMS_ANEMIA = 'OMS. Haemoglobin concentrations for the diagnosis of anaemia (WHO/NMH/NHD/MNM/11.1), 2011.';
const FONTE_JC = 'The Joint Commission. Official “Do Not Use” List de abreviaturas perigosas (edição vigente).';
const FONTE_ISMP = 'ISMP. Lista de abreviaturas, siglas e símbolos de uso perigoso (edição vigente).';
const FONTE_ACCP = 'Holbrook A et al. Evidence-based management of anticoagulant therapy: ACCP guidelines. Chest, 2012.';
const FONTE_ASH_HIT =
  'Cuker A et al. American Society of Hematology 2018 guidelines for management of venous thrombosis: heparin-induced thrombocytopenia. Blood Adv, 2018.';
const FONTE_NICE_LBP = 'NICE. Low back pain and sciatica in over 16s: assessment and management (NG59).';
const FONTE_ACP_LBP =
  'Qaseem A et al. Noninvasive treatments for acute, subacute, and chronic low back pain: ACP clinical practice guideline. Ann Intern Med, 2017.';
const FONTE_ACR_OA =
  'Kolasinski SL et al. 2019 ACR/Arthritis Foundation guideline for the management of osteoarthritis of the hand, hip, and knee. Arthritis Care Res, 2020.';
const FONTE_OARSI =
  'Bannuru RR et al. OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis. Osteoarthritis Cartilage, 2019.';
const FONTE_EULAR_AR =
  'Aletaha D et al. 2010 Rheumatoid arthritis classification criteria: an American College of Rheumatology/EULAR collaborative initiative. Arthritis Rheum, 2010.';
const FONTE_EULAR_LES =
  'Aringer M et al. 2019 EULAR/ACR classification criteria for systemic lupus erythematosus. Arthritis Rheumatol, 2019.';
const FONTE_EULAR_LES_TRAT =
  'Fanouriakis A et al. 2019 update of the EULAR recommendations for the management of systemic lupus erythematosus. Ann Rheum Dis, 2019.';
const FONTE_ACR_GOTA = 'FitzGerald JD et al. 2020 American College of Rheumatology Guideline for the Management of Gout. Arthritis Care Res, 2020.';
const FONTE_ASAS =
  'Rudwaleit M et al. The development of Assessment of SpondyloArthritis international Society classification criteria for axial spondyloarthritis. Ann Rheum Dis, 2009.';
const FONTE_ACR_GCA = 'Maz M et al. 2021 American College of Rheumatology/Vasculitis Foundation guideline for giant cell arteritis. Arthritis Rheumatol, 2021.';
const FONTE_OMS_HANS = 'OMS. Guidelines for the diagnosis, treatment and prevention of leprosy, 2018.';
const FONTE_PCDT_HANS = 'Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas da Hanseníase (edição vigente).';
const FONTE_URTICARIA =
  'Zuberbier T et al. The international EAACI/GA2LEN/EDF/WAO guideline for the definition, classification, diagnosis, and management of urticaria. Allergy, 2022.';
const FONTE_SBD_DERM = 'Sociedade Brasileira de Dermatologia. Diretrizes e condutas em dermatologia (edição vigente).';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- cm-cardiometabolica ---------- */
  {
    temaId: 'cm-cardiometabolica',
    titulo: 'Hipertensão, dislipidemia e risco cardiovascular',
    resumo:
      'A banca cobra os limiares diagnósticos da HAS, a escolha da primeira linha (diurético, IECA ou BRA e bloqueador de canal de cálcio), as contraindicações (gravidez, tosse e angioedema), as causas secundárias, as metas do LDL-c e a lógica do risco cardiovascular.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **hipertensão arterial sistêmica (HAS)** é a elevação sustentada da pressão arterial, associada a risco aumentado de AVC, infarto, insuficiência cardíaca e doença renal. O diagnóstico exige medidas válidas, com técnica padronizada e confirmação em mais de uma ocasião. Pela diretriz brasileira vigente, o limiar no consultório é de **140 mmHg na sistólica e/ou 90 mmHg na diastólica**.\n\nQuando o consultório não basta, entram a **MAPA** (monitorização ambulatorial de 24 horas) e a **MRPA** (medida residencial). Elas identificam o **hipertenso do jaleco branco** (PA alta só no consultório) e o **hipertenso mascarado** (PA normal no consultório, mas alta fora dele), que tem risco cardiovascular maior do que o aparente. Os limiares da MAPA e da MRPA são mais baixos que os do consultório; os valores exatos estão na diretriz vigente.',
      },
      {
        tipo: 'texto',
        texto:
          'O tratamento combina **mudanças de estilo de vida** (redução de sal, atividade física, peso, álcool e tabagismo) com fármacos. As quatro classes de **primeira linha** são os **diuréticos tiazídicos**, os **inibidores da enzima conversora da angiotensina (IECA)**, os **bloqueadores do receptor de angiotensina II (BRA)** e os **bloqueadores dos canais de cálcio (BCC)**. O **betabloqueador não é de primeira linha** na HAS isolada: entra quando há outra indicação, como angina, pós-infarto, insuficiência cardíaca com fração de ejeção reduzida ou fibrilação atrial com resposta ventricular rápida.\n\nA meta geral é PA abaixo de 130/80 mmHg, adaptada à idade, à fragilidade e à tolerância. Quando a pressão continua acima da meta com **três fármacos em doses adequadas, incluindo um diurético**, o quadro é de **hipertensão resistente**. Antes de acrescentar uma quarta droga, investigam-se causas secundárias e a adesão ao tratamento.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Anti-hipertensivos: destaque e pegadinha',
          colunas: ['Classe', 'Indicação de destaque', 'Pegadinha'],
          linhas: [
            ['Diurético tiazídico', 'Primeira linha; idosos; HAS sistólica isolada', 'Hipocalemia, hiponatremia, hiperuricemia e hipercalcemia'],
            ['IECA', 'DM com albuminúria, DRC, insuficiência cardíaca, pós-infarto', 'Tosse seca e angioedema (acúmulo de bradicinina); fetotóxico'],
            ['BRA', 'Alternativa ao IECA, com a mesma proteção renal', 'Fetotóxico na gravidez; não causa tosse'],
            ['BCC di-hidropiridínico', 'Primeira linha; idosos; angina', 'Edema maleolar e taquicardia reflexa'],
            ['Betabloqueador', 'Angina, pós-infarto, IC com FEVE reduzida, FA com resposta rápida', 'Não é primeira linha na HAS isolada; evitar não seletivo em asma e DPOC'],
            ['Espironolactona', 'Hipertensão resistente; hiperaldosteronismo primário', 'Hipercalemia, sobretudo com IECA/BRA e DRC; ginecomastia'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Hiperaldosteronismo primário:** hipertensão, às vezes com hipocalemia. A triagem usa a relação aldosterona/renina; a espironolactona é o tratamento clínico, e o adenoma unilateral pode ser operado.',
          '**Feocromocitoma:** crises de cefaleia, sudorese e palpitação, com metanefrinas fracionadas elevadas. Antes de qualquer cirurgia, bloqueia-se o **alfa** e só depois o **beta**.',
          '**Estenose de artéria renal:** sopro abdominal, HAS de início jovem ou abrupta no idoso e piora da creatinina com IECA ou BRA.',
          '**Outras causas:** apneia obstrutiva do sono, AINEs, anticoncepcionais hormonais, cocaína, anfetaminas, síndrome de Cushing e coarctação da aorta (PA mais alta nos braços que nas pernas).',
          '**Crise hipertensiva:** é **emergência** quando há lesão aguda de órgão-alvo (exige redução controlada, em ambiente monitorado) e **urgência** quando não há lesão (redução gradual, geralmente por via oral).',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'A **dislipidemia aterogênica** (LDL-c elevado, triglicerídeos altos e HDL baixo) é um dos principais fatores modificáveis de risco. O alvo principal do tratamento é o **LDL-c**, e a meta é tanto mais baixa quanto maior o risco do paciente. O risco é estimado por escores como o SCORE2, de origem europeia, e pelo escore da diretriz brasileira. Diabetes, DRC, tabagismo, PA elevada e LDL-c muito alto aumentam esse risco. Em doença aterosclerótica estabelecida, o risco é muito alto e as metas são as mais baixas.\n\nO HDL-c não é tratado como alvo isolado. O cálculo do LDL-c pela fórmula de Friedewald é usado no dia a dia, desde que o triglicerídeo esteja abaixo de 400 mg/dL.',
      },
      {
        tipo: 'formula',
        formula: 'LDL-c = CT − HDL-c − (TG ÷ 5)',
        legenda: 'Fórmula de Friedewald, com amostra em jejum. Não se aplica com TG de 400 mg/dL ou mais; nesse caso, usa-se a dosagem direta.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Estatinas** são a base do tratamento. A intensidade (alta, moderada ou baixa) depende do risco e da meta de LDL-c, conforme a diretriz vigente.',
          '**Ezetimiba** é somada à estatina quando a meta não é atingida ou quando a estatina não é tolerada em dose plena.',
          '**Fibratos** são usados sobretudo na hipertrigliceridemia isolada. Triglicerídeos de **500 mg/dL ou mais** aumentam o risco de **pancreatite aguda** e pedem tratamento mais intenso.',
          '**Efeitos adversos das estatinas:** mialgia e elevação de CK e de transaminases. Com dor muscular intensa e CK muito alta, suspende-se a estatina e investiga-se rabdomiólise.',
          'Na gestação e na amamentação, as estatinas são suspensas, conforme a prática vigente.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Tosse com IECA',
        enunciado:
          'Mulher de 58 anos, hipertensa há seis anos, usa enalapril há seis meses e queixa-se de tosse seca persistente, sem febre. A PA é de 150 × 95 mmHg. Qual é a conduta mais adequada?',
        resolucao:
          'A tosse seca é o efeito adverso típico do IECA, causado pelo acúmulo de bradicinina. A conduta é **trocar o IECA por um BRA**, que não causa tosse e mantém a classe de primeira linha. Não se associam IECA e BRA ao mesmo tempo, pelo risco de hipercalemia e de lesão renal, e não se interrompe o tratamento anti-hipertensivo.',
      },
      {
        tipo: 'exemplo',
        titulo: 'LDL-c pela fórmula',
        enunciado:
          'Homem de 50 anos, em jejum, com colesterol total de 220 mg/dL, HDL-c de 40 mg/dL e triglicerídeos de 300 mg/dL. Qual é o LDL-c estimado pela fórmula de Friedewald?',
        resolucao:
          'LDL-c = 220 − 40 − (300 ÷ 5) = 220 − 40 − 60 = **120 mg/dL**. Como o triglicerídeo está abaixo de 400 mg/dL, a fórmula é válida.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) IECA e BRA são contraindicados na gravidez; (b) a tosse é do IECA, não do BRA; (c) betabloqueador não é primeira linha na HAS isolada; (d) hipertensão resistente exige três fármacos, incluindo diurético, e a exclusão de causas secundárias e de má adesão; (e) feocromocitoma: alfa antes do beta; (f) Friedewald não vale com triglicerídeo de 400 mg/dL ou mais; (g) triglicerídeo de 500 mg/dL ou mais é fator de risco para pancreatite.',
      },
    ],
    fontes: [FONTE_HAS_BR, FONTE_HAS_ESC, FONTE_DISLIP_BR, FONTE_DISLIP_ESC],
    atualizadoEm: HOJE,
  },

  /* ---------- cm-diabetes ---------- */
  {
    temaId: 'cm-diabetes',
    titulo: 'Diabetes mellitus: diagnóstico, tratamento e complicações',
    resumo:
      'A banca cobra os critérios diagnósticos (glicemia de jejum, HbA1c e TOTG), a metformina como primeira linha no DM2 e suas contraindicações, o papel dos iSGLT2 e dos agonistas GLP-1, a cetoacidose e o estado hiperosmolar, a hipoglicemia e o rastreamento das complicações crônicas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **diabetes mellitus** é um grupo de doenças caracterizadas por hiperglicemia crônica, decorrente de defeito na secreção de insulina, na sua ação ou em ambos. O **DM1** é, na maioria dos casos, autoimune, com deficiência absoluta de insulina e exigência de insulina desde o diagnóstico. O **DM2** é o mais comum: resulta de resistência à insulina e de falência progressiva da célula beta, e costuma surgir em adultos com excesso de peso.\n\nOs critérios diagnósticos são: **glicemia de jejum de 126 mg/dL ou mais**, **HbA1c de 6,5% ou mais**, **glicemia de 200 mg/dL ou mais duas horas após 75 g de glicose (TOTG)** ou glicemia casual de 200 mg/dL ou mais com sintomas clássicos. Na ausência de hiperglicemia inequívoca, exigem-se **dois resultados alterados**, da mesma amostra ou de amostras separadas. Entre a normalidade e o diabetes está o **pré-diabetes**: glicemia de jejum de 100 a 125 mg/dL, HbA1c de 5,7% a 6,4% ou TOTG de 140 a 199 mg/dL.',
      },
      {
        tipo: 'texto',
        texto:
          'No DM2, a **metformina** é a primeira linha, salvo contraindicação. Ela reduz a produção hepática de glicose e não causa hipoglicemia isolada. Não deve ser usada com **TFG abaixo de 30 mL/min/1,73 m²**, e a dose é reduzida na faixa de 30 a 45. Em uso prolongado, pode causar deficiência de vitamina B12.\n\nQuando a meta não é atingida, escolhem-se outras classes conforme o perfil do paciente. Os **iSGLT2** e os **agonistas do GLP-1** têm benefício cardiovascular e renal comprovado, e os iSGLT2 são indicados também na insuficiência cardíaca e na doença renal crônica. Os **iDPP-4** são neutros quanto à hipoglicemia, mas pouco potentes. As **sulfonilureias** e as **glinidas** causam hipoglicemia. A **meta geral** de HbA1c é inferior a 7%, mais frouxa em idosos frágeis (inferior a 8%).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Hipoglicemiantes: destaque e pegadinha',
          colunas: ['Classe', 'Destaque', 'Pegadinha'],
          linhas: [
            ['Metformina', 'Primeira linha no DM2; neutra quanto ao peso', 'Contraindicada com TFG abaixo de 30; suspensa em hipoperfusão e na cirurgia'],
            ['iSGLT2 (empagliflozina, dapagliflozina)', 'Proteção cardiovascular e renal; IC e DRC', 'Cetoacidose euglicêmica; infecção genital micótica; suspender antes de jejum e cirurgia'],
            ['Agonista GLP-1 (semaglutida, liraglutida)', 'Perda de peso; benefício cardiovascular', 'Contraindicado com carcinoma medular de tireoide pessoal ou familiar e NEM 2'],
            ['Sulfonilureia (gliclazida, glibenclamida)', 'Baixo custo; boa redução da HbA1c', 'Hipoglicemia, sobretudo em idosos e na DRC'],
            ['iDPP-4 (sitagliptina)', 'Baixo risco de hipoglicemia', 'Pouco potente; ajuste pela função renal'],
            ['Tiazolidinedionas (pioglitazona)', 'Atuam na resistência à insulina', 'Retenção hídrica; não usar em IC classes III e IV'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Retinopatia:** rastreio com retinografia ou fundoscopia desde o diagnóstico no DM2 e de forma periódica depois. Tratamento com laser ou anti-VEGF.',
          '**Nefropatia:** rastreio anual com relação albumina/creatinina urinária (RAC) e eGFR. Microalbuminúria é RAC de 30 a 299 mg/g; macroalbuminúria, 300 mg/g ou mais. Proteção com IECA ou BRA e, na DRC, iSGLT2.',
          '**Neuropatia periférica:** avaliação com monofilamento de 10 g e sensibilidade vibratória. A perda de sensibilidade protetora é o principal fator de risco para úlcera.',
          '**Pé diabético:** úlcera neuropática (plantar, sem isquemia) ou isquêmica (dor em repouso, pele fria, pulsos ausentes). A infecção pede desbridamento e antibiótico conforme a gravidade.',
          '**Hipoglicemia:** glicemia abaixo de 70 mg/dL é nível 1; abaixo de 54 mg/dL é nível 2 (grave). Com paciente consciente, dá-se 15 g de carboidrato de ação rápida e reavalia-se em 15 minutos (regra dos 15). Sem consciência, usa-se glucagon ou glicose IV.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'Nas **descompensações agudas**, a **cetoacidose diabética (CAD)** tem glicemia acima de 250 mg/dL, pH arterial abaixo de 7,30, bicarbonato abaixo de 18 mEq/L e cetonemia ou cetonúria. A conduta é reposição volêmica com soro fisiológico e **insulina regular em infusão contínua**, com potássio monitorado. O **estado hiperosmolar hiperglicêmico (HHS)** tem glicemia de 600 mg/dL ou mais, osmolaridade efetiva elevada e cetose ausente ou leve, com desidratação grave, mais comum no DM2 idoso.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Diagnóstico sem sintomas',
        enunciado:
          'Homem de 45 anos, com sobrepeso e sem sintomas. Glicemia de jejum de 132 mg/dL em dois dias diferentes. Qual é o diagnóstico?',
        resolucao:
          'Diabetes mellitus. Duas glicemias de jejum acima de 126 mg/dL, em dias diferentes, atendem aos critérios. Como o paciente não tem sintomas, basta a confirmação com duas alterações. O valor de 132 mg/dL não é pré-diabetes, que vai de 100 a 125 mg/dL.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Cetoacidose diabética',
        enunciado:
          'Jovem de 25 anos, com DM1, náusea, vômitos e respiração de Kussmaul. Glicemia de 380 mg/dL, pH arterial de 7,12, bicarbonato de 8 mEq/L e cetonas positivas. Qual é o diagnóstico e a primeira conduta?',
        resolucao:
          'Cetoacidose diabética grave. O primeiro passo é a **reposição volêmica com soro fisiológico**, seguida de **insulina regular em infusão contínua**. O potássio precisa ser dosado antes da insulina: se estiver abaixo de 3,3 mEq/L, a insulina é adiada e o potássio é reposto primeiro. O bicarbonato é reservado a situações extremas, como pH muito baixo, conforme a diretriz.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a HbA1c reflete a média glicêmica de 2 a 3 meses; (b) hipoglicemia é glicemia abaixo de 70 mg/dL, e grave abaixo de 54 mg/dL; (c) CAD exige pH abaixo de 7,30 e glicemia acima de 250 mg/dL, e HHS exige glicemia de 600 mg/dL ou mais; (d) no iSGLT2, a cetoacidose pode ocorrer com glicemia normal; (e) metformina é contraindicada com TFG abaixo de 30; (f) na gestação, insulina é o tratamento de escolha, e IECA, BRA, estatina e iSGLT2 são contraindicados; (g) o diabetes gestacional é rastreado com TOTG de 75 g entre 24 e 28 semanas; (h) pré-diabetes não é diabetes.',
      },
    ],
    fontes: [FONTE_SBD, FONTE_ADA, FONTE_PCDT_DM2, FONTE_IADPSG],
    atualizadoEm: HOJE,
  },

  /* ---------- cm-ic-arritmias ---------- */
  {
    temaId: 'cm-ic-arritmias',
    titulo: 'Insuficiência cardíaca, fibrilação atrial e arritmias',
    resumo:
      'A banca cobra a classificação da IC pela fração de ejeção, os quatro pilares do tratamento e os fármacos contraindicados, além da fibrilação atrial (CHA2DS2-VASc, escolha do anticoagulante e controle da frequência) e da conduta diante de taquicardia de QRS largo.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **insuficiência cardíaca (IC)** é síndrome clínica causada por disfunção cardíaca, com congestão ou baixo débito. A classificação atual usa a **fração de ejeção do ventrículo esquerdo (FEVE)**: **reduzida** (40% ou menos), **levemente reduzida** (41% a 49%), **preservada** (50% ou mais) e **melhorada** (IC com FEVE reduzida prévia que volta a mais de 40%, com aumento de pelo menos 10 pontos). O diagnóstico é clínico, com dispneia, ortopneia, dispneia paroxística noturna, edema e turgência jugular, e é confirmado pelo ecocardiograma. Quando o **BNP** ou o **NT-proBNP** estão normais, pelos valores de corte da diretriz, a IC fica pouco provável como causa da dispneia.',
      },
      {
        tipo: 'texto',
        texto:
          'No tratamento da IC com FEVE reduzida, há **quatro pilares**: **IECA, BRA ou sacubitril-valsartana**, **betabloqueadores** (carvedilol, bisoprolol ou succinato de metoprolol), **antagonistas da aldosterona** (espironolactona ou eplerenona) e **inibidores do SGLT2** (dapagliflozina ou empagliflozina). Eles são iniciados e titulados aos poucos, em conjunto, e não em sequência. Os **diuréticos de alça** controlam a congestão, mas não melhoram a sobrevida. Em descompensação aguda, não se inicia betabloqueador, e os AINEs devem ser evitados, pois retêm sal e água.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Fármacos que pioram ou exigem cuidado na IC',
          colunas: ['Fármaco', 'Efeito', 'Conduta'],
          linhas: [
            ['Verapamil e diltiazem', 'Depressão da contratilidade', 'Contraindicados na IC com FEVE reduzida'],
            ['AINEs', 'Retenção de sal e água; descompensação', 'Evitar; preferir analgésico seguro'],
            ['Digoxina', 'Controle da frequência e dos sintomas; sem ganho de sobrevida', 'Adjuvante, sobretudo com fibrilação atrial'],
            ['Sacubitril-valsartana', 'Substitui IECA ou BRA', 'Intervalo de 36 horas após a última dose de IECA'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **fibrilação atrial (FA)** é a arritmia sustentada mais comum. No ECG, não há ondas P e o intervalo RR é irregular. Pela duração, é **paroxística** (termina espontaneamente ou com intervenção em até 7 dias), **persistente** (mais de 7 dias), **persistente de longa duração** (mais de 1 ano) ou **permanente** (aceita, sem tentativa de reversão). O risco de AVC é estimado pelo escore **CHA2DS2-VASc** e o de sangramento pelo **HAS-BLED**, que aponta fatores corrigíveis, como PA descontrolada, álcool e uso de AINEs.',
      },
      {
        tipo: 'lista',
        itens: [
          '**CHA2DS2-VASc:** IC 1; HAS 1; DM 1; idade de 65 a 74 anos 1; idade de 75 anos ou mais 2; AVC, AIT ou tromboembolismo prévio 2; doença vascular 1; sexo feminino 1.',
          '**Indicação de anticoagulação:** homens com escore 2 ou mais e mulheres com escore 3 ou mais. Sexo feminino isolado (escore 1) não indica anticoagulação.',
          '**Escolha do anticoagulante:** DOAC são preferidos. A varfarina (INR alvo de 2 a 3) fica reservada para prótese valvar mecânica, estenose mitral moderada a grave e síndrome do anticorpo antifosfolípide de alto risco (triplo positivo).',
          '**Controle da frequência:** betabloqueador ou BCC não di-hidropiridínico quando a FEVE é preservada; digoxina ou amiodarona quando a FEVE é reduzida.',
          '**Cardioversão:** se a FA dura 48 horas ou mais, ou a duração é desconhecida, a anticoagulação precisa ser feita por 3 semanas antes e 4 semanas depois, ou o ecocardiograma transesofágico deve excluir trombo.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Anticoagulação na FA',
        enunciado:
          'Mulher de 68 anos, hipertensa e diabética, com FA persistente há 3 semanas. Não tem prótese valvar nem estenose mitral. Qual é a conduta?',
        resolucao:
          'CHA2DS2-VASc de 4: HAS (1), DM (1), idade de 65 a 74 anos (1) e sexo feminino (1). Como o limiar para mulheres é 3, a anticoagulação está indicada. Sem prótese mecânica e sem estenose mitral moderada a grave, o **DOAC é preferido** à varfarina.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Taquicardia de QRS largo',
        enunciado:
          'Homem de 60 anos, com cardiopatia isquêmica, em taquicardia regular de QRS largo, frequência de 180 bpm e PA de 90 × 60 mmHg, com rebaixamento do nível de consciência. Qual é a conduta?',
        resolucao:
          'Em taquicardia de QRS largo, presume-se **taquicardia ventricular** até prova em contrário. Como há instabilidade hemodinâmica, a conduta é **cardioversão elétrica sincronizada**. Se o paciente estivesse estável, a conduta seria antiarrítmica IV, como amiodarona, conforme a diretriz.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) BNP ou NT-proBNP normais tornam IC pouco provável, pelos cortes da diretriz; (b) betabloqueador não se inicia em descompensação; (c) verapamil e diltiazem são contraindicados na FEVE reduzida; (d) sexo feminino isolado tem escore 1 e não indica anticoagulação; (e) DOAC não se usa com prótese mecânica nem com estenose mitral moderada a grave; (f) QRS largo é taquicardia ventricular até prova em contrário; (g) torsades de pointes se trata com sulfato de magnésio IV; (h) a troca de IECA por sacubitril-valsartana exige intervalo de 36 horas.',
      },
    ],
    fontes: [FONTE_SBC_IC, FONTE_ESC_IC, FONTE_SBC_FA, FONTE_ESC_FA],
    atualizadoEm: HOJE,
  },
  /* ---------- cm-coronariopatia ---------- */
  {
    temaId: 'cm-coronariopatia',
    titulo: 'Doença coronariana crônica, valvopatias e endocardite',
    resumo:
      'A banca cobra o diagnóstico e o tratamento da angina estável, a semiologia das valvopatias (estenose e insuficiência aórtica, estenose e insuficiência mitral e prolapso), os critérios de Duke da endocardite, a profilaxia restrita e os critérios de Jones da febre reumática.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **doença arterial coronariana (DAC) crônica** resulta de placa aterosclerótica que reduz o fluxo para o miocárdio. Sua forma típica é a **angina estável**: dor ou desconforto retroesternal, opressivo, desencadeado por esforço ou emoção e aliviado pelo repouso ou pelo nitrato sublingual em minutos. A avaliação começa pela **probabilidade pré-teste**, estimada por idade, sexo e características da dor. Probabilidade intermediária leva a teste funcional ou de imagem, como teste ergométrico, cintilografia de perfusão, ecocardiograma de estresse ou angiotomografia de coronárias. Probabilidade alta ou sintomas refratários levam à cineangiocoronariografia.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Antiplaquetário:** AAS em dose baixa, geralmente de 75 a 100 mg/dia, para prevenção secundária.',
          '**Estatina de alta intensidade** e controle dos fatores de risco: PA, glicemia, tabagismo, peso e atividade física.',
          '**Antianginosos:** betabloqueador de base, nitrato (sublingual para alívio e de longa ação para prevenção) e BCC. O IECA é indicado quando há diabetes ou FEVE reduzida.',
          '**Revascularização** (angioplastia ou cirurgia) é indicada para lesões de alto risco ou angina refratária ao tratamento clínico, após avaliação especializada.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'As **valvopatias** são avaliadas pela ausculta, pela história natural e pelo ecocardiograma. A **estenose aórtica** é a mais comum em idosos, e sua tríade clássica é **síncope, angina e insuficiência cardíaca**. Na **insuficiência aórtica**, o sopro é diastólico e o pulso é em martelo d’água (Corrigan), com pressão de pulso ampla. Na **estenose mitral** de origem reumática, há sopro diastólico em ruflar no foco mitral, com estalido de abertura, e fibrilação atrial é frequente. Na **insuficiência mitral**, o sopro é holossistólico e irradia para a axila. No **prolapso mitral**, o achado clássico é um estalido mesossistólico seguido de sopro tardio.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Valvopatias: semiologia e pegadinha',
          colunas: ['Valvopatia', 'Achado auscultatório', 'Pegadinha'],
          linhas: [
            ['Estenose aórtica', 'Sistólico em crescendo-decrescendo, irradiado para as carótidas; B2 diminuída', 'Síncope, angina e IC; cirurgia ou implante transcateter quando sintomática'],
            ['Insuficiência aórtica', 'Diastólico, protodiastólico, em decrescendo', 'Pulso em martelo d’água e pressão de pulso ampla'],
            ['Estenose mitral', 'Diastólico em ruflar no foco mitral, com estalido de abertura', 'Associa-se à FA; anticoagulação com antagonista da vitamina K quando há FA'],
            ['Insuficiência mitral', 'Holossistólico, irradiado para a axila', 'Avaliar a gravidade pelo ecocardiograma, não pela intensidade do sopro'],
            ['Prolapso mitral', 'Estalido mesossistólico seguido de sopro tardio', 'Geralmente benigno; sem regurgitação significativa, não indica profilaxia de endocardite'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **endocardite infecciosa** é infecção de valva ou de endocárdio, geralmente por **Staphylococcus aureus** ou por estreptococos do grupo viridans. O diagnóstico usa os **critérios de Duke modificados**, que combinam critérios maiores (hemoculturas típicas e envolvimento endocárdico ao ecocardiograma) e menores (predisposição, febre e fenômenos vasculares ou imunológicos). O diagnóstico definitivo exige **dois critérios maiores**, ou **um maior e três menores**, ou **cinco menores**. Coletar hemoculturas em pelo menos duas amostras separadas, antes do antibiótico, é essencial.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Profilaxia** antes de procedimentos odontológicos com sangramento é indicada apenas em prótese valvar, endocardite prévia, cardiopatia congênita cianótica ou corrigida com material protético e transplante cardíaco com valvopatia. Usa-se dose única de amoxicilina, 30 a 60 minutos antes do procedimento.',
          '**Critérios de Jones** (febre reumática): maiores são cardite, poliartrite migratória, coreia, eritema marginado e nódulos subcutâneos; menores são artralgia, febre, PCR ou VHS elevadas e intervalo PR prolongado.',
          '**Diagnóstico da febre reumática:** exige evidência de infecção estreptocócica prévia (cultura, teste rápido ou antiestreptolisina elevada) mais dois critérios maiores, ou um maior e dois menores.',
          '**Doença de Kawasaki:** febre de 5 dias ou mais com pelo menos quatro de cinco critérios (conjuntivite não purulenta, exantema, alterações de lábios e mucosas, linfadenopatia cervical e alterações de mãos e pés). Tratamento com imunoglobulina IV e AAS, com seguimento para aneurismas coronarianos.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Angina estável',
        enunciado:
          'Homem de 65 anos, diabético e tabagista, com dor retroesternal aos esforços que melhora com o repouso. Qual é a melhor conduta inicial?',
        resolucao:
          'A probabilidade de DAC é intermediária a alta. A conduta inicial combina **AAS em dose baixa, estatina de alta intensidade e antianginoso**, com controle de fatores de risco. O teste funcional ou de imagem estratifica o risco quando a probabilidade é intermediária. A cineangiocoronariografia fica reservada para probabilidade alta ou sintomas refratários.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Estenose aórtica sintomática',
        enunciado:
          'Homem de 75 anos, com síncope aos esforços, dor torácica aos esforços e sopro sistólico rude em crescendo-decrescendo, irradiado para as carótidas, com B2 diminuída. Qual é o diagnóstico mais provável e a conduta?',
        resolucao:
          'Estenose aórtica sintomática, pela tríade de síncope, angina e sintomas de insuficiência cardíaca. O ecocardiograma confirma e quantifica a gravidade. Sintomática, a indicação é de troca valvar, por cirurgia ou implante transcateter, conforme a equipe. Vasodilatadores devem ser usados com muita cautela, porque a valva fixa o débito e a queda da pressão agrava o quadro.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) estenose aórtica: síncope, angina e IC; (b) insuficiência aórtica: sopro diastólico e pulso em martelo d’água; (c) estenose mitral: sopro diastólico em ruflar com estalido de abertura; (d) prolapso mitral sem regurgitação não pede profilaxia de endocardite, e sopro funcional também não; (e) Duke: dois maiores, ou um maior e três menores, ou cinco menores; (f) Jones: exige evidência de infecção estreptocócica prévia; (g) Kawasaki: IgIV e AAS, com risco de aneurisma coronariano.',
      },
    ],
    fontes: [FONTE_SBC_DAC, FONTE_ESC_ENDO, FONTE_AHA_ENDO, FONTE_AHA_JONES, FONTE_AHA_KAWASAKI],
    atualizadoEm: HOJE,
  },

  /* ---------- cm-respiratoria ---------- */
  {
    temaId: 'cm-respiratoria',
    titulo: 'Asma e DPOC',
    resumo:
      'A banca cobra o diagnóstico espirométrico da asma e da DPOC (VEF1/CVF após broncodilatador), o escalonamento da asma pelo GINA, com corticoide inalatório como base e LABA apenas associado, a classificação GOLD e os critérios de oxigenoterapia domiciliar, além das pegadinhas com betabloqueadores e corticoides.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **asma** é doença inflamatória crônica das vias aéreas, com sintomas variáveis (chiado, dispneia, tosse e aperto torácico) e limitação ao fluxo expiratório reversível. O diagnóstico se apoia na **variabilidade** dos sintomas e na **reversibilidade** da obstrução: a espirometria mostra aumento do **VEF1 de 12% ou mais e de 200 mL ou mais** após broncodilatador. Quando a espirometria é normal, a broncoprovocação com metacolina e a dosagem de FeNO ajudam. O controle é avaliado pelos sintomas e pelas crises nas últimas 4 semanas, classificando a asma em **controlada**, **parcialmente controlada** ou **não controlada**, e o tratamento é escalonado conforme esse controle.',
      },
      {
        tipo: 'texto',
        texto:
          'A base do tratamento de manutenção é o **corticoide inalatório (CI)**. A diretriz GINA recomenda, em adultos e adolescentes, a estratégia **MART**, com CI combinado a **formoterol em dose única**, usado na manutenção e como alívio, por reduzir exacerbações. O **SABA** isolado (salbutamol) é insuficiente e, quando usado com frequência, sinaliza mau controle. O **LABA isolado nunca é indicado** sem CI, por risco de agravamento da asma. Na crise, o pilar é o **SABA** em doses repetidas, associado a **corticoide sistêmico** precoce e a oxigênio quando há hipoxemia.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Asma: conduta e pegadinha',
          colunas: ['Situação', 'Conduta', 'Pegadinha'],
          linhas: [
            ['Asma leve, intermitente', 'SABA sob demanda ou CI-formoterol como alívio', 'SABA usado com frequência sinaliza mau controle'],
            ['Asma persistente', 'CI em dose baixa, com LABA associado se necessário', 'LABA isolado é contraindicado'],
            ['Asma e betabloqueador', 'Não seletivo é contraindicado; cardiosseletivo, com cautela', 'Pode provocar broncoespasmo grave'],
            ['Crise de asma', 'SABA repetido, corticoide oral precoce e oxigênio se hipoxemia', 'Não atrasar o corticoide sistêmico'],
            ['Asma e AAS ou AINEs', 'Parte dos pacientes tem broncoespasmo com esses fármacos', 'Testar antes de prescrever'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **DPOC** é doença inflamatória pulmonar com obstrução ao fluxo aéreo **não totalmente reversível**, associada principalmente ao **tabagismo** e à exposição à biomassa. O diagnóstico exige **VEF1/CVF menor que 0,70 após broncodilatador**, com sintomas compatíveis. A classificação GOLD estratifica a gravidade pelo VEF1 em percentual do previsto: **GOLD 1** (80% ou mais), **GOLD 2** (50% a 79%), **GOLD 3** (30% a 49%) e **GOLD 4** (abaixo de 30%). O risco é classificado nos grupos **A, B e E**, pelo número de exacerbações e pelos sintomas. A **cessação do tabagismo** é a intervenção mais importante em qualquer estágio.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Broncodilatadores de manutenção** são a base: LAMA ou LABA, e a combinação LAMA com LABA quando os sintomas persistem.',
          '**Corticoide inalatório** é associado ao LABA quando há exacerbações frequentes e eosinófilos de 300 células/µL ou mais, conforme o GOLD.',
          '**Oxigenoterapia domiciliar prolongada:** PaO2 de 55 mmHg ou menos, ou SatO2 de 88% ou menos, em repouso e estável; ou sinais de cor pulmonale ou policitemia.',
          '**Exacerbação:** broncodilatador de curta ação, corticoide oral (prednisona 40 mg ao dia por 5 dias, esquema do GOLD) e antibiótico quando há aumento do volume ou da purulência do escarro.',
          '**Vacinação:** influenza anual e pneumocócica, conforme o calendário vigente.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Estágio da DPOC',
        enunciado:
          'Homem de 60 anos, tabagista de 40 maços-ano, com tosse e dispneia aos esforços. Espirometria pós-broncodilatador: VEF1 de 45% do previsto e VEF1/CVF de 0,58. Qual é o diagnóstico e o estágio GOLD?',
        resolucao:
          'DPOC, pois o VEF1/CVF é menor que 0,70 após broncodilatador. Pelo VEF1 de 45% do previsto, o estágio é **GOLD 3 (grave)**. O grupo (A, B ou E) depende das exacerbações e dos sintomas, e orienta o tratamento.',
      },
      {
        tipo: 'exemplo',
        titulo: 'LABA isolado na asma',
        enunciado:
          'Mulher de 30 anos, com asma, em uso de salmeterol isolado, apresenta crise de broncoespasmo noturno. Qual é a conduta mais adequada?',
        resolucao:
          'O LABA isolado é contraindicado na asma, porque não trata a inflamação e pode agravar a doença. A conduta é substituí-lo por CI combinado a formoterol (estratégia MART) ou por CI associado a LABA, conforme o GINA. Deve-se também avaliar a técnica inalatória e a adesão.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) asma: aumento do VEF1 de 12% e de 200 mL após broncodilatador; (b) DPOC: VEF1/CVF abaixo de 0,70 após broncodilatador, nunca no pré-broncodilatador; (c) LABA isolado é contraindicado na asma; (d) betabloqueador não seletivo agrava broncoespasmo na asma e na DPOC; (e) corticoide oral na exacerbação de DPOC: prednisona 40 mg ao dia por 5 dias; (f) oxigênio domiciliar: PaO2 de 55 mmHg ou menos; (g) AAS e AINEs podem desencadear crise em parte dos asmáticos.',
      },
    ],
    fontes: [FONTE_GINA, FONTE_GOLD, FONTE_SBPT],
    atualizadoEm: HOJE,
  },

  /* ---------- cm-pneumonia-tb ---------- */
  {
    temaId: 'cm-pneumonia-tb',
    titulo: 'Pneumonias, tuberculose e tromboembolismo pulmonar',
    resumo:
      'A banca cobra o escore CURB-65 para decidir o local de tratamento na pneumonia, os critérios de Light e de empiema, o esquema RHZE e RH da tuberculose com as interações da rifampicina, e o algoritmo do TEP com escore de Wells, D-dímero e estratificação de risco pela instabilidade hemodinâmica.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **pneumonia adquirida na comunidade (PAC)** é infecção do parênquima pulmonar adquirida fora do hospital. Os sintomas são febre, tosse com ou sem escarro, dor pleurítica e dispneia, com consolidação ao exame físico e à radiografia. A decisão mais importante é o local de tratamento, e o escore **CURB-65** orienta. Ele soma um ponto para cada item: **confusão**; **ureia acima de 19 mg/dL** (7 mmol/L); **frequência respiratória de 30 irpm ou mais**; **PA sistólica abaixo de 90 mmHg ou diastólica de 60 mmHg ou menos**; e **idade de 65 anos ou mais**. Escore 0 ou 1 permite tratamento ambulatorial. Escore 2 indica internação ou avaliação hospitalar curta. Escore 3 ou mais caracteriza pneumonia grave, com avaliação de UTI.',
      },
      {
        tipo: 'texto',
        texto:
          'No ambulatório, o tratamento de escolha em adultos sem comorbidades graves é a **amoxicilina**, associada a macrolídeo quando indicado. Em alérgicos a penicilina, usam-se macrolídeo ou doxiciclina, conforme a diretriz. Em internação, associa-se um **betalactâmico** a um **macrolídeo** ou, nos casos selecionados, usa-se **quinolona respiratória**. A radiografia de controle não é rotina; é reservada para dúvida diagnóstica, para idosos com suspeita de neoplasia e para falha terapêutica.\n\nO **derrame pleural parapneumônico** é classificado pelos critérios de **Light**. É exsudato se houver pelo menos um destes: relação proteína do líquido/sérica acima de 0,5; relação LDH do líquido/sérica acima de 0,6; ou LDH do líquido acima de dois terços do limite superior do soro. O **empiema** é o derrame purulento, com pH abaixo de 7,2, glicose abaixo de 60 mg/dL ou LDH acima de 1.000 UI/L, e exige drenagem.',
      },
      {
        tipo: 'texto',
        texto:
          'A **tuberculose (TB)** é causada pelo Mycobacterium tuberculosis e transmitida por aerossóis. Considera-se **sintomático respiratório** quem tem tosse por 3 semanas ou mais, e essa pessoa deve fazer o teste molecular rápido (Xpert MTB/RIF) ou a baciloscopia com cultura do escarro. O tratamento da TB pulmonar sensível é **RHZE por 2 meses** (fase intensiva, com rifampicina, isoniazida, pirazinamida e etambutol), seguido de **RH por 4 meses** (fase de manutenção). A TB é doença de **notificação compulsória**, e o tratamento é supervisionado.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Efeitos e interações dos fármacos da TB',
          colunas: ['Fármaco', 'Efeito relevante', 'Conduta'],
          linhas: [
            ['Rifampicina', 'Induz enzimas hepáticas; urina, suor e lágrimas alaranjados', 'Reduz o efeito de anticoncepcional oral e da varfarina; orientar método adicional'],
            ['Isoniazida', 'Hepatotoxicidade e neuropatia periférica', 'Piridoxina (vitamina B6) para prevenir a neuropatia'],
            ['Pirazinamida', 'Hiperuricemia, artralgia e hepatotoxicidade', 'Monitorar função hepática e sintomas articulares'],
            ['Etambutol', 'Neurite óptica, com perda de acuidade e de visão de cores', 'Avaliar a visão antes e durante o uso'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'O **tromboembolismo pulmonar (TEP)** é obstrução de artérias pulmonares, geralmente por trombo originado em trombose venosa profunda. A probabilidade clínica é estimada pelo escore de **Wells**: mais de 4 pontos define TEP provável; 4 ou menos define improvável. Se a probabilidade é improvável, um **D-dímero negativo exclui** o TEP. Em pacientes acima de 50 anos, usa-se o D-dímero ajustado à idade. Se o D-dímero for positivo ou a probabilidade for provável, indica-se angiotomografia de artérias pulmonares.\n\nApós o diagnóstico, a estratificação de risco depende da **instabilidade hemodinâmica**. O TEP é de **alto risco** quando há choque ou PAS abaixo de 90 mmHg por 15 minutos ou mais. Em estabilidade, a troponina e a disfunção do ventrículo direito definem o risco intermediário.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Estratificação de risco do TEP',
          colunas: ['Risco', 'Critério', 'Conduta'],
          linhas: [
            ['Alto', 'Choque, ou PAS abaixo de 90 mmHg por 15 minutos ou mais', 'Reperfusão (trombólise ou embolectomia) em centro com recursos, com heparina'],
            ['Intermediário-alto', 'Estável, com disfunção do VD e troponina elevada', 'Anticoagulação e monitorização; reperfusão se houver piora'],
            ['Intermediário-baixo', 'Estável, com apenas uma das alterações (VD ou troponina)', 'Anticoagulação e observação'],
            ['Baixo', 'Estável, sem disfunção do VD e sem troponina elevada', 'Anticoagulação; alta precoce quando seguro'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'CURB-65',
        enunciado:
          'Homem de 72 anos, com febre, tosse e confusão mental recente. Frequência respiratória de 32 irpm, PA de 84 × 50 mmHg e ureia de 60 mg/dL. Qual é o escore CURB-65 e a conduta?',
        resolucao:
          'CURB-65 de 5: confusão (1), frequência respiratória de 30 irpm ou mais (1), PA sistólica abaixo de 90 mmHg (1), ureia acima de 19 mg/dL (1) e idade de 65 anos ou mais (1). Escore 4 ou mais indica pneumonia grave, com avaliação para UTI e antibioticoterapia de amplo espectro sem demora.',
      },
      {
        tipo: 'exemplo',
        titulo: 'TEP de alto risco',
        enunciado:
          'Mulher de 35 anos, no pós-operatório de cesariana, com dispneia súbita, taquicardia de 120 bpm e PA de 88 × 54 mmHg. Troponina elevada e disfunção do ventrículo direito ao ecocardiograma. Qual é a classificação de risco e a conduta?',
        resolucao:
          'TEP de **alto risco**, porque a PA sistólica está abaixo de 90 mmHg. Troponina e disfunção do VD caracterizariam risco intermediário, mas a hipotensão define o alto risco. A conduta é **reperfusão** (trombólise ou embolectomia) em centro com recursos, com anticoagulação por heparina não fracionada.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) CURB-65 de 0 ou 1 é manejo ambulatorial; a ureia de corte é 19 mg/dL (7 mmol/L); (b) empiema com pH abaixo de 7,2 exige drenagem; (c) Wells acima de 4 é TEP provável; (d) D-dímero negativo exclui TEP somente com Wells improvável; (e) TEP de alto risco é o de choque ou PAS abaixo de 90 mmHg por 15 minutos; (f) rifampicina reduz o efeito do anticoncepcional oral e da varfarina; (g) isoniazida exige piridoxina; (h) tosse por 3 semanas ou mais define sintomático respiratório.',
      },
    ],
    fontes: [FONTE_ATS_CAP, FONTE_LIGHT, FONTE_ESC_TEP, FONTE_MS_TB],
    atualizadoEm: HOJE,
  },
  /* ---------- cm-renal-gastro ---------- */
  {
    temaId: 'cm-renal-gastro',
    titulo: 'DRC, lesão renal aguda, eletrólitos e ácido-base',
    resumo:
      'A banca cobra a definição e os estágios da DRC pelo KDIGO, os critérios de lesão renal aguda e a investigação pré-renal com FENa e FEUreia, a conduta na hipercalemia (cálcio primeiro, porque protege o coração), a velocidade de correção da hiponatremia e a interpretação do ânion gap e da compensação ácido-base.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **doença renal crônica (DRC)** é definida por lesão renal ou por **TFG abaixo de 60 mL/min/1,73 m²** persistindo por **3 meses ou mais**. A TFG é estimada pela equação **CKD-EPI 2021**, que não usa fator racial. A DRC é classificada em estágios G1 a G5 pela TFG: G3a (45 a 59), G3b (30 a 44), G4 (15 a 29) e G5 (abaixo de 15). A albuminúria tem categorias A1 (abaixo de 30 mg/g), A2 (30 a 300 mg/g) e A3 (acima de 300 mg/g). A combinação dos dois define o risco. Para ajustar doses de medicamentos, usa-se o clearance de creatinina pela fórmula de **Cockcroft-Gault**, que é a referência das bulas.',
      },
      {
        tipo: 'texto',
        texto:
          'O tratamento da DRC retarda a progressão e reduz eventos cardiovasculares. Os pilares são o **controle pressórico** (PAS abaixo de 120 mmHg, quando tolerado, com medida padronizada), o **IECA ou BRA** na albuminúria e os **inibidores do SGLT2** (dapagliflozina ou empagliflozina), indicados a partir de TFG de 20 mL/min/1,73 m² mesmo sem diabetes. A DRC cursa com anemia, hiperfosfatemia, hiperparatireoidismo secundário e acidose metabólica, que precisam ser corrigidos. O encaminhamento ao nefrologista é indicado em G4 e G5, em albuminúria A3, em queda rápida da TFG e em suspeita de causa glomerular.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Indicações de diálise (mnemônico AEIOU)',
          colunas: ['Letra', 'Indicação', 'Observação'],
          linhas: [
            ['A', 'Acidose metabólica grave, refratária ao bicarbonato', 'Piora mesmo com correção clínica'],
            ['E', 'Hipercalemia grave e refratária', 'Após as medidas de emergência'],
            ['I', 'Intoxicação por substância dialisável', 'Metanol, etilenoglicol, salicilato, lítio'],
            ['O', 'Sobrecarga volêmica refratária a diurético', 'Inclui edema agudo de pulmão'],
            ['U', 'Uremia: pericardite ou encefalopatia urêmica', 'Quando não há outra causa'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **lesão renal aguda (LRA)** é queda abrupta da função renal. Pelos critérios KDIGO, ela existe quando há aumento da creatinina de **0,3 mg/dL ou mais em 48 horas**, ou de **1,5 vez ou mais** em relação ao basal em **7 dias**, ou **diurese abaixo de 0,5 mL/kg/h por 6 horas ou mais**. As causas são **pré-renais** (hipoperfusão, a mais comum e reversível com volume), **renais** (necrose tubular aguda, nefrite intersticial, glomerulopatias) e **pós-renais** (obstrução urinária). A distinção inicial usa a **FENa**: abaixo de 1% sugere pré-renal, e acima de 2% sugere necrose tubular. Com diurético em uso, a FENa fica distorcida, e a **FEUreia** abaixo de 35% é a melhor opção.',
      },
      {
        tipo: 'lista',
        itens: [
          '**ECG primeiro:** ondas T apiculadas, alargamento do QRS e bloqueios; em casos graves, padrão sinusoidal.',
          '**Gluconato de cálcio IV** estabiliza a membrana cardíaca. Não reduz o potássio, mas é a primeira medida quando há alteração no ECG.',
          '**Redução do potássio:** insulina regular com glicose e salbutamol inalatório; bicarbonato quando há acidose associada. Para eliminar o potássio, usam-se diuréticos de alça quando possível, resinas ou diálise.',
          '**Correção da hiponatremia:** avaliar osmolaridade e volemia. A elevação da natremia deve ser limitada, geralmente a 8 a 10 mEq/L em 24 horas, para evitar mielinólise pontina, que é o dano neurológico da correção excessiva.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Distúrbios ácido-base: leitura rápida',
          colunas: ['Distúrbio', 'Achado', 'Compensação ou pegadinha'],
          linhas: [
            ['Acidose metabólica', 'HCO3 baixo e pH baixo', 'Fórmula de Winter: PaCO2 esperada = 1,5 × HCO3 + 8 (± 2)'],
            ['Ânion gap aumentado', 'Lactato, cetoacidose, uremia, intoxicações', 'Mnemônico MUDPILES: metanol, uremia, cetoacidose, paraldeído, isoniazida, lactato, etilenoglicol, salicilatos'],
            ['Ânion gap normal', 'Diarreia, acidose tubular renal, excesso de solução salina', 'Acidose hiperclorêmica'],
            ['Alcalose metabólica', 'HCO3 alto', 'Cloreto urinário baixo no vômito; alto no uso de diuréticos'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Hipercalemia com alteração no ECG',
        enunciado:
          'Homem de 60 anos, com DRC G4, apresenta ondas T apiculadas no ECG e potássio de 7,2 mEq/L. Qual é a primeira conduta?',
        resolucao:
          'Hipercalemia com alteração eletrocardiográfica é emergência. A primeira medida é o **gluconato de cálcio IV**, para proteger o miocárdio. Em seguida, insulina regular com glicose e salbutamol inalatório, além de medidas para eliminar o potássio. O cálcio não reduz o potássio sérico, e essa é a pegadinha da questão.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Correção da hiponatremia',
        enunciado:
          'Mulher de 30 anos, com sódio de 118 mEq/L de início crônico e assintomática. Qual é o limite de elevação do sódio em 24 horas?',
        resolucao:
          'O limite é de cerca de **8 a 10 mEq/L em 24 horas**. Correção mais rápida que isso aumenta o risco de mielinólise pontina, mesmo quando o paciente parece melhorar. Como a hiponatremia é crônica, a correção deve ser lenta e monitorada.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a DRC exige 3 meses de alteração; (b) o CKD-EPI 2021 não usa raça, e o Cockcroft-Gault é o cálculo para doses; (c) FENa é inútil com diurético em uso, e a FEUreia a substitui; (d) hipercalemia: o cálcio protege o coração, mas não reduz o potássio; (e) correção de hiponatremia crônica acima de 8 a 10 mEq/L em 24 horas causa mielinólise pontina; (f) o ânion gap é Na − (Cl + HCO3), com valor normal de cerca de 8 a 12 mEq/L, conforme o laboratório; (g) iSGLT2 pode ser iniciado na DRC mesmo sem diabetes, a partir de TFG de 20.',
      },
    ],
    fontes: [FONTE_KDIGO_DRC, FONTE_KDIGO_LRA, FONTE_KDIGO_PA, FONTE_HIPONA],
    atualizadoEm: HOJE,
  },

  /* ---------- cm-gastro-hepato ---------- */
  {
    temaId: 'cm-gastro-hepato',
    titulo: 'Gastro e hepatologia: DRGE, cirrose, pancreatite, DII e HDA',
    resumo:
      'A banca cobra o teste terapêutico na DRGE e os sinais de alarme, a erradicação do H. pylori (com suspensão prévia de IBP e esquema quádruplo por 14 dias), os escores de Child-Pugh e as complicações da cirrose (ascite, PBE, encefalopatia e varizes), a pancreatite aguda pela lipase e pelas causas, a distinção entre Crohn e retocolite e o escore de Glasgow-Blatchford na HDA.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **doença do refluxo gastroesofágico (DRGE)** é o retorno do conteúdo gástrico ao esôfago, com pirose e regurgitação como sintomas típicos. Sem sinais de alarme, o diagnóstico é clínico, e o **teste terapêutico com inibidor de bomba de prótons (IBP)** por 4 a 8 semanas é a conduta. Os **sinais de alarme** indicam endoscopia digestiva alta: disfagia, odinofagia, perda de peso não intencional, vômitos persistentes, anemia, melena ou hematêmese, e sintomas novos em idade avançada. O esôfago de Barrett é complicação do refluxo crônico, com metaplasia intestinal.\n\nA **dispepsia** é dor ou desconforto epigástrico, funcional ou orgânica. Em adultos sem sinais de alarme, pesquisa-se o **Helicobacter pylori** por teste da urease, ureia marcada com C13 ou antígeno fecal. Quando positivo, faz-se a erradicação com **esquema quádruplo** (bismuto, tetraciclina, metronidazol e IBP) por **14 dias**. Antes do teste, o IBP é suspenso por 2 semanas e o antibiótico por 4 semanas, para evitar falso-negativo. Depois, confirma-se a erradicação.',
      },
      {
        tipo: 'texto',
        texto:
          'A **cirrose hepática** é o estágio final da fibrose, com hipertensão portal e disfunção hepática. Sua gravidade é estimada pelo **Child-Pugh**, que pontua bilirrubina, albumina, INR, ascite e encefalopatia, com 1 a 3 pontos por item. A soma define a classe: **A** (5 a 6 pontos), **B** (7 a 9) e **C** (10 a 15). O **MELD** estima a mortalidade e prioriza a fila do transplante, a partir de creatinina, bilirrubina e INR.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Ascite:** restrição de sódio a cerca de 2 g ao dia e diuréticos, com espironolactona associada a furosemida na proporção de 100 para 40. Na paracentese de grande volume, usa-se albumina, cerca de 6 a 8 g por litro retirado acima de 5 litros.',
          '**Peritonite bacteriana espontânea (PBE):** líquido ascítico com 250 polimorfonucleares/mm³ ou mais. Tratamento com cefalosporina de terceira geração, como ceftriaxona ou cefotaxima.',
          '**Encefalopatia hepática:** lactulose é a primeira linha; a rifaximina é adjuvante na recorrência. É preciso buscar precipitantes, como infecção, sangramento, hipocalemia, constipação e sedativos.',
          '**Varizes esofágicas:** profilaxia primária com betabloqueador não seletivo (propranolol ou carvedilol) nas varizes de médio e grande calibre. No sangramento, ligadura elástica, octreotida IV e antibiótico profilático.',
          '**Síndrome hepatorrenal:** lesão renal funcional na cirrose, tratada com albumina e vasoconstritor, como terlipressina ou noradrenalina.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'A **pancreatite aguda** é inflamação do pâncreas, com dor epigástrica em cinturão, irradiada para as costas, e **lipase acima de três vezes o limite superior** do normal. As principais causas são **litíase biliar** (a mais comum), **álcool**, **hipertrigliceridemia** (acima de 1.000 mg/dL), hipercalcemia, medicamentos e trauma. Pelos critérios de Atlanta revisados, a gravidade é leve, moderadamente grave ou grave, sendo grave quando há falência de órgão persistente por mais de 48 horas. A conduta inicial é **hidratação venosa precoce** com ringer lactato, analgesia e alimentação oral assim que a dor melhora. Na pancreatite biliar leve, a colecistectomia precoce é indicada, na mesma internação quando possível.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Doença de Crohn × retocolite ulcerativa',
          colunas: ['Característica', 'Doença de Crohn', 'Retocolite ulcerativa'],
          linhas: [
            ['Acometimento', 'Qualquer segmento, da boca ao ânus', 'Apenas cólon e reto, de forma contínua a partir do reto'],
            ['Padrão', 'Transmural e descontínuo, com lesões em salto', 'Restrito à mucosa e submucosa, contínuo'],
            ['Complicações', 'Fístulas, estenoses, abscessos, granulomas não caseosos', 'Megacólon tóxico; câncer colorretal em doença extensa de longa data'],
            ['Sintomas', 'Dor abdominal, diarreia, perda ponderal, fístulas perianais', 'Diarreia com sangue e muco, tenesmo e urgência'],
            ['Manutenção', 'Imunossupressores e anti-TNF', 'Mesalazina (5-ASA) nos casos leves; biológicos nos graves'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **hemorragia digestiva alta (HDA)** tem origem proximal ao ângulo de Treitz, com **melena** (fezes negras e pastosas), **hematêmese** ou enterorragia em casos graves. Antes da endoscopia, usa-se o escore de **Glasgow-Blatchford**: zero indica risco baixo, com possibilidade de alta ambulatorial. O **IBP IV** é iniciado antes da endoscopia, que é feita em até 24 horas após a estabilização. As causas mais comuns são úlcera péptica, varizes esofágicas, lesão de Mallory-Weiss e esofagite.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Classe de Child-Pugh',
        enunciado:
          'Homem de 58 anos, cirrótico, com ascite moderada, bilirrubina de 3,5 mg/dL, albumina de 2,6 g/dL, INR de 1,8 e encefalopatia grau 1 ou 2. Qual é a classe de Child-Pugh?',
        resolucao:
          'Bilirrubina acima de 3 (3 pontos), albumina abaixo de 2,8 (3), INR de 1,7 a 2,3 (2), ascite moderada (3) e encefalopatia grau 1 ou 2 (2). O total é de **13 pontos, classe C**, que tem o pior prognóstico e indica avaliação para transplante.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Pancreatite aguda biliar',
        enunciado:
          'Mulher de 40 anos, com dor epigástrica em cinturão irradiada para as costas, lipase de cinco vezes o limite superior e colelitíase à ultrassonografia. Qual é a causa mais provável e a conduta?',
        resolucao:
          'Pancreatite aguda biliar. A conduta é hidratação venosa precoce, analgesia e alimentação oral assim que tolerada. Como a forma é leve, a **colecistectomia precoce** é indicada, na mesma internação quando possível. A investigação do colédoco deve ser considerada se houver icterícia ou dilatação das vias biliares.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) sinal de alarme na DRGE exige endoscopia, não apenas IBP empírico; (b) H. pylori: IBP suspenso por 2 semanas e antibiótico por 4 semanas antes do teste; (c) esquema quádruplo por 14 dias; (d) Child-Pugh: A de 5 a 6 pontos, B de 7 a 9 e C de 10 a 15; (e) PBE: 250 polimorfonucleares/mm³ ou mais, com cefalosporina de terceira geração; (f) varizes: betabloqueador não seletivo; (g) hipertrigliceridemia de 1.000 mg/dL ou mais causa pancreatite; (h) Crohn tem fístula e estenose, e a retocolite é contínua a partir do reto; (i) melena indica sangramento digestivo alto na maioria dos casos.',
      },
    ],
    fontes: [FONTE_MAASTRICHT, FONTE_AASLD, FONTE_ATLANTA, FONTE_ECCO, FONTE_BLATCHFORD],
    atualizadoEm: HOJE,
  },

  /* ---------- cm-endocrino ---------- */
  {
    temaId: 'cm-endocrino',
    titulo: 'Tireoide, adrenal, osteoporose e obesidade',
    resumo:
      'A banca cobra o tratamento do hipotireoidismo (quando tratar o subclínico e como tomar a levotiroxina), o hipertireoidismo na gestação, a conduta no nódulo tireoidiano (PAAF a partir de 1 cm), a insuficiência adrenal e a síndrome de Cushing, a osteoporose pelo T-score e pela fratura por fragilidade e a obesidade com a indicação de cirurgia bariátrica.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A avaliação da tireoide começa pelo **TSH**, o melhor marcador de rastreio, seguido do T4 livre. No **hipotireoidismo primário**, o TSH está elevado e o T4 livre, baixo, e o tratamento é com **levotiroxina**, em dose individualizada. No **hipotireoidismo subclínico** (TSH elevado com T4 livre normal), o tratamento é indicado quando o TSH passa de 10 mUI/L, na presença de sintomas, na gestação ou no planejamento de gravidez. A levotiroxina é tomada em jejum, 30 a 60 minutos antes do café, e separada por cerca de 4 horas de cálcio, ferro e IBP, que reduzem a absorção.\n\nNo **hipertireoidismo**, o TSH está suprimido e o T4 livre, elevado. A causa mais comum é a **doença de Graves**, com TRAb ou TSI positivos, bócio difuso e oftalmopatia. Em tireotoxicose, a primeira escolha é o **metimazol**. No primeiro trimestre da gestação, prefere-se a **propiltiouracila**, pela teratogenicidade do metimazol. O **iodo radioativo** é contraindicado na gestação e na amamentação. O betabloqueador controla os sintomas adrenérgicos. A **tempestade tireotóxica** é emergência, com febre, taquicardia e alteração mental.',
      },
      {
        tipo: 'texto',
        texto:
          'O **nódulo tireoidiano** é avaliado pelo TSH. Se o TSH estiver suprimido, a cintilografia define se o nódulo é funcionante, sem indicação de punção. Se o TSH estiver normal ou elevado, faz-se ultrassonografia com classificação de risco e, para nódulos sólidos de **1 cm ou mais**, **punção aspirativa com agulha fina (PAAF)** com classificação citológica de Bethesda. O **carcinoma papilífero** é o mais comum. O **carcinoma medular**, que produz calcitonina, associa-se à NEM 2 e à mutação do gene RET.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Insuficiência adrenal e síndrome de Cushing',
          colunas: ['Quadro', 'Achados', 'Pegadinha'],
          linhas: [
            ['Insuficiência adrenal primária (Addison)', 'Hipotensão, hiperpigmentação, hiponatremia e hipercalemia; cortisol baixo e ACTH alto', 'A hiperpigmentação não ocorre na forma secundária'],
            ['Insuficiência adrenal secundária', 'Cortisol baixo com ACTH baixo ou normal; sem hiperpigmentação', 'Pode associar-se a outros déficits hipofisários'],
            ['Crise addisoniana', 'Choque, hipotensão, hipoglicemia, febre e vômitos', 'Hidrocortisona IV imediata, sem aguardar o diagnóstico'],
            ['Cushing ACTH-dependente', 'ACTH elevado; adenoma hipofisário ou tumor ectópico', 'Dexametasona em altas doses suprime na forma hipofisária, não na ectópica'],
            ['Cushing ACTH-independente', 'ACTH suprimido; adenoma adrenal ou uso de corticoide', 'A causa iatrogênica é a mais comum de Cushing'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Triagem do Cushing:** cortisol urinário livre de 24 horas, cortisol salivar noturno ou supressão com dexametasona 1 mg à noite. O ACTH define a origem da doença.',
          '**Feocromocitoma:** metanefrinas fracionadas, plasmáticas ou urinárias. Antes da cirurgia, bloqueia-se o alfa, e o beta só depois.',
          '**Hiperaldosteronismo primário:** relação aldosterona/renina elevada, com testes confirmatórios e depois a TC para definir a lateralização.',
          '**Osteoporose:** DXA com T-score de −2,5 ou menos define o diagnóstico; osteopenia é o T-score entre −1 e −2,5. A fratura por fragilidade, isto é, por queda da própria altura, define o diagnóstico mesmo sem densitometria. O FRAX estima o risco.',
          '**Tratamento da osteoporose:** cálcio, vitamina D e exercício, com antirreabsortivo; bisfosfonatos são a primeira linha, e denosumabe ou teriparatida são alternativas. O alendronato é tomado em jejum, com água, sem comer ou deitar por 30 minutos.',
          '**Glicocorticoide:** risco de osteoporose com prednisona de 2,5 mg ou mais ao dia por mais de 3 meses.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'A **obesidade** é doença crônica definida pelo **IMC de 30 kg/m² ou mais**; o IMC de 25 a 29,9 é sobrepeso. O tratamento combina dieta, atividade física, terapia comportamental e, quando indicado, fármacos como orlistate, liraglutida e semaglutida. A **cirurgia bariátrica** é indicada com IMC de **40 kg/m² ou mais**, ou de **35 kg/m² ou mais** com comorbidade, após falha do tratamento clínico, conforme as diretrizes e a resolução do CFM vigente.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Addison',
        enunciado:
          'Mulher de 35 anos, com fraqueza, hipotensão, hiperpigmentação de mucosas e pregas palmares, sódio de 128 mEq/L e potássio de 6,0 mEq/L. Qual é o diagnóstico e a conduta imediata?',
        resolucao:
          'Insuficiência adrenal primária (doença de Addison). A hiperpigmentação e a hipercalemia apontam para ACTH elevado. A conduta imediata é **hidrocortisona IV** com reposição volêmica, sem esperar a dosagem de cortisol e ACTH para iniciar o tratamento.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Hipotireoidismo subclínico',
        enunciado:
          'Homem de 52 anos, assintomático, com TSH de 15 mUI/L e T4 livre normal. Qual é a conduta?',
        resolucao:
          'Hipotireoidismo subclínico. Com TSH acima de 10 mUI/L, o tratamento com levotiroxina costuma ser indicado, mesmo sem sintomas. O TSH é reavaliado após algumas semanas de tratamento, e a dose é ajustada conforme a resposta.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) levotiroxina em jejum e separada de cálcio, ferro e IBP; (b) TSH suprimido com nódulo pede cintilografia, não PAAF; (c) nódulo sólido de 1 cm ou mais pede PAAF; (d) metimazol no primeiro trimestre é substituído pela propiltiouracila; (e) iodo radioativo é contraindicado na gestação; (f) Addison tem hiperpigmentação, hiponatremia e hipercalemia, e a forma secundária não tem hiperpigmentação; (g) a causa mais comum de Cushing é iatrogênica; (h) alendronato em jejum, com água e 30 minutos em pé; (i) bariátrica: IMC de 35 ou mais só com comorbidade, e de 40 ou mais sem ela; (j) agonista GLP-1 é contraindicado no carcinoma medular de tireoide.',
      },
    ],
    fontes: [FONTE_ATA_HIPO, FONTE_ATA_NOD, FONTE_ENDO_CUSH, FONTE_SBEM, FONTE_ABESO, FONTE_CFM_BARIA],
    atualizadoEm: HOJE,
  },
  /* ---------- cm-neuro ---------- */
  {
    temaId: 'cm-neuro',
    titulo: 'Neurologia clínica: cefaleia, tontura, epilepsia, AVC e demências',
    resumo:
      'A banca cobra os sinais de alarme da cefaleia (hemorragia subaracnóidea e meningite), o tratamento da migrânea e as contraindicações dos triptanos, o diagnóstico da VPPB e da vertigem central, a conduta na crise e no estado de mal epiléptico (benzodiazepínico primeiro), a janela do AVC isquêmico e as diferenças entre as demências, além dos princípios dos cuidados paliativos.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **cefaleia primária** (migrânea, tensional e em salvas) é a mais frequente e não tem lesão estrutural. A **migrânea** é unilateral, pulsátil, de intensidade moderada a forte, dura de 4 a 72 horas e se acompanha de náusea, fotofobia ou fonofobia. A **cefaleia tensional** é bilateral, em pressão, de intensidade leve a moderada, sem náusea. A **cefaleia em salvas** é unilateral, periorbitária, muito intensa, com lacrimejamento e congestão nasal, em crises de 15 a 180 minutos que se repetem em surtos.\n\nA **cefaleia secundária** tem causa identificável e exige atenção aos **sinais de alarme**: início súbito e explosivo (cefaleia “em trovoada”), pior cefaleia da vida, início após os 50 anos, sinais neurológicos focais, febre com rigidez de nuca, papiledema, gravidez ou trauma. O diagnóstico que não pode ser perdido é a **hemorragia subaracnóidea**: a TC de crânio sem contraste, feita nas primeiras 6 horas, tem alta sensibilidade. Se for normal e o quadro for compatível, segue-se com **punção lombar** (xantocromia) ou angiotomografia.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Tratamento agudo da migrânea:** AINEs, paracetamol e antieméticos (como a metoclopramida). Os **triptanos** são usados em crises moderadas a graves, sem contraindicação.',
          '**Triptanos são contraindicados** em doença coronariana, AVC prévio, HAS descontrolada e outras doenças cardiovasculares.',
          '**Profilaxia** para crises frequentes ou incapacitantes: propranolol, topiramato e amitriptilina. O valproato é teratogênico e deve ser evitado em mulheres em idade fértil.',
          '**Cefaleia em salvas:** oxigênio em alto fluxo e triptano subcutâneo ou intranasal na crise.',
          '**Cefaleia por uso excessivo de medicamentos:** analgésicos simples em 15 dias ou mais por mês, ou triptanos e opioides em 10 dias ou mais por mês.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          '**Tontura** é termo amplo. A **vertigem** é a sensação de movimento do ambiente ou de si mesmo, e pode ser periférica (labiríntica) ou central (tronco e cerebelo). A **VPPB** (vertigem posicional paroxística benigna) é a causa periférica mais comum: vertigem breve, de segundos a um minuto, desencadeada por mudanças de posição, com **nistagmo rotatório** à manobra de **Dix-Hallpike**, com latência e fatigabilidade. O tratamento é a **manobra de Epley**. A **doença de Ménière** combina vertigem episódica, zumbido, hipoacusia flutuante e plenitude auricular.\n\nA **vertigem central** tem sinais de alarme: disartria, diplopia, nistagmo vertical ou puro, ataxia de tronco e ausência de fatigabilidade. Esses achados exigem investigação de AVC posterior.',
      },
      {
        tipo: 'texto',
        texto:
          'A **epilepsia** é a condição de crises recorrentes e não provocadas. A definição prática exige **duas crises não provocadas com intervalo maior que 24 horas**. As crises são **focais**, com origem em um hemisfério, ou **generalizadas**, como a tônico-clônica, a de ausência e a mioclonia. Nas focais, a primeira linha inclui **carbamazepina, lamotrigina, levetiracetam ou oxcarbazepina**. Nas generalizadas, o **valproato** é a escolha clássica, com cautela em mulheres em idade fértil. **Carbamazepina, fenitoína e oxcarbazepina agravam as crises de ausência** e as mioclonias, e não devem ser usadas nesses casos.\n\nO **estado de mal epiléptico** é a crise com duração de **5 minutos ou mais**, ou crises repetidas sem recuperação entre elas. O primeiro passo é um **benzodiazepínico IV** (diazepam, midazolam ou lorazepam), antes de qualquer antiepiléptico de manutenção. Se a crise persistir, usam-se fenitoína, levetiracetam ou valproato IV, e, se refratária, anestesia geral em UTI.',
      },
      {
        tipo: 'texto',
        texto:
          'O **AVC isquêmico** responde pela maioria dos casos. A **escala NIHSS** quantifica o déficit neurológico. A **trombólise venosa** (alteplase ou tenecteplase) é indicada até **4,5 horas** do início dos sintomas, sem contraindicações. A **trombectomia mecânica** é indicada para oclusão de grande vaso, em casos selecionados, em até **24 horas**, com imagem de perfusão. Sem trombólise, o **AAS** é iniciado nas primeiras 24 a 48 horas. Na prevenção secundária, entram antiagregação, estatina, controle pressórico e, na fibrilação atrial, anticoagulação com DOAC.',
      },
      {
        tipo: 'texto',
        texto:
          'As **demências** são síndromes de declínio cognitivo que comprometem a função. A **doença de Alzheimer** é a mais comum, com amnésia episódica e progressão insidiosa. A **demência com corpos de Lewy** tem flutuação cognitiva, alucinações visuais recorrentes e parkinsonismo. A **demência frontotemporal** tem alteração do comportamento e da linguagem, com início mais precoce. A **demência vascular** progride em degraus, com déficits focais. Sempre se investigam as causas **reversíveis**: hipotireoidismo, deficiência de vitamina B12, depressão (pseudodemência), sífilis e hidrocefalia de pressão normal. O **MEEM** é a triagem de declínio cognitivo, e sua pontuação deve ser interpretada conforme a escolaridade.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Demências: achado marcante e pegadinha',
          colunas: ['Demência', 'Achado marcante', 'Pegadinha'],
          linhas: [
            ['Alzheimer', 'Amnésia episódica de início insidioso', 'Tratamento sintomático com inibidor da colinesterase (donepezila) e memantina'],
            ['Corpos de Lewy', 'Flutuação, alucinações visuais e parkinsonismo', 'Sensibilidade grave a antipsicóticos'],
            ['Frontotemporal', 'Desinibição, apatia ou afasia; início precoce', 'Memória pode estar preservada no início'],
            ['Vascular', 'Progressão em degraus, com déficits focais', 'Controle dos fatores de risco vasculares'],
            ['Hidrocefalia de pressão normal', 'Incontinência urinária, marcha alterada e demência', 'Tratável com derivação ventricular'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Cuidados paliativos** melhoram a qualidade de vida de quem tem doença que ameaça a vida. Atuam no controle de sintomas e no apoio à família, desde o diagnóstico, junto ao tratamento. Não se limitam à terminalidade.',
          '**Dor oncológica ou crônica:** escada analgésica da OMS, de não opioide a opioide fraco e forte, com adjuvantes, em dose regular e por horário.',
          '**Prognóstico funcional:** escalas como a PPS (Palliative Performance Scale) ajudam a orientar a conduta.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Cefaleia em trovoada',
        enunciado:
          'Mulher de 45 anos, com cefaleia de início súbito e explosivo durante o esforço, a pior da vida, e rigidez de nuca. A TC de crânio sem contraste, feita 3 horas após o início, mostra hiperdensidade nas cisternas basais. Qual é o diagnóstico e a conduta?',
        resolucao:
          'Hemorragia subaracnóidea. Cefaleia em trovoada, a pior da vida e rigidez de nuca, somadas à TC com sangue nas cisternas, fecham o diagnóstico. A conduta é internação em UTI ou neurocirurgia, controle pressórico e investigação do aneurisma por angiotomografia. Com TC normal dentro de 6 horas, a sequência seria a punção lombar.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Estado de mal epiléptico',
        enunciado:
          'Homem de 30 anos, com crise tônico-clônica que dura 8 minutos, sem recuperação entre as crises. Qual é o primeiro medicamento?',
        resolucao:
          'Estado de mal epiléptico, pois a crise passou de 5 minutos. O primeiro medicamento é um **benzodiazepínico IV** (diazepam, midazolam ou lorazepam), antes de qualquer antiepiléptico de manutenção. Se a crise persistir, usa-se fenitoína, levetiracetam ou valproato IV, com suporte ventilatório e monitorização.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) cefaleia em trovoada: TC até 6 horas e punção se a TC for negativa; (b) triptano é contraindicado em doença coronariana e em AVC prévio; (c) VPPB: Dix-Hallpike e manobra de Epley; vertigem central tem nistagmo vertical e disartria; (d) carbamazepina e fenitoína agravam as crises de ausência; (e) estado de mal: benzodiazepínico IV primeiro; (f) valproato é teratogênico; (g) trombólise no AVC isquêmico até 4,5 horas, e trombectomia em grandes vasos em casos selecionados até 24 horas; (h) Lewy: sensibilidade a antipsicóticos; (i) hidrocefalia de pressão normal tem tríade tratável; (j) cuidados paliativos não se resumem à terminalidade.',
      },
    ],
    fontes: [FONTE_ICHD3, FONTE_OTTAWA, FONTE_ILAE, FONTE_ILAE_SE, FONTE_AHA_AVC, FONTE_ABN, FONTE_OMS_PAL],
    atualizadoEm: HOJE,
  },

  /* ---------- cm-hemato ---------- */
  {
    temaId: 'cm-hemato',
    titulo: 'Anemias, coagulação, anticoagulação e prescrição segura',
    resumo:
      'A banca cobra a investigação da anemia pelo VCM, pela ferritina e pelo RDW (ferropenia × talassemia), os limiares de anemia da OMS, a trombocitopenia induzida por heparina, o antídoto de cada anticoagulante e as regras de prescrição segura, como a proibição da letra U.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **anemia** é definida pela OMS como hemoglobina abaixo de **13 g/dL** nos homens, **12 g/dL** nas mulheres não grávidas e **11 g/dL** nas gestantes. A investigação começa pelo **volume corpuscular médio (VCM)**. Anemia **microcítica** sugere ferropenia, talassemia ou doença crônica. Anemia **normocítica** sugere doença crônica, perda aguda ou insuficiência renal. Anemia **macrocítica** sugere deficiência de vitamina B12 ou de folato, álcool, hepatopatia ou fármacos.\n\nA **ferritina** é o melhor marcador de reserva de ferro: ferritina baixa confirma ferropenia. Na inflamação, a ferritina sobe e pode mascarar a ferropenia. O **RDW** elevado sugere ferropenia.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Microcitose: ferropenia × talassemia × doença crônica',
          colunas: ['Parâmetro', 'Ferropenia', 'Traço talassêmico', 'Doença crônica'],
          linhas: [
            ['VCM', 'Baixo', 'Baixo', 'Normal ou baixo'],
            ['Ferritina', 'Baixa', 'Normal ou alta', 'Normal ou alta'],
            ['Ferro sérico e saturação', 'Baixos', 'Normais', 'Baixos'],
            ['RDW', 'Elevado', 'Normal', 'Normal'],
            ['Índice de Mentzer (VCM ÷ hemácias)', 'Acima de 13', 'Abaixo de 13', 'Acima de 13'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Ferropenia:** sulfato ferroso por via oral, com investigação da causa da perda, sobretudo menstrual e digestiva. A ferritina é o exame-chave.',
          '**Deficiência de vitamina B12:** anemia macrocítica, neuropatia periférica e glossite. Repor só folato pode mascarar a anemia e agravar a neuropatia, por isso a B12 vem antes.',
          '**Anemia falciforme:** a crise vaso-oclusiva causa dor intensa e é tratada com hidratação e analgesia. A hidroxiureia reduz as crises. Há profilaxia com penicilina na infância e vacinação, incluindo pneumocócica e meningocócica.',
          '**Doença crônica:** ferritina normal ou alta, ferro baixo e capacidade de ligação baixa. O tratamento é o da doença de base.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'O **TTPa** avalia a via intrínseca e se altera com a heparina não fracionada e na hemofilia A e B. O **TP** (INR) avalia a via extrínseca e se altera com a varfarina, com deficiência dos fatores II, VII e X e com hepatopatia. Na anticoagulação oral, o **INR alvo é de 2 a 3** na maioria das indicações, como fibrilação atrial, TVP e TEP, e de 2,5 a 3,5 em prótese mecânica mitral.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Anticoagulantes: monitorização e antídoto',
          colunas: ['Fármaco', 'Monitorização', 'Antídoto'],
          linhas: [
            ['Heparina não fracionada', 'TTPa', 'Protamina'],
            ['Enoxaparina (HBPM)', 'Não é rotina', 'Protamina, de forma parcial'],
            ['Varfarina', 'INR', 'Vitamina K e complexo protrombínico'],
            ['Dabigatrana', 'Dosagem específica, quando necessária', 'Idarucizumabe'],
            ['Rivaroxabana, apixabana, edoxabana', 'Não é rotina', 'Andexanet alfa, conforme protocolo do serviço'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Trombocitopenia induzida por heparina (TIH):** queda de plaquetas de 50% ou mais, geralmente 5 a 10 dias após o início da heparina, com risco de trombose. Suspende-se **toda heparina**, inclusive a HBPM, e usa-se anticoagulante não heparínico, como argatrobana ou fondaparinux. A transfusão de plaquetas deve ser evitada, salvo sangramento grave.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'A **prescrição segura** reduz o erro de medicação, um dos principais eventos adversos evitáveis. Prescreve-se pelo **nome genérico**, com dose, via, frequência e indicação legíveis. Os **seis certos** da administração são paciente, medicamento, dose, via, horário e registro. A Joint Commission e o ISMP listam **abreviaturas perigosas**. A letra **U** pode ser lida como 0 ou 4 e deve ser escrita por extenso, como “unidade”. O **Q.D.** pode ser lido como QID, e a abreviatura **MS** pode significar morfina ou magnésio. Também não se escrevem zeros à direita, como “1.0 mg”, nem zeros à esquerda ausentes, como “.5 mg”.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Trombocitopenia induzida por heparina',
        enunciado:
          'Homem de 65 anos, em uso de heparina não fracionada há 7 dias para TVP, apresenta queda de plaquetas de 180.000 para 60.000/mm³ e nova trombose. Qual é o diagnóstico e a conduta?',
        resolucao:
          'Trombocitopenia induzida por heparina: queda de mais de 50% das plaquetas e trombose, após 5 a 10 dias de heparina. A conduta é **suspender toda heparina**, inclusive a HBPM, e iniciar anticoagulante não heparínico, como argatrobana ou fondaparinux. A transfusão de plaquetas deve ser evitada, por risco de trombose.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Ferropenia',
        enunciado:
          'Mulher de 28 anos, com anemia microcítica, VCM de 70 fL, RDW de 18% e ferritina de 8 ng/mL. Qual é o diagnóstico mais provável e o tratamento?',
        resolucao:
          'Ferropenia, confirmada pela ferritina baixa. O tratamento é com sulfato ferroso por via oral, e a investigação deve buscar a causa da perda, sobretudo menstrual ou digestiva. O RDW elevado reforça o diagnóstico e afasta o traço talassêmico.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) ferritina baixa é ferropenia, e na inflamação a ferritina sobe; (b) VCM baixo com RDW normal sugere talassemia; (c) folato isolado em anemia por B12 pode agravar a neuropatia; (d) TTPa avalia heparina e hemofilia; INR avalia varfarina e hepatopatia; (e) TIH: queda de 50% ou mais em 5 a 10 dias, com suspensão de toda heparina; (f) antídoto da varfarina é vitamina K e complexo protrombínico; da heparina, protamina; (g) letra U é proibida; (h) INR alvo de 2 a 3 na fibrilação atrial, na TVP e no TEP.',
      },
    ],
    fontes: [FONTE_OMS_ANEMIA, FONTE_ACCP, FONTE_ASH_HIT, FONTE_JC, FONTE_ISMP],
    atualizadoEm: HOJE,
  },

  /* ---------- cm-musculoesqueletico ---------- */
  {
    temaId: 'cm-musculoesqueletico',
    titulo: 'Lombalgia, ombro, joelho e osteoartrite',
    resumo:
      'A banca cobra os sinais de alarme da lombalgia e a síndrome da cauda equina (retenção urinária é emergência), a diferença entre a amplitude do manguito rotador e a do ombro congelado, os testes de lesão ligamentar do joelho e a distinção entre osteoartrite e artrite inflamatória pela rigidez matinal.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **lombalgia** é dor na região lombar e causa comum de incapacidade laboral. Em cerca de 90% dos casos é **inespecífica**, sem causa estrutural identificada, e melhora em semanas. O exame procura os **sinais de alarme**: idade menor que 20 ou maior que 50 anos com sintomas novos, história de câncer, perda de peso, febre, uso de corticoide ou imunossupressão, dor noturna que não cede, trauma e déficit neurológico progressivo. Esses sinais pedem investigação; sem eles, a radiografia de rotina não é indicada.\n\nA **ciática** é dor irradiada pelo trajeto do nervo ciático, geralmente por hérnia discal com compressão radicular (L5 ou S1). O teste de **Lasègue**, em que a perna estendida é elevada passivamente, reproduz a dor irradiada. A **síndrome da cauda equina** é emergência: compressão das raízes sacras, com **retenção urinária ou incontinência**, **anestesia em sela**, perda de força bilateral e perda de reflexos. Exige **ressonância magnética urgente** e descompressão cirúrgica.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Manter a atividade:** o repouso prolongado piora o prognóstico. O retorno precoce às atividades é a orientação.',
          '**Analgesia:** paracetamol e AINEs em curto prazo; relaxante muscular de curta duração, como a ciclobenzaprina, pode ser usado.',
          '**Opioides** não são de rotina na lombalgia aguda, e corticoide oral não traz benefício.',
          '**Fisioterapia e exercícios supervisionados**, com reavaliação em algumas semanas. Infiltração e cirurgia ficam para falha do tratamento ou déficit progressivo.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'No **ombro**, a **síndrome do manguito rotador** causa dor à elevação, com **arco doloroso** entre 60 e 120 graus de abdução. A amplitude **ativa** está reduzida, e a **passiva** costuma estar preservada. Os testes de Jobe (supraespinal), de Neer e de Hawkins são positivos. O **ombro congelado** (capsulite adesiva) tem **restrição tanto da amplitude ativa quanto da passiva**, sobretudo da rotação externa. É mais frequente em diabéticos e em mulheres entre 40 e 60 anos, e evolui em três fases: dor, rigidez e recuperação.\n\nNo **joelho**, as lesões mais cobradas são as ligamentares e as meniscais. O **teste de Lachman**, com o joelho a 20 ou 30 graus de flexão, é o mais sensível para o LCA, e a gaveta anterior é complementar. Os testes de **McMurray** e de **Apley** avaliam o menisco. A gaveta posterior avalia o LCP, e os estresses em valgo e em varo avaliam os colaterais. Derrame articular de instalação rápida após trauma sugere lesão ligamentar.',
      },
      {
        tipo: 'texto',
        texto:
          'A **osteoartrite (OA)** é doença degenerativa articular, com perda de cartilagem, osteófitos e remodelamento ósseo, sem inflamação sistêmica relevante. O diagnóstico é clínico, com radiografia de apoio quando necessário. A **rigidez matinal** dura menos de 30 minutos e piora com o uso. O tratamento começa pelo **exercício**, pela perda de peso e pela educação do paciente. Depois, entram o **paracetamol**, os **AINEs tópicos** (como o diclofenaco em gel), os AINEs orais em curto prazo e, em casos selecionados, a infiltração de corticoide. O ácido hialurônico tem evidência variável e é pouco recomendado nas diretrizes mais recentes.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Osteoartrite × artrite inflamatória',
          colunas: ['Achado', 'Osteoartrite', 'Artrite inflamatória (ex.: AR)'],
          linhas: [
            ['Rigidez matinal', 'Menos de 30 minutos', 'Mais de 1 hora'],
            ['Articulações', 'Assimétricas; interfalângicas distais (Heberden) e proximais (Bouchard), joelhos e quadris', 'Simétricas; pequenas articulações das mãos e punhos'],
            ['Melhora ou piora', 'Piora com o uso; melhora com o repouso', 'Piora com o repouso; melhora com o movimento'],
            ['Líquido sinovial', 'Viscoso, com poucas células', 'Inflamatório, com muitas células'],
            ['Laboratório', 'Normal', 'VHS e PCR elevadas; fator reumatoide ou anti-CCP positivos'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Lesão do LCA',
        enunciado:
          'Homem de 28 anos, jogador de futebol, com entorse de joelho seguida de derrame articular rápido e sensação de instabilidade. Qual teste é o mais sensível e qual é a conduta inicial?',
        resolucao:
          'O teste de **Lachman** é o mais sensível para lesão do LCA, e a gaveta anterior é complementar. O derrame rápido após trauma sugere lesão ligamentar. A conduta é confirmar com ressonância magnética e encaminhar ao ortopedista, já que a reconstrução é frequente em atletas.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Retenção urinária com lombalgia',
        enunciado:
          'Homem de 52 anos, com lombalgia e ciática há 2 semanas, que agora apresenta retenção urinária e dormência em sela. Qual é a conduta?',
        resolucao:
          'Síndrome da cauda equina, que é emergência. A conduta é **ressonância magnética de urgência** e encaminhamento ao neurocirurgião para descompressão, sem esperar a evolução do quadro. A analgesia não substitui a descompressão.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) lombalgia com retenção urinária é cauda equina, emergência; (b) lombalgia aguda sem sinais de alarme não pede radiografia de rotina; (c) repouso prolongado piora o prognóstico; (d) manguito rotador: amplitude ativa reduzida e passiva preservada; ombro congelado: ativa e passiva reduzidas; (e) Lachman é o teste mais sensível para o LCA; (f) osteoartrite tem rigidez de menos de 30 minutos, e a artrite reumatoide, de mais de 1 hora; (g) opioides não são de rotina na lombalgia aguda; (h) Heberden (interfalângicas distais) e Bouchard (interfalângicas proximais) são típicos da osteoartrite.',
      },
    ],
    fontes: [FONTE_NICE_LBP, FONTE_ACP_LBP, FONTE_ACR_OA, FONTE_OARSI],
    atualizadoEm: HOJE,
  },
  /* ---------- cm-reumato ---------- */
  {
    temaId: 'cm-reumato',
    titulo: 'Reumatologia: AR, LES, gota, espondiloartrites e vasculites',
    resumo:
      'A banca cobra os critérios de classificação da artrite reumatoide e o metotrexato como primeira linha, os autoanticorpos e a hidroxicloroquina no LES, a gota pela análise do cristal e pela conduta na crise, as espondiloartrites pelo critério ASAS e as vasculites típicas, como a doença de Kawasaki e a arterite de células gigantes.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **artrite reumatoide (AR)** é doença inflamatória sistêmica com poliartrite **simétrica** de pequenas articulações das mãos e dos pés, com **rigidez matinal de mais de 1 hora**. Os critérios EULAR/ACR 2010 somam pontos por envolvimento articular, sorologia (fator reumatoide e anti-CCP, este mais específico), reagentes de fase aguda e duração. A soma de **6 pontos ou mais, em 10**, classifica a doença. O diagnóstico precoce importa, porque o dano articular é rápido.\n\nO tratamento começa com **metotrexato**, o DMARD sintético convencional, associado a **ácido fólico**, com meta de remissão ou baixa atividade. Os **corticoides** são usados em ponte, em doses baixas e pelo menor tempo possível. Os **biológicos**, como os anti-TNF, entram após falha de DMARD convencional.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Metotrexato:** teratogênico, com risco de hepatotoxicidade, pneumonite e mielossupressão. É contraindicado na gravidez. O **TMP-SMX** aumenta a toxicidade do metotrexato.',
          '**Leflunomida:** também teratogênica; exige contracepção, e na suspensão pode ser usada colestiramina para eliminação.',
          '**Hidroxicloroquina:** exame oftalmológico periódico para rastreio de retinopatia, a partir de cerca de 5 anos de uso.',
          '**Biológicos:** antes de iniciar, rastreia-se tuberculose latente com teste tuberculínico ou IGRA.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'O **lúpus eritematoso sistêmico (LES)** é doença autoimune multissistêmica, mais comum em mulheres em idade reprodutiva. O **FAN** é o rastreio, com alta sensibilidade e baixa especificidade. Os anticorpos **anti-DNA de dupla fita** e **anti-Sm** são específicos. O anti-DNA se associa a nefrite e a atividade da doença. A queda de **C3 e C4** indica consumo e atividade. Os critérios de classificação (SLICC e EULAR/ACR 2019) exigem FAN positivo e somam critérios clínicos e imunológicos.\n\nO tratamento inclui **hidroxicloroquina para todos os pacientes**, que reduz surtos e melhora a sobrevida. Os **corticoides** são usados nas crises, e imunossupressores, como micofenolato, ciclofosfamida e belimumabe, nas formas graves. Os **anticorpos antifosfolípides** levam à síndrome do anticorpo antifosfolípide (SAF), com trombose e perdas fetais. O **anticoagulante lúpico** prolonga o TTPa e não se corrige com plasma misto.',
      },
      {
        tipo: 'texto',
        texto:
          'A **gota** é artropatia por **cristais de urato monossódico**, em hiperuricemia persistente. O ácido úrico acima de **6,8 mg/dL** é o ponto de saturação. A crise aguda é **monoarticular**, de início súbito, com dor intensa, calor, rubor e edema, e acomete com frequência o **primeiro metatarso** (podagra). O diagnóstico se confirma pela pesquisa de cristais no líquido sinovial, em que os cristais de urato têm **birrefringência negativa** ao microscópio de luz polarizada. O cristal de **pirofosfato de cálcio**, da condrocalcinose, tem birrefringência positiva.\n\nNa crise, usam-se **AINEs**, **colchicina em dose baixa** precoce ou **corticoide** oral ou intra-articular. O **redutor de urato** (alopurinol ou febuxostate) é tratado à parte: seu momento de início segue a diretriz vigente, com profilaxia das crises iniciais.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Fatores que elevam o ácido úrico:** AAS em dose baixa, diuréticos tiazídicos e de alça, ciclosporina e álcool.',
          '**Losartana e fenofibrato** são uricosúricos e podem ser escolhidos quando há hipertensão ou dislipidemia associadas.',
          '**Colchicina:** a diarreia é o efeito mais comum; há interação com claritromicina e inibidores potentes de CYP3A4.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'As **espondiloartrites** são doenças com inflamação de entesites e sacroileíte, muitas vezes associadas ao HLA-B27. A forma axial é a **espondilite anquilosante**, com **dor lombar inflamatória**: início insidioso em jovem, melhora com o exercício, piora com o repouso, rigidez matinal prolongada e dor que acorda o paciente na segunda metade da noite. Pelos critérios **ASAS** para a forma axial, há sacroileíte à imagem associada a pelo menos um critério clínico, ou HLA-B27 positivo com pelo menos dois critérios clínicos. A artrite psoriásica (psoríase, dactilite, unha pitada) e a artrite associada à doença inflamatória intestinal completam o grupo. O **AINE** é a primeira linha, e os anti-TNF ou anti-IL-17 entram quando há falha.',
      },
      {
        tipo: 'texto',
        texto:
          'As **vasculites** são inflamações dos vasos sanguíneos, classificadas pelo calibre. A **doença de Kawasaki** é a mais cobrada em crianças, geralmente menores de 5 anos. O diagnóstico exige febre de 5 dias ou mais com pelo menos quatro de cinco critérios: conjuntivite não purulenta, exantema, alterações de lábios e mucosas, linfadenopatia cervical e alterações das mãos e dos pés. O tratamento é com **imunoglobulina IV** e **AAS**, e o principal risco são os aneurismas coronarianos, que exigem ecocardiograma de seguimento.\n\nA **arterite de células gigantes** ocorre em maiores de 50 anos, com cefaleia nova, dor temporal, claudicação mandibular e risco de **cegueira** por neuropatia óptica isquêmica. Diante da suspeita, inicia-se **corticoide em dose alta imediatamente**, sem esperar a biópsia da artéria temporal, que ainda é positiva por algum tempo após o início do tratamento.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Vasculites: quem acomete e pegadinha',
          colunas: ['Vasculite', 'Quem acomete', 'Pegadinha'],
          linhas: [
            ['Kawasaki', 'Crianças, geralmente menores de 5 anos', 'IgIV e AAS; risco de aneurisma coronariano'],
            ['Arterite de células gigantes', 'Maiores de 50 anos', 'Corticoide imediato, antes da biópsia; risco de cegueira'],
            ['Granulomatose com poliangeíte', 'Adultos; c-ANCA dirigido à proteinase 3', 'Sinusite, pulmão e rim; exige imunossupressão'],
            ['Takayasu', 'Mulheres jovens; aorta e seus ramos', 'Ausência de pulsos e sopros; pode haver claudicação de membros'],
            ['Poliarterite nodosa', 'Adultos; sem ANCA; artérias de médio calibre', 'Pode estar associada à hepatite B'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'AR com poliartrite simétrica',
        enunciado:
          'Mulher de 45 anos, com poliartrite simétrica em MCF e IFP, rigidez matinal de 2 horas, VHS elevada e anti-CCP positivo. Qual é o tratamento de primeira linha?',
        resolucao:
          'Artrite reumatoide, com critérios EULAR/ACR 2010 atendidos. A primeira linha é o **metotrexato com ácido fólico**, com meta de remissão ou baixa atividade. O corticoide entra em ponte, e os biológicos ficam para falha. Como o metotrexato é teratogênico, a paciente precisa de contracepção eficaz e orientação antes de qualquer gravidez.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Crise de gota',
        enunciado:
          'Homem de 50 anos, com monoartrite do primeiro metatarso de início súbito. Na análise do líquido sinovial, os cristais em forma de agulha têm birrefringência negativa. Qual é o tratamento da crise?',
        resolucao:
          'Gota aguda. O tratamento da crise é com **AINE**, colchicina em dose baixa ou corticoide. O redutor de urato não trata a crise; seu início é programado depois dela, com profilaxia.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Suspeita de arterite de células gigantes',
        enunciado:
          'Mulher de 72 anos, com cefaleia temporal nova, claudicação mandibular, VHS elevada e queda de visão em um olho. Qual é a conduta imediata?',
        resolucao:
          'Suspeita de arterite de células gigantes, que é emergência oftalmológica pelo risco de cegueira. A conduta é iniciar **corticoide em dose alta imediatamente**. A biópsia da artéria temporal pode ser feita nos dias seguintes, pois continua útil mesmo após o início do tratamento.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) metotrexato é contraindicado na gravidez, e o TMP-SMX interage com ele; (b) critérios EULAR/ACR 2010 para AR: 6 pontos ou mais em 10; (c) LES: hidroxicloroquina para todos os pacientes; (d) anticoagulante lúpico prolonga o TTPa e não se corrige com plasma misto; (e) anti-Ro (SSA) se associa a bloqueio atrioventricular congênito; (f) gota: urato tem birrefringência negativa e pirofosfato, positiva; (g) AAS em dose baixa e diuréticos elevam o ácido úrico; (h) Kawasaki: IgIV e AAS, com risco de aneurisma coronariano; (i) arterite de células gigantes: corticoide imediato, antes da biópsia.',
      },
    ],
    fontes: [FONTE_EULAR_AR, FONTE_EULAR_LES, FONTE_EULAR_LES_TRAT, FONTE_ACR_GOTA, FONTE_ASAS, FONTE_AHA_KAWASAKI, FONTE_ACR_GCA],
    atualizadoEm: HOJE,
  },

  /* ---------- cm-dermato ---------- */
  {
    temaId: 'cm-dermato',
    titulo: 'Hanseníase e dermatoses comuns',
    resumo:
      'A banca cobra o diagnóstico da hanseníase pelos sinais cardinais, a classificação paucibacilar × multibacilar com a duração do tratamento (6 e 12 meses), as reações hansênicas e o exame de contatos, além das dermatoses mais frequentes na APS, como micoses, escabiose, herpes-zóster, impetigo, erisipela, urticária e psoríase.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **hanseníase** é infecção crônica causada pelo Mycobacterium leprae, com tropismo por pele e nervos periféricos. A transmissão se dá por gotículas, em contato prolongado com casos não tratados. O diagnóstico é **clínico**, pelos **sinais cardinais**: lesão de pele com alteração de sensibilidade (hipo ou anestesia), espessamento de nervo periférico com perda de função e **baciloscopia positiva** nos casos multibacilares. Basta um sinal cardinal para o diagnóstico, e a classificação orienta o tratamento.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Classificação e esquema terapêutico',
          colunas: ['Critério', 'Paucibacilar', 'Multibacilar'],
          linhas: [
            ['Lesões de pele', 'Até 5', 'Acima de 5'],
            ['Esquema', 'Rifampicina e dapsona', 'Rifampicina, dapsona e clofazimina'],
            ['Duração', '6 meses', '12 meses'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'As **reações hansênicas** são episódios inflamatórios agudos que podem ocorrer antes, durante ou depois do tratamento, e são urgências neurais. A **reação tipo 1 (reversa)** aumenta a inflamação das lesões e dos nervos, com **neurite** e risco de dano neural irreversível. Trata-se com **corticoide** em dose adequada e com urgência. A **reação tipo 2 (eritema nodoso hansênico)** tem nódulos eritematosos dolorosos, febre e mal-estar, e é tratada com **corticoide** ou **talidomida**, esta com restrições pela teratogenicidade. A reação tipo 2 ocorre sobretudo na forma multibacilar.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Exame de contatos:** todos os contatos intradomiciliares devem ser examinados, mesmo sem sintomas. Quimioprofilaxia e vacinação seguem o protocolo vigente.',
          '**Avaliação neural:** sensibilidade com monofilamento de 10 g (Semmes-Weinstein), sensibilidade térmica, dolorosa e tátil, e palpação dos troncos nervosos. O grau de incapacidade é 0, 1 ou 2, pela OMS.',
          '**Alta:** dada ao completar as doses do esquema, conforme o protocolo, sem exigir baciloscopia de controle de rotina.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Dermatoses comuns na APS: lesão típica e pegadinha',
          colunas: ['Dermatose', 'Lesão típica', 'Pegadinha'],
          linhas: [
            ['Pitiríase versicolor', 'Manchas hipo ou hipercrômicas com escamas finas no tronco', 'KOH com hifas e esporos; fluorescência amarelo-dourada na lâmpada de Wood'],
            ['Tinea corporis', 'Placa anular, com bordas ativas e centro mais claro', 'Corticoide tópico isolado pode mascarar a lesão; confirmar com KOH'],
            ['Escabiose', 'Pápulas e sulcos em espaços interdigitais e punhos; prurido intenso à noite', 'Tratar todos os contatos domiciliares ao mesmo tempo'],
            ['Herpes-zóster', 'Vesículas agrupadas, unilaterais, em dermátomo, com dor prévia', 'Zóster oftálmico (ramo V1) exige avaliação oftalmológica urgente'],
            ['Erisipela', 'Placa eritematosa, quente e elevada, com bordas bem delimitadas', 'Diferente da celulite, que tem limites mal definidos'],
            ['Psoríase', 'Placas eritematoescamosas, com escamas prateadas', 'Fenômeno de Koebner e sinal de Auspitz'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Escabiose:** permetrina a 5% tópica ou ivermectina oral, em todos os contatos domiciliares. O prurido pode persistir por semanas mesmo com o tratamento correto.',
          '**Herpes-zóster:** antiviral oral (aciclovir, valaciclovir ou famciclovir), idealmente nas primeiras 72 horas do início das vesículas.',
          '**Urticária:** lesões evanescentes de menos de 24 horas. A urticária aguda dura até 6 semanas; depois disso, é crônica e exige investigação. Anti-histamínico H1 de segunda geração é a primeira linha.',
          '**Impetigo:** crostas em “mel”, geralmente em crianças. Mupirocina tópica nas lesões localizadas; antibiótico oral quando há muitas lesões.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Paucibacilar',
        enunciado:
          'Homem de 40 anos, com três lesões hipocrômicas e anestésicas, sem espessamento de nervo e com baciloscopia negativa. Qual é a classificação e o esquema?',
        resolucao:
          'Hanseníase paucibacilar, pelo número de lesões (até 5) e pela baciloscopia negativa. O esquema é **rifampicina mensal supervisionada e dapsona diária, por 6 meses**. A avaliação neural e o grau de incapacidade fazem parte do acompanhamento.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Escabiose em família',
        enunciado:
          'Criança de 6 anos, com prurido intenso à noite e lesões em punhos e espaços interdigitais. O irmão tem sintomas semelhantes. Qual é o diagnóstico e a conduta?',
        resolucao:
          'Escabiose, pelo prurido noturno, pelas lesões em áreas típicas e pelo contato com sintomas semelhantes. A conduta é **permetrina a 5% ou ivermectina em todos os contatos domiciliares ao mesmo tempo**, com lavagem de roupas. O prurido pode persistir por semanas após o tratamento correto.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) basta um sinal cardinal para o diagnóstico de hanseníase; (b) paucibacilar: até 5 lesões e 6 meses; multibacilar: mais de 5 lesões e 12 meses; (c) reação tipo 1 é urgência com corticoide; (d) zóster oftálmico exige avaliação oftalmológica urgente; (e) corticoide tópico isolado pode mascarar tinea; (f) KOH e lâmpada de Wood para pitiríase versicolor; (g) escabiose: tratar todos os contatos; (h) urticária aguda dura até 6 semanas; (i) erisipela tem bordas bem delimitadas, e celulite, não.',
      },
    ],
    fontes: [FONTE_OMS_HANS, FONTE_PCDT_HANS, FONTE_URTICARIA, FONTE_SBD_DERM],
    atualizadoEm: HOJE,
  },
];
