import type { Flashcard } from '../../../types';

export const FLASHCARDS_MEDICINA: Flashcard[] = [
  /* ---------- epi-indicadores ---------- */
  {
    id: 'epi-indicadores-f01',
    temaId: 'epi-indicadores',
    frente: 'Como se calcula a taxa de mortalidade infantil?',
    verso: '(Óbitos de menores de 1 ano ÷ nascidos vivos no mesmo período) × 1.000.',
    fonte: 'DATASUS (SIM e Sinasc)',
  },
  {
    id: 'epi-indicadores-f02',
    temaId: 'epi-indicadores',
    frente: 'Qual é o denominador da taxa de mortalidade infantil?',
    verso: 'Os nascidos vivos no período, e não a população total.',
  },
  {
    id: 'epi-indicadores-f03',
    temaId: 'epi-indicadores',
    frente: 'Qual é o período da mortalidade neonatal?',
    verso: 'De 0 a 27 dias de vida. Precoce: 0 a 6 dias. Tardia: 7 a 27 dias.',
  },
  {
    id: 'epi-indicadores-f04',
    temaId: 'epi-indicadores',
    frente: 'Qual é o período da mortalidade pós-neonatal?',
    verso: 'De 28 dias a menos de 1 ano. Neonatal somada à pós-neonatal dá a mortalidade infantil.',
  },
  {
    id: 'epi-indicadores-f05',
    temaId: 'epi-indicadores',
    frente: 'Como se calcula a razão de mortalidade materna?',
    verso: '(Óbitos maternos ÷ nascidos vivos) × 100.000.',
  },
  {
    id: 'epi-indicadores-f06',
    temaId: 'epi-indicadores',
    frente: 'Quando um óbito é considerado materno, segundo a CID-10?',
    verso:
      'Durante a gestação ou até 42 dias após o seu fim, por causa ligada ou agravada pela gestação ou pelo seu manejo, excluídas causas acidentais ou incidentais.',
    fonte: 'OMS, CID-10, capítulo XV',
  },
  {
    id: 'epi-indicadores-f07',
    temaId: 'epi-indicadores',
    frente: 'Qual é a meta do ODS 3 para a razão de mortalidade materna?',
    verso: 'Menos de 70 óbitos maternos por 100.000 nascidos vivos até 2030 (meta 3.1).',
    fonte: 'ONU, ODS 3, meta 3.1',
  },
  {
    id: 'epi-indicadores-f08',
    temaId: 'epi-indicadores',
    frente: 'Qual a diferença entre incidência e prevalência?',
    verso:
      'Incidência: casos novos em um período, um fluxo. Prevalência: casos existentes em um momento ou período, um estoque.',
  },
  {
    id: 'epi-indicadores-f09',
    temaId: 'epi-indicadores',
    frente: 'Por que a prevalência de uma doença crônica costuma ser alta mesmo com incidência baixa?',
    verso: 'Porque a duração é longa: os casos se acumulam ao longo dos anos.',
  },
  {
    id: 'epi-indicadores-f10',
    temaId: 'epi-indicadores',
    frente: 'Como se calcula a taxa de letalidade?',
    verso:
      '(Óbitos por uma doença ÷ casos dessa doença) × 100. Mede a gravidade entre os doentes, e não o risco na população.',
  },
  {
    id: 'epi-indicadores-f11',
    temaId: 'epi-indicadores',
    frente: 'A mortalidade proporcional mede risco?',
    verso:
      'Não. Ela mede o peso de uma causa no total de óbitos: (óbitos por essa causa ÷ total de óbitos) × 100. Sobe quando outra causa cai.',
  },
  {
    id: 'epi-indicadores-f12',
    temaId: 'epi-indicadores',
    frente: 'O coeficiente de mortalidade geral é ajustado por idade?',
    verso: 'Não. Comparar populações com estruturas etárias diferentes exige padronização por idade.',
  },
  {
    id: 'epi-indicadores-f13',
    temaId: 'epi-indicadores',
    frente: 'O que é a transição epidemiológica?',
    verso:
      'Mudança do perfil de morbimortalidade: das doenças infecciosas e carenciais para as doenças crônico-degenerativas e as causas externas.',
    fonte: 'OMRAN, 1971 (referência doutrinária)',
  },
  {
    id: 'epi-indicadores-f14',
    temaId: 'epi-indicadores',
    frente: 'Quais são as três eras da transição epidemiológica de Omran?',
    verso:
      'Era das pestes e fomes; era das pandemias em recuo; era das doenças degenerativas e produzidas pelo homem.',
    fonte: 'OMRAN, 1971 (referência doutrinária)',
  },
  {
    id: 'epi-indicadores-f15',
    temaId: 'epi-indicadores',
    frente: 'O que é a tripla carga de doenças?',
    verso:
      'A convivência de doenças infecciosas e carenciais, doenças crônicas e causas externas, como acidentes e violências.',
  },
  {
    id: 'epi-indicadores-f16',
    temaId: 'epi-indicadores',
    frente: 'O que é a esperança de vida ao nascer?',
    verso:
      'O número médio de anos que um recém-nascido viveria, mantidas as taxas de mortalidade do período (conceito de tábua de vida).',
  },
  {
    id: 'epi-indicadores-f17',
    temaId: 'epi-indicadores',
    frente: 'Quais são as faixas de classificação do IDH?',
    verso: 'Muito alto: 0,800 ou mais. Alto: 0,700 a 0,799. Médio: 0,550 a 0,699. Baixo: abaixo de 0,550.',
    fonte: 'PNUD, Relatório de Desenvolvimento Humano',
  },
  {
    id: 'epi-indicadores-f18',
    temaId: 'epi-indicadores',
    frente: 'Quais dimensões formam o IDH?',
    verso: 'Renda, educação e longevidade, medida pela esperança de vida ao nascer.',
    fonte: 'PNUD, Relatório de Desenvolvimento Humano',
  },

  /* ---------- epi-estudos ---------- */
  {
    id: 'epi-estudos-f01',
    temaId: 'epi-estudos',
    frente: 'Qual desenho mede incidência e risco relativo?',
    verso: 'Coorte: a exposição vem antes e o grupo é acompanhado até o desfecho.',
  },
  {
    id: 'epi-estudos-f02',
    temaId: 'epi-estudos',
    frente: 'Qual desenho mede odds ratio?',
    verso: 'Caso-controle: parte do desfecho, compara casos e controles e investiga a exposição passada.',
  },
  {
    id: 'epi-estudos-f03',
    temaId: 'epi-estudos',
    frente: 'Qual desenho mede prevalência?',
    verso:
      'Transversal: exposição e desfecho são medidos no mesmo momento. Não estabelece sequência temporal.',
  },
  {
    id: 'epi-estudos-f04',
    temaId: 'epi-estudos',
    frente: 'O que é falácia ecológica?',
    verso: 'Atribuir a um indivíduo uma associação observada apenas no grupo, típica do estudo ecológico.',
  },
  {
    id: 'epi-estudos-f05',
    temaId: 'epi-estudos',
    frente: 'Qual é o padrão-ouro para avaliar a eficácia de uma intervenção?',
    verso:
      'Ensaio clínico randomizado. A randomização distribui aleatoriamente os fatores conhecidos e desconhecidos.',
  },
  {
    id: 'epi-estudos-f06',
    temaId: 'epi-estudos',
    frente: 'Como se calcula o risco relativo na tabela 2×2?',
    verso:
      'RR = [a ÷ (a + b)] ÷ [c ÷ (c + d)]. Risco nos expostos dividido pelo risco nos não expostos. Onde a e c são os casos, e b e d os não casos.',
  },
  {
    id: 'epi-estudos-f07',
    temaId: 'epi-estudos',
    frente: 'Como se calcula o odds ratio na tabela 2×2?',
    verso: 'OR = (a × d) ÷ (b × c). Em doença rara, o OR se aproxima do RR.',
  },
  {
    id: 'epi-estudos-f08',
    temaId: 'epi-estudos',
    frente: 'O que é viés de seleção?',
    verso: 'Erro na amostragem ou na inclusão: os grupos comparados diferem pela forma como foram selecionados.',
  },
  {
    id: 'epi-estudos-f09',
    temaId: 'epi-estudos',
    frente: 'O que é viés de informação? Dê um exemplo.',
    verso:
      'Erro na medida da exposição ou do desfecho. Exemplo: viés de memória, em que o caso lembra a exposição melhor do que o controle.',
  },
  {
    id: 'epi-estudos-f10',
    temaId: 'epi-estudos',
    frente: 'O que é confusão e como se controla?',
    verso:
      'Fator associado à exposição e ao desfecho, sem ser etapa intermediária entre eles. Controla-se por restrição, pareamento, estratificação ou análise multivariada.',
  },
  {
    id: 'epi-estudos-f11',
    temaId: 'epi-estudos',
    frente: 'Quais são os critérios de causalidade de Bradford Hill?',
    verso:
      'Força, consistência, especificidade, temporalidade, gradiente dose-resposta, plausibilidade, coerência, evidência experimental e analogia. Só a temporalidade é indispensável.',
    fonte: 'BRADFORD HILL, 1965 (referência doutrinária)',
  },
  {
    id: 'epi-estudos-f12',
    temaId: 'epi-estudos',
    frente: 'Qual é a fórmula da sensibilidade?',
    verso: 'VP ÷ (VP + FN). É a proporção de doentes que o teste identifica como positivos.',
  },
  {
    id: 'epi-estudos-f13',
    temaId: 'epi-estudos',
    frente: 'Qual é a fórmula da especificidade?',
    verso: 'VN ÷ (VN + FP). É a proporção de sadios que o teste identifica como negativos.',
  },
  {
    id: 'epi-estudos-f14',
    temaId: 'epi-estudos',
    frente: 'Qual é a fórmula do valor preditivo positivo e do que ele depende?',
    verso:
      'VPP = VP ÷ (VP + FP). Depende da prevalência da doença na população testada, além da sensibilidade e da especificidade.',
  },
  {
    id: 'epi-estudos-f15',
    temaId: 'epi-estudos',
    frente: 'Qual é a fórmula do valor preditivo negativo?',
    verso: 'VPN = VN ÷ (VN + FN). É a probabilidade de estar sadio quando o teste dá negativo.',
  },
  {
    id: 'epi-estudos-f16',
    temaId: 'epi-estudos',
    frente: 'O que significam as regras SnNout e SpPin?',
    verso:
      'SnNout: teste muito sensível, quando negativo, ajuda a excluir a doença. SpPin: teste muito específico, quando positivo, ajuda a confirmá-la.',
  },
  {
    id: 'epi-estudos-f17',
    temaId: 'epi-estudos',
    frente: 'Sensibilidade e especificidade mudam com a prevalência da doença?',
    verso: 'Não, são propriedades do teste. Já o VPP e o VPN mudam com a prevalência.',
  },
  {
    id: 'epi-estudos-f18',
    temaId: 'epi-estudos',
    frente: 'Por que o estudo transversal não estabelece causa?',
    verso:
      'Exposição e desfecho são medidos ao mesmo tempo, então não se sabe a sequência temporal. A causalidade reversa é possível.',
  },
];
