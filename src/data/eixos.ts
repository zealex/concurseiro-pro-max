import type { Disciplina, Eixo, Tema } from './types';

/**
 * Mapa curricular: Eixo → Disciplina → Tema.
 * Os ids são estáveis e usados por plano, questões, revisões, pontos fracos e biblioteca.
 *
 * Recorte: o que o médico generalista (sem residência/RQE) precisa para os concursos que pode prestar —
 * Perito Médico Federal/INSS e peritos de RPPS, Perito Médico-Legista (Polícia Científica/IGP)
 * e Clínico Geral/ESF/Plantonista. Medicina do Trabalho entra como CONTEÚDO (saúde do trabalhador,
 * NRs e nexo cobrados na perícia), não como cargo — o cargo "Médico do Trabalho" exige especialização.
 */
export const DISCIPLINAS: Disciplina[] = [
  /* ============ PILAR A — PERÍCIA MÉDICA, PREVIDÊNCIA E SAÚDE DO TRABALHADOR ============ */
  {
    id: 'pericia-medica',
    eixo: 'pericia',
    nome: 'Perícia Médica (INSS, RPPS e servidor)',
    temas: [
      { id: 'pericia-conceitos', nome: 'Perícia médica: ato pericial, Res. CFM e ética do perito', refs: ['beneficios-incapacidade'] },
      { id: 'incapacidade-laboral', nome: 'Incapacidade laborativa (DID, DII, temporária × permanente)', refs: ['beneficios-incapacidade'] },
      { id: 'pericia-previdenciaria', nome: 'Benefícios por incapacidade e reabilitação profissional', refs: ['beneficios-incapacidade', 'lei-8213'] },
      { id: 'pericia-deficiencia-bpc', nome: 'BPC/LOAS e avaliação biopsicossocial da deficiência', refs: ['lei-8742', 'beneficios-incapacidade'] },
      { id: 'pericia-servidor', nome: 'Perícia do servidor público (Lei 8.112, junta médica, RPPS)', refs: ['lei-8112-saude'] },
      { id: 'nexo-causal', nome: 'Nexo causal, NTEP e CAT (Schilling, Res. CFM 2.183/2018)', refs: ['nexo-cat', 'decreto-3048'] },
      { id: 'pericia-saude-mental', nome: 'Perícia em saúde mental (transtornos mais periciados, simulação)' },
      { id: 'telepericia', nome: 'Telemedicina e teleperícia (Lei 14.510/2022)' },
    ],
  },
  {
    id: 'previdenciaria',
    eixo: 'pericia',
    nome: 'Legislação Previdenciária, Assistencial e Trabalhista',
    temas: [
      { id: 'seguridade', nome: 'Seguridade social (CF 194–204) e custeio (Lei 8.212/91)' },
      { id: 'lei8213', nome: 'Lei 8.213/91 — benefícios e acidente do trabalho', refs: ['lei-8213', 'beneficios-incapacidade'] },
      { id: 'dec3048-ntep', nome: 'Decreto 3.048/99 — Anexo II, NTEP, FAP', refs: ['decreto-3048', 'nexo-cat'] },
      { id: 'loas', nome: 'Lei 8.742/93 (LOAS), LBI e Decreto 6.214/2007', refs: ['lei-8742'] },
      { id: 'clt-sst', nome: 'CLT Arts. 154–201 e estabilidade acidentária', refs: ['clt-sst'] },
      { id: 'ldrt', nome: 'LDRT — Portaria GM/MS 1.999/2023' },
    ],
  },
  {
    id: 'nrs',
    eixo: 'pericia',
    nome: 'Normas Regulamentadoras essenciais',
    temas: [
      { id: 'nr01', nome: 'NR-01 — GRO/PGR e riscos psicossociais', refs: ['nr-01', 'nr-prazos'] },
      { id: 'nr04', nome: 'NR-04 — SESMT', refs: ['nr-04'] },
      { id: 'nr05', nome: 'NR-05 — CIPA (acidentes e assédio)', refs: ['nr-05', 'nr-prazos'] },
      { id: 'nr06', nome: 'NR-06 — EPI', refs: ['nr-06'] },
      { id: 'nr07', nome: 'NR-07 — PCMSO e exames ocupacionais', refs: ['nr-07', 'nr-prazos', 'ibe'] },
      { id: 'nr09', nome: 'NR-09 — Agentes físicos, químicos e biológicos', refs: ['nr-09'] },
      { id: 'nr15', nome: 'NR-15 — Insalubridade', refs: ['nr-15', 'nr-prazos'] },
      { id: 'nr16', nome: 'NR-16 — Periculosidade', refs: ['nr-16'] },
      { id: 'nr17', nome: 'NR-17 — Ergonomia', refs: ['nr-17'] },
      { id: 'nr32', nome: 'NR-32 — Serviços de saúde', refs: ['nr-32'] },
    ],
  },
  {
    id: 'clinica-ocupacional',
    eixo: 'pericia',
    nome: 'Doenças Relacionadas ao Trabalho',
    temas: [
      { id: 'pneumoconioses', nome: 'Pneumoconioses (silicose, asbestose, PTC)' },
      { id: 'pair', nome: 'PAIR e audiometria ocupacional', refs: ['nr-07'] },
      { id: 'ler-dort', nome: 'LER/DORT' },
      { id: 'dermatoses', nome: 'Dermatoses ocupacionais' },
      { id: 'cancer-ocupacional', nome: 'Câncer relacionado ao trabalho' },
      { id: 'saude-mental-trabalho', nome: 'Burnout, assédio e transtornos mentais relacionados ao trabalho' },
    ],
  },
  {
    id: 'toxicologia',
    eixo: 'pericia',
    nome: 'Toxicologia Ocupacional',
    temas: [
      { id: 'tox-metais', nome: 'Metais (chumbo, mercúrio, cádmio, cromo, manganês)', refs: ['ibe'] },
      { id: 'tox-solventes', nome: 'Solventes (benzeno, tolueno, xileno, n-hexano)', refs: ['ibe'] },
      { id: 'tox-agrotoxicos', nome: 'Agrotóxicos (organofosforados, carbamatos, paraquat)', refs: ['ibe'] },
      { id: 'tox-gases', nome: 'Gases e asfixiantes (CO, cianeto)', refs: ['ibe'] },
      { id: 'ibe', nome: 'Indicadores biológicos (NR-07 Anexo I)', refs: ['ibe'] },
    ],
  },

  /* ===================== PILAR B — MEDICINA LEGAL ===================== */
  {
    id: 'ml-geral',
    eixo: 'legal',
    nome: 'Medicina Legal — Fundamentos',
    temas: [
      { id: 'intro-ml', nome: 'Perícia e peritos' },
      { id: 'documentos-ml', nome: 'Documentos médico-legais' },
      { id: 'etica-pericia', nome: 'Ética pericial e sigilo' },
    ],
  },
  {
    id: 'traumatologia',
    eixo: 'legal',
    nome: 'Traumatologia Forense',
    temas: [
      { id: 'trauma-mecanica', nome: 'Energias mecânicas (instrumentos)', refs: ['lesao-corporal'] },
      { id: 'paf', nome: 'Projéteis de arma de fogo', refs: ['paf'] },
      { id: 'energias-fisicas', nome: 'Energias físicas (temperatura, eletricidade, pressão)' },
      { id: 'energias-quimicas', nome: 'Energias químicas (cáusticos e venenos)' },
    ],
  },
  {
    id: 'tanatologia',
    eixo: 'legal',
    nome: 'Tanatologia Forense',
    temas: [
      { id: 'tanato-fenomenos', nome: 'Fenômenos cadavéricos', refs: ['cronotanatognose'] },
      { id: 'cronotanatognose', nome: 'Cronotanatognose', refs: ['cronotanatognose'] },
      { id: 'declaracao-obito', nome: 'Declaração de Óbito e necropsia' },
    ],
  },
  {
    id: 'asfixiologia',
    eixo: 'legal',
    nome: 'Asfixiologia Forense',
    temas: [
      { id: 'asfixias-constricao', nome: 'Enforcamento, estrangulamento, esganadura', refs: ['asfixias'] },
      { id: 'afogamento', nome: 'Afogamento', refs: ['asfixias'] },
      { id: 'sufocacao', nome: 'Sufocação, soterramento, confinamento', refs: ['asfixias'] },
    ],
  },
  {
    id: 'sexologia',
    eixo: 'legal',
    nome: 'Sexologia Forense',
    temas: [
      { id: 'crimes-sexuais', nome: 'Crimes contra a dignidade sexual' },
      { id: 'himenologia', nome: 'Himenologia e conjunção carnal' },
      { id: 'gravidez-parto', nome: 'Gravidez, parto e puerpério' },
      { id: 'aborto-infanticidio', nome: 'Aborto e infanticídio' },
    ],
  },
  {
    id: 'antropologia',
    eixo: 'legal',
    nome: 'Antropologia Forense',
    temas: [{ id: 'identificacao', nome: 'Identidade e identificação' }],
  },
  {
    id: 'psicopatologia',
    eixo: 'legal',
    nome: 'Psicopatologia e Toxicologia Forense',
    temas: [
      { id: 'imputabilidade', nome: 'Imputabilidade (CP 26–28)' },
      { id: 'transtornos-mentais-forense', nome: 'Transtornos mentais e capacidade civil' },
      { id: 'embriaguez', nome: 'Embriaguez e drogas de abuso' },
    ],
  },
  {
    id: 'direito-penal-processual',
    eixo: 'legal',
    nome: 'Direito Penal e Processual Penal aplicados',
    temas: [
      { id: 'cpp-pericias', nome: 'CPP Arts. 158–184 — perícias', refs: ['cpp-158-184'] },
      { id: 'cadeia-custodia', nome: 'Cadeia de custódia (Lei 13.964/19)', refs: ['cpp-158-184'] },
      { id: 'cp-crimes-vida', nome: 'CP Arts. 121–128 — crimes contra a vida', refs: ['cp-121-129'] },
      { id: 'cp-lesao-corporal', nome: 'CP Art. 129 — lesão corporal', refs: ['cp-121-129', 'lesao-corporal'] },
    ],
  },
  {
    id: 'criminalistica',
    eixo: 'legal',
    nome: 'Noções de Criminalística',
    trilhas: ['generalista', 'legista'],
    temas: [
      { id: 'crim-local', nome: 'Local de crime: isolamento, preservação e levantamento' },
      { id: 'crim-vestigios', nome: 'Vestígios, evidências e indícios' },
      { id: 'crim-balistica', nome: 'Balística forense' },
      { id: 'crim-papiloscopia', nome: 'Papiloscopia e identificação humana' },
      { id: 'crim-genetica', nome: 'Genética forense e DNA' },
    ],
  },

  /* ===================== PILAR C — CLÍNICA MÉDICA E URGÊNCIA =====================
   * Temas refinados pela incidência nas provas de Clínico Geral/ESF/Plantonista (docs/incidencia-medicina.md).
   * Os ids antigos continuam (o plano e o progresso dependem deles), com o escopo estreitado.
   */
  {
    id: 'clinica-medica',
    eixo: 'clinica',
    nome: 'Clínica Médica por sistemas',
    temas: [
      { id: 'cm-cardiometabolica', nome: 'Hipertensão arterial, dislipidemia e risco cardiovascular' },
      { id: 'cm-diabetes', nome: 'Diabetes mellitus: diagnóstico, tratamento e complicações crônicas' },
      { id: 'cm-ic-arritmias', nome: 'Insuficiência cardíaca, fibrilação atrial e outras arritmias' },
      { id: 'cm-coronariopatia', nome: 'Doença coronariana crônica, valvopatias e endocardite' },
      { id: 'cm-respiratoria', nome: 'Asma, DPOC e outras doenças pulmonares crônicas' },
      { id: 'cm-pneumonia-tb', nome: 'Pneumonias, tuberculose e tromboembolismo pulmonar' },
      { id: 'cm-renal-gastro', nome: 'Nefrologia: DRC, lesão renal aguda, eletrólitos e ácido-base' },
      { id: 'cm-gastro-hepato', nome: 'Gastro e hepatologia: DRGE, dispepsia, cirrose, pancreatite, DII e HDA' },
      { id: 'cm-endocrino', nome: 'Tireoide, adrenal, osteoporose e obesidade' },
      { id: 'cm-neuro', nome: 'Cefaleia, tontura, epilepsia, AVC, demências e cuidados paliativos' },
      { id: 'cm-hemato', nome: 'Anemias, coagulação, anticoagulação e prescrição segura' },
      { id: 'cm-musculoesqueletico', nome: 'Ortopedia ambulatorial: lombalgia, ombro, joelho e osteoartrite' },
      { id: 'cm-reumato', nome: 'Reumatologia: artrite reumatoide, LES, gota, espondiloartrites e vasculites' },
      { id: 'cm-dermato', nome: 'Hanseníase e dermatoses comuns' },
    ],
  },
  {
    id: 'infectologia',
    eixo: 'clinica',
    nome: 'Infectologia e Doenças de Notificação',
    temas: [
      { id: 'cm-infecto', nome: 'HIV, sífilis e outras ISTs, hepatites virais e meningites' },
      { id: 'cm-arboviroses', nome: 'Arboviroses (dengue, chikungunya, zika, febre amarela) e malária' },
      { id: 'cm-zoonoses', nome: 'Zoonoses e peçonhentos (raiva, leptospirose, hantavirose, acidentes por animais)' },
      { id: 'cm-antimicrobianos', nome: 'Antimicrobianos, ITU, infecções de pele e parasitoses intestinais' },
    ],
  },
  {
    id: 'urgencia',
    eixo: 'clinica',
    nome: 'Urgência e Emergência (plantão)',
    temas: [
      { id: 'cm-urgencia', nome: 'PCR, choque, sepse, SCA, AVC agudo e anafilaxia', refs: ['urgencias'] },
      { id: 'cm-trauma', nome: 'Trauma no pronto atendimento (ATLS) e queimaduras', refs: ['urgencias'] },
      { id: 'cm-intoxicacoes', nome: 'Intoxicações exógenas, abstinência e acidentes', refs: ['urgencias'] },
      { id: 'cm-emergencias-clinicas', nome: 'Emergências clínicas: CAD, crise hipertensiva, exacerbações e distúrbios agudos', refs: ['urgencias'] },
    ],
  },
  {
    id: 'aps-ciclos',
    eixo: 'clinica',
    nome: 'APS, Saúde Mental e Ciclos de Vida',
    temas: [
      { id: 'cm-saude-mental', nome: 'Saúde mental: depressão, ansiedade, bipolar, psicoses e substâncias' },
      { id: 'cm-saude-mulher', nome: 'Saúde da mulher na APS: rastreamento de câncer de colo e mama' },
      { id: 'cm-saude-crianca', nome: 'Puericultura, aleitamento, crescimento, desenvolvimento e PNI' },
      { id: 'cm-idoso', nome: 'Saúde do idoso' },
      { id: 'cm-rastreamento', nome: 'Rastreamento, prevenção e vacinação do adulto' },
      { id: 'cm-mfc', nome: 'Medicina de Família: método clínico centrado na pessoa, abordagem familiar e prevenção quaternária' },
    ],
  },
  {
    id: 'pediatria',
    eixo: 'clinica',
    nome: 'Pediatria',
    trilhas: ['generalista', 'clinico'],
    temas: [
      { id: 'ped-neonatologia', nome: 'Neonatologia: recém-nascido, icterícia, triagens e reanimação neonatal' },
      { id: 'ped-infeccoes', nome: 'Infecções respiratórias, otites, diarreia e desidratação na infância' },
      { id: 'ped-exantematicas', nome: 'Doenças exantemáticas e outras infecções da infância' },
      { id: 'ped-urgencias', nome: 'Urgências pediátricas: asma, bronquiolite, convulsão febril e maus-tratos' },
    ],
  },
  {
    id: 'ginecologia-obstetricia',
    eixo: 'clinica',
    nome: 'Ginecologia e Obstetrícia',
    trilhas: ['generalista', 'clinico'],
    temas: [
      { id: 'go-pre-natal', nome: 'Pré-natal de risco habitual: exames, suplementação e vacinas' },
      { id: 'go-intercorrencias', nome: 'Intercorrências na gestação: síndromes hipertensivas, DMG, hemorragias e infecções' },
      { id: 'go-parto-puerperio', nome: 'Parto, puerpério e lactação' },
      { id: 'go-ginecologia', nome: 'Corrimentos, ISTs, sangramento uterino anormal e dor pélvica' },
      { id: 'go-contracepcao-climaterio', nome: 'Planejamento reprodutivo, contracepção e climatério' },
    ],
  },
  {
    id: 'cirurgia-geral',
    eixo: 'clinica',
    nome: 'Cirurgia Geral',
    trilhas: ['generalista', 'clinico'],
    temas: [
      { id: 'cir-abdome-agudo', nome: 'Abdome agudo: apendicite, colecistite, obstrução e perfuração' },
      { id: 'cir-perioperatorio', nome: 'Avaliação pré-operatória, pós-operatório e pequenas cirurgias' },
      { id: 'cir-hernias-procto', nome: 'Hérnias, doenças orificiais e afecções cirúrgicas ambulatoriais' },
    ],
  },

  /* ============== PILAR D — SUS, EPIDEMIOLOGIA E ÉTICA MÉDICA ============== */
  {
    id: 'sus',
    eixo: 'tronco',
    nome: 'Legislação do SUS e Políticas de Saúde',
    temas: [
      { id: 'cf-saude', nome: 'CF/88 Arts. 196–200', refs: ['sus-leis'] },
      { id: 'lei8080', nome: 'Lei 8.080/90', refs: ['sus-leis'] },
      { id: 'lei8142', nome: 'Lei 8.142/90', refs: ['sus-leis'] },
      { id: 'dec7508', nome: 'Decreto 7.508/11', refs: ['sus-leis'] },
      { id: 'pnab', nome: 'PNAB e ESF' },
      { id: 'redes-raps-pcd', nome: 'RAPS e Rede de Cuidados à Pessoa com Deficiência' },
      { id: 'renast-cerest', nome: 'RENAST, CEREST e PNSTT' },
      { id: 'vigilancia-notificacao', nome: 'Vigilância e notificação compulsória' },
      { id: 'sus-financiamento', nome: 'Financiamento, planejamento e gestão do SUS (LC 141/2012, pactuação)' },
      { id: 'sus-politicas', nome: 'Políticas de saúde: PNH, Promoção da Saúde, Segurança do Paciente e outras' },
      { id: 'sus-historia', nome: 'História das políticas de saúde no Brasil (sanitarismo, Reforma Sanitária, SUS)' },
      { id: 'sus-sistemas-informacao', nome: 'Sistemas de informação em saúde (SIM, SINASC, SINAN, SIAB, CNES)' },
      { id: 'sus-determinantes-sociais', nome: 'Determinantes sociais da saúde' },
      { id: 'sus-vigilancia-sanitaria', nome: 'Vigilância sanitária: infrações, licenciamento e fiscalização' },
    ],
  },
  {
    id: 'epidemiologia',
    eixo: 'tronco',
    nome: 'Epidemiologia',
    temas: [
      { id: 'epi-indicadores', nome: 'Indicadores de saúde e transição epidemiológica' },
      { id: 'epi-estudos', nome: 'Desenhos de estudo, medidas de associação e testes diagnósticos' },
    ],
  },
  {
    id: 'etica-medica',
    eixo: 'tronco',
    nome: 'Ética Médica e Documentos',
    temas: [
      { id: 'cem', nome: 'Código de Ética Médica' },
      { id: 'documentos-medicos', nome: 'Documentos médicos (Res. CFM 2.381/2024) e sigilo (Lei 14.289/2022)' },
      { id: 'bioetica', nome: 'Bioética: autonomia, consentimento, terminalidade e diretivas antecipadas' },
    ],
  },

  /* ============== PILAR E — CONHECIMENTOS BÁSICOS E GERAIS ==============
   * Em prova de prefeitura as básicas valem 60–75% das questões (FUNDATEC Xangri-lá 2025: 40 de 60;
   * Objetiva Cachoeira do Sul 2026: 30 de 40). No Perito Médico Federal 2024, a P1 tem 50 itens de
   * conhecimentos gerais com mínimo eliminatório. Os ids legados (portugues, rlm, informatica,
   * direito-adm, etica-servico-publico) viraram o tema "questões mistas" de cada disciplina.
   */
  {
    id: 'lingua-portuguesa',
    eixo: 'basicos',
    nome: 'Língua Portuguesa',
    trilhas: ['generalista', 'pericia', 'legista', 'clinico'],
    temas: [
      { id: 'portugues', nome: 'Português — questões mistas e diagnóstico' },
      { id: 'lp-fonologia', nome: 'Fonologia: fonemas, encontros e separação silábica' },
      { id: 'lp-interpretacao', nome: 'Compreensão e interpretação de textos' },
      { id: 'lp-tipologia', nome: 'Tipologia e gêneros textuais' },
      { id: 'lp-coesao', nome: 'Coesão, coerência e conectores' },
      { id: 'lp-registros', nome: 'Registros e variações linguísticas' },
      { id: 'lp-ortografia', nome: 'Ortografia oficial, acentuação, hífen e uso dos porquês' },
      { id: 'lp-classes', nome: 'Morfologia e formação de palavras' },
      { id: 'lp-nomes', nome: 'Substantivo, adjetivo, artigo e numeral' },
      { id: 'lp-pronome', nome: 'Pronomes: pessoais, de tratamento, possessivos e demonstrativos' },
      { id: 'lp-verbos', nome: 'Verbos: tempos, modos, vozes e correlação' },
      { id: 'lp-invariaveis', nome: 'Advérbio, preposição, conjunção e interjeição' },
      { id: 'lp-termos-oracao', nome: 'Termos da oração (período simples)' },
      { id: 'lp-periodo-composto', nome: 'Período composto: coordenação e subordinação' },
      { id: 'lp-pontuacao', nome: 'Pontuação' },
      { id: 'lp-concordancia', nome: 'Concordância verbal e nominal' },
      { id: 'lp-regencia', nome: 'Regência verbal e nominal' },
      { id: 'lp-crase', nome: 'Crase' },
      { id: 'lp-colocacao', nome: 'Colocação pronominal' },
      { id: 'lp-que-se-como', nome: 'Que, se e como: classes e emprego' },
      { id: 'lp-semantica', nome: 'Semântica e figuras de linguagem' },
      { id: 'lp-reescrita', nome: 'Reescrita e substituição de trechos' },
      { id: 'lp-vicios-linguagem', nome: 'Vícios de linguagem: barbarismo, solecismo e pleonasmo' },
      { id: 'lp-funcoes-linguagem', nome: 'Funções da linguagem (referencial, emotiva, conativa, metalinguística e outras)' },
      { id: 'lp-redacao-oficial', nome: 'Redação Oficial (Manual da Presidência da República)' },
    ],
  },
  {
    id: 'matematica',
    eixo: 'basicos',
    nome: 'Matemática',
    trilhas: ['generalista', 'legista', 'clinico'],
    temas: [
      { id: 'mat-operacoes', nome: 'Números, operações, frações, MMC/MDC, potências e raízes' },
      { id: 'mat-razao-proporcao', nome: 'Razão, proporção, divisão proporcional e escalas' },
      { id: 'mat-regra-tres', nome: 'Regra de três simples e composta' },
      { id: 'mat-porcentagem', nome: 'Porcentagem, aumentos e descontos sucessivos' },
      { id: 'mat-juros', nome: 'Juros simples e compostos' },
      { id: 'mat-equacoes', nome: 'Equações, inequações e sistemas (1º e 2º graus)' },
      { id: 'mat-matrizes', nome: 'Matrizes: operações, determinante e sistemas lineares' },
      { id: 'mat-polinomios', nome: 'Polinômios: operações, raízes e teorema do resto' },
      { id: 'mat-funcoes', nome: 'Funções: afim, quadrática, exponencial e logarítmica (noções)' },
      { id: 'mat-medidas', nome: 'Sistema métrico, medidas de tempo e conversões' },
      { id: 'mat-geometria', nome: 'Geometria plana e espacial (áreas, volumes, Pitágoras)' },
      { id: 'mat-sequencias', nome: 'Progressões aritméticas e geométricas' },
      { id: 'mat-estatistica', nome: 'Estatística descritiva, tabelas e gráficos' },
      { id: 'mat-contagem-probabilidade', nome: 'Análise combinatória e probabilidade' },
      { id: 'mat-saude', nome: 'Matemática aplicada à saúde (dose por peso, gotejamento, IMC, diluições)' },
    ],
  },
  {
    id: 'raciocinio-logico',
    eixo: 'basicos',
    nome: 'Raciocínio Lógico',
    trilhas: ['generalista', 'pericia', 'legista', 'clinico'],
    temas: [
      { id: 'rlm', nome: 'Raciocínio lógico — questões mistas' },
      { id: 'rl-proposicoes', nome: 'Proposições, conectivos e tabela-verdade' },
      { id: 'rl-equivalencias', nome: 'Equivalências e negações (De Morgan, contrapositiva)' },
      { id: 'rl-tautologia', nome: 'Tautologia, contradição e contingência' },
      { id: 'rl-argumentos', nome: 'Argumentos, validade e silogismos' },
      { id: 'rl-quantificadores', nome: 'Quantificadores e diagramas lógicos' },
      { id: 'rl-sequencias', nome: 'Sequências lógicas de números, letras e figuras' },
      { id: 'rl-associacao', nome: 'Associação lógica, verdades e mentiras' },
      { id: 'rl-conjuntos', nome: 'Conjuntos e problemas com diagramas de Venn' },
      { id: 'rl-cientifico', nome: 'Raciocínio científico: método, hipóteses, causalidade e vieses' },
    ],
  },
  {
    id: 'lingua-inglesa',
    eixo: 'basicos',
    nome: 'Língua Inglesa (leitura instrumental)',
    // Cobrada em perícia oficial (IGP-RS 2025 e Polícia Científica-SC 2025: 5 questões cada).
    trilhas: ['generalista', 'legista'],
    temas: [
      { id: 'ing-leitura', nome: 'Leitura e interpretação de textos técnicos em inglês' },
      { id: 'ing-vocabulario', nome: 'Vocabulário médico e forense; falsos cognatos' },
      { id: 'ing-gramatica', nome: 'Gramática instrumental: tempos verbais, modais, voz passiva e conectivos' },
    ],
  },
  {
    id: 'nocoes-informatica',
    eixo: 'basicos',
    nome: 'Noções de Informática',
    trilhas: ['generalista', 'pericia', 'legista', 'clinico'],
    temas: [
      { id: 'informatica', nome: 'Informática — questões mistas' },
      { id: 'inf-hardware', nome: 'Hardware, software e armazenamento' },
      { id: 'inf-windows', nome: 'Windows 10/11: arquivos, pastas e atalhos' },
      { id: 'inf-linux', nome: 'Linux (noções)' },
      { id: 'inf-word', nome: 'Editor de textos (Word/Writer)' },
      { id: 'inf-excel', nome: 'Planilhas (Excel/Calc): fórmulas, referências e funções' },
      { id: 'inf-powerpoint', nome: 'Apresentações (PowerPoint/Impress)' },
      { id: 'inf-internet', nome: 'Internet, intranet, extranet, navegadores e URLs' },
      { id: 'inf-email', nome: 'Correio eletrônico' },
      { id: 'inf-seguranca', nome: 'Segurança da informação: malware, phishing, backup, criptografia e VPN' },
      { id: 'inf-nuvem', nome: 'Nuvem e colaboração (OneDrive, Google Drive, Microsoft 365, Teams)' },
      { id: 'inf-redes', nome: 'Redes e protocolos (TCP/IP, DNS, HTTP/HTTPS, Wi-Fi)' },
      { id: 'inf-sei', nome: 'SEI — Sistema Eletrônico de Informações' },
      { id: 'inf-banco-dados', nome: 'Banco de dados: conceitos e modelagem' },
      { id: 'inf-ia', nome: 'Noções de inteligência artificial' },
    ],
  },
  {
    id: 'direito-constitucional',
    eixo: 'basicos',
    nome: 'Direito Constitucional',
    trilhas: ['generalista', 'pericia', 'legista', 'clinico'],
    temas: [
      { id: 'dc-principios', nome: 'Princípios fundamentais (arts. 1º a 4º)' },
      { id: 'dc-direitos-individuais', nome: 'Direitos e deveres individuais e coletivos (art. 5º) e remédios constitucionais' },
      { id: 'dc-direitos-sociais-politicos', nome: 'Direitos sociais, nacionalidade e direitos políticos' },
      { id: 'dc-organizacao-estado', nome: 'Organização do Estado: União, estados e municípios' },
      { id: 'dc-administracao-publica', nome: 'Administração pública na Constituição (arts. 37 a 41)' },
      { id: 'dc-poderes-controle', nome: 'Organização dos Poderes e controle de constitucionalidade (noções)' },
      { id: 'dc-ordem-social', nome: 'Ordem social na Constituição (seguridade, educação, meio ambiente, família e idoso)' },
      { id: 'dc-seguranca-publica', nome: 'Defesa do Estado e segurança pública (art. 144)' },
      { id: 'dc-poder-constituinte', nome: 'Poder constituinte e rigidez da Constituição' },
      { id: 'dc-eficacia-normas', nome: 'Eficácia e aplicabilidade das normas constitucionais' },
      { id: 'dc-classificacao-constituicoes', nome: 'Classificação das constituições (rígida, flexível, escrita, dogmática)' },
    ],
  },
  {
    id: 'direito-administrativo',
    eixo: 'basicos',
    nome: 'Direito Administrativo',
    trilhas: ['generalista', 'pericia', 'legista'],
    temas: [
      { id: 'direito-adm', nome: 'Direito Administrativo e Constitucional — questões mistas' },
      { id: 'da-principios', nome: 'Administração pública: conceito e princípios' },
      { id: 'da-organizacao', nome: 'Organização administrativa: direta e indireta' },
      { id: 'da-poderes', nome: 'Poderes administrativos e abuso de poder' },
      { id: 'da-atos', nome: 'Atos administrativos' },
      { id: 'da-agentes', nome: 'Agentes públicos: espécies, cargo, emprego e função' },
      { id: 'da-responsabilidade', nome: 'Responsabilidade civil do Estado' },
      { id: 'da-improbidade', nome: 'Improbidade administrativa (Lei 8.429/1992)' },
      { id: 'da-processo', nome: 'Processo administrativo federal (Lei 9.784/1999)' },
      { id: 'da-licitacoes', nome: 'Licitações e contratos (Lei 14.133/2021 — noções)' },
      { id: 'da-controle', nome: 'Controle da administração pública' },
      { id: 'da-anticorrupcao', nome: 'Responsabilização de pessoas jurídicas (Lei 12.846/2013)' },
      { id: 'da-convenios', nome: 'Convênios e termos de parceria com entidades privadas' },
    ],
  },
  {
    id: 'direito-penal',
    eixo: 'basicos',
    nome: 'Direito Penal e Processual Penal (noções)',
    // Parte geral e processo — cobrados nas provas de perito oficial (PR, SC, RS) e da PF;
    // os crimes e perícias do interesse médico-legal estão no eixo Medicina Legal.
    trilhas: ['generalista', 'legista'],
    temas: [
      { id: 'dp-parte-geral', nome: 'Direito Penal: princípios, crime, excludentes e imputabilidade' },
      { id: 'dp-crimes-adm-publica', nome: 'Crimes contra a administração pública e crimes do médico' },
      { id: 'dp-crimes-pessoa', nome: 'Crimes contra a pessoa: lesão corporal e homicídio (noções)' },
      { id: 'dp-criminologia', nome: 'Criminologia: teorias, prevenção e política criminal (noções)' },
      { id: 'dp-patrimonio', nome: 'Crimes contra o patrimônio (noções)' },
      { id: 'dp-fe-publica', nome: 'Crimes contra a fé pública (noções)' },
      { id: 'dp-leis-especiais', nome: 'Leis penais especiais: drogas, armas, trânsito e execução penal (noções)' },
      { id: 'dpp-inquerito-acao', nome: 'Inquérito policial e ação penal' },
      { id: 'dpp-prisoes', nome: 'Prisões, medidas cautelares e liberdade provisória' },
      { id: 'dpp-juri', nome: 'Tribunal do júri: competência, plenário e procedimento' },
      { id: 'dpp-provas', nome: 'Provas no processo penal (CPP, arts. 155 a 250)' },
    ],
  },
  {
    id: 'servidor-publico',
    eixo: 'basicos',
    nome: 'Regime Jurídico do Servidor Público',
    trilhas: ['generalista', 'pericia', 'legista', 'clinico'],
    temas: [
      { id: 'srv-8112-provimento', nome: 'Lei 8.112: provimento, posse, exercício, estágio probatório e vacância', refs: ['lei-8112-saude'] },
      { id: 'srv-8112-direitos', nome: 'Lei 8.112: vencimento, vantagens, férias, licenças e afastamentos', refs: ['lei-8112-saude'] },
      { id: 'srv-8112-disciplinar', nome: 'Lei 8.112: deveres, proibições, penalidades, sindicância e PAD' },
      { id: 'srv-estatutos-sul', nome: 'Estatutos dos servidores do PR, SC e RS' },
      { id: 'srv-municipal', nome: 'Estatuto municipal e Lei Orgânica: como estudar a lei do seu município' },
      { id: 'srv-programa-gestao', nome: 'Programa de Gestão e desempenho (IN 65/2020) e avaliação de servidores' },
      { id: 'srv-previdencia-complementar', nome: 'Previdência complementar do servidor federal (Lei 12.618/2012)' },
      { id: 'srv-departamentalizacao', nome: 'Administração: departamentalização e estrutura organizacional' },
      { id: 'srv-gestao-pessoas', nome: 'Administração: gestão de pessoas, liderança e recompensas' },
      { id: 'srv-gestao-publica', nome: 'Gestão pública: participação social e accountability' },
      { id: 'srv-gestao-riscos', nome: 'Administração: gestão de riscos (NBR ISO 31000)' },
      { id: 'srv-planejamento', nome: 'Administração: planejamento (PDCA, BSC) e análise de ambiente' },
      { id: 'srv-orgao', nome: 'Legislação do órgão ou entidade do edital (MP, Judiciário, estatais, agências) e estatutos de outros estados' },
      { id: 'srv-ebserh', nome: 'EBSERH: Lei 12.550/2011, estatuto social e código de ética' },
    ],
  },
  {
    id: 'etica-publica',
    eixo: 'basicos',
    nome: 'Ética no Serviço Público, Transparência e LGPD',
    trilhas: ['generalista', 'pericia', 'legista'],
    temas: [
      { id: 'etica-servico-publico', nome: 'Ética no serviço público — questões mistas' },
      { id: 'etp-1171', nome: 'Código de Ética do servidor federal (Decreto 1.171/1994)' },
      { id: 'etp-6029', nome: 'Sistema de Gestão da Ética (Decreto 6.029/2007)' },
      { id: 'etp-conflito', nome: 'Conflito de interesses (Lei 12.813/2013)' },
      { id: 'etp-lai', nome: 'Lei de Acesso à Informação (Lei 12.527/2011)' },
      { id: 'etp-lgpd', nome: 'LGPD (Lei 13.709/2018) e dados pessoais de saúde' },
      { id: 'etp-assedio', nome: 'Prevenção e enfrentamento do assédio na administração pública' },
      { id: 'etp-usuario', nome: 'Direitos do usuário do serviço público e ouvidoria (Lei 13.460/2017)' },
    ],
  },
  {
    id: 'legislacao-geral',
    eixo: 'basicos',
    nome: 'Legislação Geral e Direitos Humanos',
    trilhas: ['generalista', 'legista', 'clinico'],
    temas: [
      { id: 'lg-maria-penha', nome: 'Lei Maria da Penha (Lei 11.340/2006)' },
      { id: 'lg-eca', nome: 'Estatuto da Criança e do Adolescente (Lei 8.069/1990)' },
      { id: 'lg-pessoa-idosa', nome: 'Estatuto da Pessoa Idosa (Lei 10.741/2003)' },
      { id: 'lg-igualdade-racial', nome: 'Estatuto da Igualdade Racial (Lei 12.288/2010) e crimes de racismo' },
      { id: 'lg-pcd', nome: 'Estatuto da Pessoa com Deficiência (Lei 13.146/2015)' },
      { id: 'lg-tortura-abuso', nome: 'Tortura (Lei 9.455/1997), abuso de autoridade (Lei 13.869/2019) e Protocolo de Istambul' },
      { id: 'lg-direitos-humanos', nome: 'Direitos humanos: DUDH e Convenção Americana (Pacto de San José)' },
      { id: 'lg-clt-contrato', nome: 'CLT: contrato de trabalho, jornada e alterações contratuais' },
      { id: 'lg-clt-reforma-trabalhista', nome: 'CLT: reforma trabalhista (Lei 13.467/2017)' },
      { id: 'lg-saneamento-basico', nome: 'Saneamento básico: Lei 11.445/2007 e a política de saneamento' },
      { id: 'lg-saneamento-compesa', nome: 'Saneamento: normas e regulamento da Compesa' },
      { id: 'lg-acao-civil-publica', nome: 'Ação civil pública e tutela coletiva (Lei 7.347/1985, CDC)' },
      { id: 'lg-processo-eletronico', nome: 'Processo judicial eletrônico (Lei 11.419/2006)' },
      { id: 'lg-educacao-ldb', nome: 'Educação: LDB (Lei 9.394/1996) e competências dos entes' },
      { id: 'lg-cpc-pericia', nome: 'Código de Processo Civil: prova pericial e interdição' },
      { id: 'lg-loas', nome: 'Assistência social: LOAS (Lei 8.742/1993) e BPC' },
      { id: 'lg-seguranca-informacao', nome: 'Legislação de segurança da informação e crimes cibernéticos' },
    ],
  },
  {
    // id mantido ("regionais-sul") para não mover o banco; o nome exibido já é "História e Geografia regionais".
    id: 'regionais-sul',
    eixo: 'basicos',
    // Cada tema começa pela região ou UF a que se refere ("Sul · Paraná: …").
    nome: 'História e Geografia regionais',
    trilhas: ['generalista', 'legista', 'clinico'],
    temas: [
      { id: 'reg-pr-historia', nome: 'Sul · Paraná: história' },
      { id: 'reg-pr-geografia', nome: 'Sul · Paraná: geografia e economia' },
      { id: 'reg-sc-historia', nome: 'Sul · Santa Catarina: história' },
      { id: 'reg-sc-geografia', nome: 'Sul · Santa Catarina: geografia e economia' },
      { id: 'reg-rs-historia', nome: 'Sul · Rio Grande do Sul: história' },
      { id: 'reg-rs-geografia', nome: 'Sul · Rio Grande do Sul: geografia e economia' },
      { id: 'reg-ma-historia', nome: 'Nordeste · Maranhão: história' },
      { id: 'reg-ma-geografia', nome: 'Nordeste · Maranhão: geografia' },
      { id: 'reg-ac-historia', nome: 'Norte · Acre: história' },
      { id: 'reg-ac-geografia', nome: 'Norte · Acre: geografia e economia' },
      { id: 'reg-mt-historia', nome: 'Centro-Oeste · Mato Grosso: história' },
      { id: 'reg-mt-geografia', nome: 'Centro-Oeste · Mato Grosso: geografia e economia' },
      { id: 'reg-go-historia', nome: 'Centro-Oeste · Goiás: história' },
      { id: 'reg-go-geografia', nome: 'Centro-Oeste · Goiás: geografia e economia' },
      { id: 'reg-pe-geografia', nome: 'Nordeste · Pernambuco: geografia e economia' },
      { id: 'reg-pi-geografia', nome: 'Nordeste · Piauí: geografia e economia' },
      { id: 'reg-al-historia', nome: 'Nordeste · Alagoas: história' },
      { id: 'reg-ap-historia', nome: 'Norte · Amapá: história' },
      { id: 'cg-amazonia-geografia', nome: 'Norte · Amazônia Legal: geografia, biomas e economia' },
      { id: 'cg-amazonia-historia', nome: 'Norte · Amazônia e Rondônia: história e ocupação' },
      { id: 'reg-to-historia', nome: 'Norte · Tocantins: história' },
      { id: 'reg-to-geografia', nome: 'Norte · Tocantins: geografia e economia' },
      { id: 'reg-to-institucional', nome: 'Norte · Tocantins: instituições e administração estadual' },
      { id: 'reg-municipio', nome: 'Qualquer UF · Município do edital: história, geografia e dados (IBGE Cidades)' },
    ],
  },
  {
    id: 'conhecimentos-gerais',
    eixo: 'basicos',
    nome: 'Conhecimentos Gerais e Atualidades',
    trilhas: ['generalista', 'clinico'],
    temas: [
      { id: 'cg-metodo', nome: 'Atualidades: como estudar e recorte do edital' },
      { id: 'cg-saude-ciencia', nome: 'Saúde pública e ciência' },
      { id: 'cg-meio-ambiente', nome: 'Meio ambiente, clima e desastres' },
      { id: 'cg-economia-sociedade', nome: 'Economia e sociedade brasileira' },
      { id: 'cg-literatura', nome: 'Literatura brasileira' },
      { id: 'cg-cultura-artes', nome: 'Cultura e artes: literatura e música brasileiras' },
      { id: 'cg-esportes', nome: 'Esportes: atletas e competições' },
      { id: 'cg-financas-publicas', nome: 'Orçamento e finanças públicas (PPA, LDO, LOA e créditos)' },
      { id: 'cg-politica', nome: 'Política e instituições' },
      { id: 'cg-tecnologia', nome: 'Tecnologia e inteligência artificial' },
      { id: 'cg-mundo', nome: 'Brasil e o mundo' },
      { id: 'cg-historia-brasil', nome: 'História do Brasil' },
      { id: 'cg-geografia-mundial', nome: 'Geografia mundial: países, continentes e blocos' },
      { id: 'cg-geografia-brasil', nome: 'Geografia do Brasil: industrialização e urbanização' },
      { id: 'quim-geral', nome: 'Química: reações, átomos e ligações' },
      { id: 'fis-mecanica', nome: 'Física: mecânica (atrito e energia)' },
      { id: 'cg-etica-filosofia', nome: 'Ética, moral e filosofia (conhecimentos gerais)' },
    ],
  },
  {
    id: 'redacao-discursiva',
    eixo: 'basicos',
    nome: 'Redação e Prova Discursiva',
    trilhas: ['generalista', 'legista'],
    temas: [
      { id: 'red-dissertacao', nome: 'Texto dissertativo-argumentativo' },
      { id: 'red-laudo-parecer', nome: 'Laudo, parecer e relatório na prova discursiva' },
      { id: 'red-criterios', nome: 'Critérios de correção e gestão do tempo' },
    ],
  },
  {
    id: 'basicas',
    eixo: 'basicos',
    nome: 'Básicas — simulados e questões mistas',
    trilhas: ['generalista', 'pericia', 'legista', 'clinico'],
    temas: [{ id: 'basicas-mistas', nome: 'Simulados e baterias mistas de básicas' }],
  },
];

const temaIndex = new Map<string, { tema: Tema; disciplina: Disciplina }>();
for (const disciplina of DISCIPLINAS) {
  for (const tema of disciplina.temas) temaIndex.set(tema.id, { tema, disciplina });
}

export function getTema(temaId: string): { tema: Tema; disciplina: Disciplina } | undefined {
  return temaIndex.get(temaId);
}

export function getDisciplina(disciplinaId: string): Disciplina | undefined {
  return DISCIPLINAS.find((d) => d.id === disciplinaId);
}

export function disciplinasDoEixo(eixo: Eixo): Disciplina[] {
  return DISCIPLINAS.filter((d) => d.eixo === eixo);
}

export function eixoDoTema(temaId: string): Eixo | undefined {
  return temaIndex.get(temaId)?.disciplina.eixo;
}

export const TODOS_TEMAS: { id: string; nome: string; disciplinaId: string; eixo: Eixo }[] = DISCIPLINAS.flatMap(
  (d) => d.temas.map((t) => ({ id: t.id, nome: t.nome, disciplinaId: d.id, eixo: d.eixo })),
);
