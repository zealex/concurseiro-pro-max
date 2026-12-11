import type { Flashcard } from '../../../types';

/** Flashcards complementares do que caiu nas provas reais (matéria geral). */
export const FLASHCARDS_PROVA: Flashcard[] = [
  /* ---------- srv-programa-gestao ---------- */
  {
    id: 'srv-programa-gestao-f01',
    temaId: 'srv-programa-gestao',
    frente: 'Ajuda de custo no programa de gestão: exige o quê?',
    verso:
      'Mudança de domicílio em caráter permanente. Sem ela não há ajuda de custo, mesmo para participante do programa.',
    fonte: 'Lei 8.112/1990, art. 53',
  },
  {
    id: 'srv-programa-gestao-f02',
    temaId: 'srv-programa-gestao',
    frente: 'Um dos objetivos do Programa de Gestão (IN SGP/ME 65/2020)',
    verso: 'Contribuir para a redução de custos no poder público, com foco em entregas e resultados.',
    fonte: 'IN SGP/ME nº 65/2020',
  },
  {
    id: 'srv-programa-gestao-f03',
    temaId: 'srv-programa-gestao',
    frente: 'Ajuda de custo × diária: o que cada uma cobre?',
    verso:
      'Ajuda de custo: despesas de instalação em nova sede, com mudança de domicílio. Diária: deslocamento temporário a serviço, fora da sede.',
    fonte: 'Lei 8.112/1990, arts. 53 e 58',
  },
  {
    id: 'srv-programa-gestao-f04',
    temaId: 'srv-programa-gestao',
    frente: 'Gestão de desempenho do Programa de Gestão: o que substituiu o controle de frequência?',
    verso:
      'O controle de produtividade, com base em metas e entregas, e não o controle de frequência.',
  },
  {
    id: 'srv-programa-gestao-f05',
    temaId: 'srv-programa-gestao',
    frente: 'Gestão de desempenho: quais instrumentos de acompanhamento o programa prevê?',
    verso:
      'Plano de trabalho, acompanhamento do cumprimento de metas e avaliação das entregas.',
  },
  {
    id: 'srv-programa-gestao-f06',
    temaId: 'srv-programa-gestao',
    frente: 'Por que a avaliação de desempenho precisa de critérios objetivos?',
    verso:
      'Para reduzir a subjetividade, permitir a comparação entre servidores e acompanhar metas. Sem critérios, a avaliação vira julgamento pessoal.',
  },

  /* ---------- srv-previdencia-complementar ---------- */
  {
    id: 'srv-previdencia-complementar-f01',
    temaId: 'srv-previdencia-complementar',
    frente: 'Quem é o patrocinador do regime da Lei 12.618/2012?',
    verso: 'A União, suas autarquias e suas fundações.',
    fonte: 'Lei 12.618/2012, art. 2º',
  },
  {
    id: 'srv-previdencia-complementar-f02',
    temaId: 'srv-previdencia-complementar',
    frente: 'Qual o limite da contribuição do patrocinador (União)?',
    verso:
      'Iguala a contribuição do servidor até 8,5% da parcela do salário acima do teto do RGPS. Se o servidor contribuir mais, a União para em 8,5%.',
    fonte: 'Lei 12.618/2012',
  },
  {
    id: 'srv-previdencia-complementar-f03',
    temaId: 'srv-previdencia-complementar',
    frente: 'Quantas entidades fechadas a lei prevê, e para quem?',
    verso:
      'Uma por Poder: Funpresp-Exe (Executivo), Funpresp-Leg (Legislativo) e Funpresp-Jud (Judiciário).',
    fonte: 'Lei 12.618/2012, art. 4º',
  },
  {
    id: 'srv-previdencia-complementar-f04',
    temaId: 'srv-previdencia-complementar',
    frente: 'A lei proíbe criar fundação de previdência complementar para servidores federais?',
    verso:
      'Não. A lei autoriza entidades fechadas, uma por Poder. Afirmar que há vedação é erro.',
    fonte: 'Lei 12.618/2012, art. 4º',
  },
  {
    id: 'srv-previdencia-complementar-f05',
    temaId: 'srv-previdencia-complementar',
    frente: 'Quem ingressa no serviço público depois da criação do regime fica sujeito a ele?',
    verso:
      'Sim, se a remuneração superar o teto do RGPS: a inscrição é automática. Quem já era servidor pode optar pela migração, que é facultativa.',
    fonte: 'Lei 12.618/2012, art. 1º, § 2º',
  },
  {
    id: 'srv-previdencia-complementar-f06',
    temaId: 'srv-previdencia-complementar',
    frente: 'Previdência complementar × RGPS: qual parte do salário cada um cobre?',
    verso:
      'O RGPS (INSS) paga benefícios até o teto. A previdência complementar cobre a parcela do salário que supera o teto.',
  },

  /* ---------- srv-departamentalizacao ---------- */
  {
    id: 'srv-departamentalizacao-f01',
    temaId: 'srv-departamentalizacao',
    frente: 'Departamentalização funcional: vantagem e desvantagem',
    verso:
      'Vantagem: especialização e economia de escala. Desvantagem: reduz a visão do todo e gera conflito entre áreas.',
  },
  {
    id: 'srv-departamentalizacao-f02',
    temaId: 'srv-departamentalizacao',
    frente: 'Departamentalização por produto ou serviço: vantagem e desvantagem',
    verso:
      'Vantagem: visão integral do resultado de cada produto ou serviço. Desvantagem: duplica funções de apoio em cada unidade.',
  },
  {
    id: 'srv-departamentalizacao-f03',
    temaId: 'srv-departamentalizacao',
    frente: 'Departamentalização geográfica: o que muda?',
    verso:
      'Agrupa por território, adapta o serviço às peculiaridades locais e aproxima o atendimento. Pode duplicar estruturas por região.',
  },
  {
    id: 'srv-departamentalizacao-f04',
    temaId: 'srv-departamentalizacao',
    frente: 'Departamentalização por clientes: foco e risco',
    verso:
      'Agrupa pelo público atendido, o que foca a necessidade do cliente. Pode fragmentar o atendimento entre unidades.',
  },
  {
    id: 'srv-departamentalizacao-f05',
    temaId: 'srv-departamentalizacao',
    frente: 'Estrutura matricial: o que é a dupla subordinação?',
    verso:
      'O servidor responde a um gerente funcional e a um gerente de projeto ou produto. Gera conflito de comando e exige coordenação.',
  },
  {
    id: 'srv-departamentalizacao-f06',
    temaId: 'srv-departamentalizacao',
    frente: 'Características da organização formal (Weber)',
    verso:
      'Divisão do trabalho, hierarquia funcional, regras formalizadas, impessoalidade e seleção por competência técnica.',
  },

  /* ---------- srv-gestao-pessoas ---------- */
  {
    id: 'srv-gestao-pessoas-f01',
    temaId: 'srv-gestao-pessoas',
    frente: 'Maslow: quais são os cinco níveis de necessidades?',
    verso:
      'Fisiológicas, de segurança, sociais, de estima e de autorrealização, apresentadas em sequência, da base ao topo.',
  },
  {
    id: 'srv-gestao-pessoas-f02',
    temaId: 'srv-gestao-pessoas',
    frente: 'Herzberg: fatores higiênicos × motivadores',
    verso:
      'Higiênicos (salário, condições de trabalho, supervisão) evitam insatisfação. Motivadores (reconhecimento, responsabilidade, crescimento) geram satisfação.',
  },
  {
    id: 'srv-gestao-pessoas-f03',
    temaId: 'srv-gestao-pessoas',
    frente: 'Teoria Caminho-Meta: quais são os quatro comportamentos do líder?',
    verso: 'Diretivo, apoiador, participativo e orientado para resultados.',
  },
  {
    id: 'srv-gestao-pessoas-f04',
    temaId: 'srv-gestao-pessoas',
    frente: 'Liderança situacional (Hersey e Blanchard): o estilo se ajusta a quê?',
    verso:
      'Ao nível de maturidade do liderado. Os estilos são dirigir, vender, participar e delegar.',
  },
  {
    id: 'srv-gestao-pessoas-f05',
    temaId: 'srv-gestao-pessoas',
    frente: 'Competência: quais são as três dimensões?',
    verso:
      'Saber (conhecimento), saber fazer (habilidade) e querer fazer (atitude e comprometimento), aplicados a resultados.',
  },
  {
    id: 'srv-gestao-pessoas-f06',
    temaId: 'srv-gestao-pessoas',
    frente: 'Teoria da equidade (Adams): quando surge a sensação de injustiça?',
    verso:
      'Quando a comparação entre o que se entrega e o que se recebe, em relação aos outros, é desigual. Critérios de recompensa pouco claros pioram isso.',
  },

  /* ---------- srv-gestao-publica ---------- */
  {
    id: 'srv-gestao-publica-f01',
    temaId: 'srv-gestao-publica',
    frente: 'Quais são as dimensões da accountability?',
    verso: 'Transparência, prestação de contas e responsabilização. Estão interligadas e formam o conjunto.',
  },
  {
    id: 'srv-gestao-publica-f02',
    temaId: 'srv-gestao-publica',
    frente: 'CF, art. 37, § 3º: o que a lei deve regular sobre o usuário?',
    verso:
      'A participação do usuário na administração, as reclamações sobre serviços, o acesso a registros e informações e a representação contra abuso.',
    fonte: 'CF/88, art. 37, § 3º',
  },
  {
    id: 'srv-gestao-publica-f03',
    temaId: 'srv-gestao-publica',
    frente: 'Lei 13.460/2017: o que estabelece?',
    verso:
      'Normas básicas para a participação, a proteção e a defesa dos direitos do usuário dos serviços públicos. Vale para a União, os estados, o DF e os municípios.',
    fonte: 'Lei 13.460/2017, art. 1º',
  },
  {
    id: 'srv-gestao-publica-f04',
    temaId: 'srv-gestao-publica',
    frente: 'Participação da comunidade no SUS: base constitucional',
    verso: 'É diretriz do SUS, prevista na Constituição.',
    fonte: 'CF/88, art. 198, III',
  },
  {
    id: 'srv-gestao-publica-f05',
    temaId: 'srv-gestao-publica',
    frente: 'Decreto 9.203/2017: o que é governança pública?',
    verso:
      'Conjunto de mecanismos de liderança, estratégia e controle para avaliar, direcionar e monitorar a gestão. Aplica-se à administração federal direta, autárquica e fundacional.',
    fonte: 'Decreto 9.203/2017',
  },
  {
    id: 'srv-gestao-publica-f06',
    temaId: 'srv-gestao-publica',
    frente: 'Gestão de resultados: quais ações a banca associa a ela?',
    verso:
      'Monitoramento e avaliação contínuos, planejamento estratégico e otimização dos processos, com foco em eficiência e transparência.',
  },

  /* ---------- srv-gestao-riscos ---------- */
  {
    id: 'srv-gestao-riscos-f01',
    temaId: 'srv-gestao-riscos',
    frente: 'A ISO 31000 vigente é de que ano?',
    verso: 'ABNT NBR ISO 31000:2018. Substituiu a edição de 2009.',
  },
  {
    id: 'srv-gestao-riscos-f02',
    temaId: 'srv-gestao-riscos',
    frente: 'Risco, pela ISO 31000:2018',
    verso: 'Efeito da incerteza sobre os objetivos. Pode ser positivo ou negativo.',
  },
  {
    id: 'srv-gestao-riscos-f03',
    temaId: 'srv-gestao-riscos',
    frente: 'Avaliação de riscos: quais são suas três etapas?',
    verso:
      'Identificação (localizar e descrever), análise (entender a natureza e determinar o nível) e avaliação (comparar com critérios para decidir o tratamento).',
  },
  {
    id: 'srv-gestao-riscos-f04',
    temaId: 'srv-gestao-riscos',
    frente: 'Risco de conformidade: o que é?',
    verso:
      'Probabilidade de perdas pelo não cumprimento de leis, normas e regulamentos, internos ou externos.',
  },
  {
    id: 'srv-gestao-riscos-f05',
    temaId: 'srv-gestao-riscos',
    frente: 'Formas de tratar um risco',
    verso: 'Evitar, reduzir (mitigar), compartilhar ou transferir (ex.: seguro) e aceitar.',
  },
  {
    id: 'srv-gestao-riscos-f06',
    temaId: 'srv-gestao-riscos',
    frente: 'Monitoramento e análise crítica: quando ocorrem?',
    verso: 'Continuamente, ao longo de todo o processo, e não só no fim do ciclo.',
  },

  /* ---------- srv-planejamento ---------- */
  {
    id: 'srv-planejamento-f01',
    temaId: 'srv-planejamento',
    frente: 'PDCA: quais são as quatro etapas?',
    verso:
      'Plan (planejar), Do (executar), Check (verificar com parâmetros objetivos) e Act (agir: padronizar ou corrigir).',
  },
  {
    id: 'srv-planejamento-f02',
    temaId: 'srv-planejamento',
    frente: 'PDCA: em qual etapa os resultados são analisados por parâmetros objetivos?',
    verso: 'Check (verificar). A execução é a etapa Do.',
  },
  {
    id: 'srv-planejamento-f03',
    temaId: 'srv-planejamento',
    frente: 'BSC: quais são as quatro perspectivas?',
    verso:
      'Financeira, dos clientes, dos processos internos e de aprendizado e crescimento (Kaplan e Norton).',
  },
  {
    id: 'srv-planejamento-f04',
    temaId: 'srv-planejamento',
    frente: 'Mapa estratégico: o que mostra?',
    verso: 'As relações de causa e efeito entre os objetivos das perspectivas do BSC.',
  },
  {
    id: 'srv-planejamento-f05',
    temaId: 'srv-planejamento',
    frente: 'Cinco Forças de Porter: quais são?',
    verso:
      'Rivalidade entre concorrentes, poder de barganha de fornecedores e de compradores, ameaça de novos entrantes e de substitutos.',
  },
  {
    id: 'srv-planejamento-f06',
    temaId: 'srv-planejamento',
    frente: 'Matriz GUT: para que serve?',
    verso:
      'Ordenar problemas ou ações por prioridade, dando nota à gravidade, à urgência e à tendência.',
  },

  /* ---------- srv-orgao ---------- */
  {
    id: 'srv-orgao-f01',
    temaId: 'srv-orgao',
    frente: 'Hierarquia das normas aplicada a um órgão: qual a ordem?',
    verso:
      'Constituição; lei (criação e estatuto); decreto; regimento interno e resoluções. Norma inferior não cria o que a superior não autoriza.',
  },
  {
    id: 'srv-orgao-f02',
    temaId: 'srv-orgao',
    frente: 'Lei 13.303/2016: a que entidades se aplica?',
    verso:
      'Empresas públicas, sociedades de economia mista e suas subsidiárias. A empresa pública tem capital totalmente público; a sociedade de economia mista tem capital misto.',
    fonte: 'Lei 13.303/2016',
  },
  {
    id: 'srv-orgao-f03',
    temaId: 'srv-orgao',
    frente: 'Competência: quem aprova × quem executa',
    verso:
      'Confira no texto quem aprova (em regra, o colegiado) e quem executa (em regra, a diretoria). Não presuma pelo nome do órgão.',
  },
  {
    id: 'srv-orgao-f04',
    temaId: 'srv-orgao',
    frente: 'Voto de qualidade (minerva) em colegiado: é regra geral?',
    verso:
      'Não. Existe só quando a norma do órgão prevê. Confira o regimento do colegiado.',
  },
  {
    id: 'srv-orgao-f05',
    temaId: 'srv-orgao',
    frente: 'Regime de pessoal de estatal federal: regra geral',
    verso:
      'Em regra, empregados públicos regidos pela CLT, admitidos por concurso público. Confira a lei de criação.',
    fonte: 'CF/88, art. 37, II',
  },
  {
    id: 'srv-orgao-f06',
    temaId: 'srv-orgao',
    frente: 'Estatuto de outro estado ou município vale para o seu concurso?',
    verso:
      'Não. Vale a norma do ente cobrado no edital. Se o enunciado traz um texto hipotético, aplique o texto dado.',
  },
  {
    id: 'srv-orgao-f07',
    temaId: 'srv-orgao',
    frente: 'Receber presente de quem tem interesse em decisão do agente: pode?',
    verso:
      'Em regra, não. Confira o código de conduta e ética do órgão, que traz os limites e as exceções.',
  },
  {
    id: 'srv-orgao-f08',
    temaId: 'srv-orgao',
    frente: 'Poder × dever: como a banca troca os verbos da norma?',
    verso:
      '“Poderá” indica faculdade; “deverá” indica obrigação. Itens erram ao trocar um pelo outro.',
  },
  {
    id: 'srv-orgao-f09',
    temaId: 'srv-orgao',
    frente: 'Prazo previsto em norma de órgão: o que conferir antes de responder?',
    verso:
      'Se o prazo é do órgão ou da lei geral, se a contagem é em dias úteis ou corridos, e se a norma está na versão vigente.',
  },
  {
    id: 'srv-orgao-f10',
    temaId: 'srv-orgao',
    frente: 'Lei de criação × regimento interno: qual prevalece?',
    verso:
      'A lei de criação. O regimento organiza a estrutura interna, mas não cria competência que a lei não deu.',
  },

  /* ---------- srv-municipal (complemento) ---------- */
  {
    id: 'srv-municipal-f09',
    temaId: 'srv-municipal',
    frente: 'O regime do servidor municipal segue a Lei 8.112?',
    verso:
      'Não diretamente. Cada ente tem o próprio estatuto de servidores (CF, art. 39). A regra aplicável é a do estatuto do município cobrado.',
    fonte: 'CF/88, art. 39',
  },
  {
    id: 'srv-municipal-f10',
    temaId: 'srv-municipal',
    frente: 'Questão sobre licença ou afastamento municipal: qual o primeiro passo?',
    verso:
      'Localizar no estatuto municipal citado no enunciado a hipótese literal. Não use a Lei 8.112 como substituta.',
  },

  /* ---------- srv-ebserh (complemento) ---------- */
  {
    id: 'srv-ebserh-f08',
    temaId: 'srv-ebserh',
    frente: 'Órgão de supervisão estratégica da Ebserh, segundo o estatuto',
    verso: 'Conselho de Administração.',
    fonte: 'Estatuto Social da Ebserh',
  },
  {
    id: 'srv-ebserh-f09',
    temaId: 'srv-ebserh',
    frente: 'Presente de alto valor de fornecedor a servidor da Ebserh: como o código trata?',
    verso:
      'Pode configurar conflito de interesses e violação aos princípios éticos da instituição.',
    fonte: 'Código de Ética e Conduta da Ebserh',
  },
  {
    id: 'srv-ebserh-f10',
    temaId: 'srv-ebserh',
    frente: 'Apuração formal de conduta de empregado da Ebserh: qual instrumento?',
    verso: 'Sindicância ou processo administrativo disciplinar, com contraditório e ampla defesa.',
  },
];
