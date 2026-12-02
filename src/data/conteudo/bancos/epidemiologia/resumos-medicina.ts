import type { ResumoTema } from '../../../types';

/* Nenhuma destas fontes foi conferida online nesta rodada: as definições de DATASUS, CID-10, ODS e PNUD são de referência,
 * e os livros e artigos clássicos (Omran, Bradford Hill, Medronho, Gordis) são doutrinários. Revisor: conferir os números. */
const DATASUS =
  'BRASIL. Ministério da Saúde. DATASUS: Sistema de Informações sobre Mortalidade (SIM), Sistema de Informações sobre Nascidos Vivos (Sinasc) e Indicadores e Dados Básicos (IDB).';
const OMRAN =
  'OMRAN, A. R. The epidemiologic transition: a theory of the epidemiology of population change. The Milbank Memorial Fund Quarterly, 1971 (referência doutrinária).';
const ODS =
  'ONU. Objetivos de Desenvolvimento Sustentável, ODS 3, meta 3.1 (razão de mortalidade materna abaixo de 70 por 100.000 nascidos vivos até 2030).';
const CID10 =
  'OMS. Classificação Estatística Internacional de Doenças e Problemas Relacionados à Saúde (CID-10), capítulo XV, definições de óbito materno.';
const PNUD =
  'PNUD. Relatório de Desenvolvimento Humano: metodologia do Índice de Desenvolvimento Humano (faixas de classificação).';
const MEDRONHO = 'MEDRONHO, R. A. et al. (org.). Epidemiologia. São Paulo: Atheneu (referência doutrinária).';
const GORDIS = 'GORDIS, L. Epidemiologia. Rio de Janeiro: Elsevier (referência doutrinária).';
const BRADFORD =
  'BRADFORD HILL, A. The environment and disease: association or causation? Proceedings of the Royal Society of Medicine, 1965 (referência doutrinária).';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- epi-indicadores ---------- */
  {
    temaId: 'epi-indicadores',
    titulo: 'Indicadores de saúde e transição epidemiológica',
    resumo:
      'A banca cobra o numerador, o denominador e o multiplicador de cada coeficiente (mortalidade infantil, neonatal, materna e geral, letalidade e proporcional), a diferença entre incidência e prevalência e as eras da transição epidemiológica de Omran.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Indicador de saúde** é uma medida-resumo que traduz a situação de um grupo, como a mortalidade de uma população ou a frequência de uma doença. A maioria é **coeficiente** ou **taxa**: uma razão entre um número de eventos e uma população de referência, multiplicada por uma potência de 10 (100, 1.000 ou 100.000) para que o resultado seja legível. Em prova, a pergunta costuma ser qual é o **numerador**, qual é o **denominador** e qual é o **multiplicador**.\n\n**Mortalidade** conta óbitos; **morbidade** conta adoecimento, ou seja, casos. Na morbidade, a distinção central é entre **incidência** e **prevalência**. A incidência mede **casos novos** em um período, sobre a população sob risco: é um fluxo. A prevalência mede **casos existentes** em um momento ou período, sobre a população total: é um estoque. Por isso a prevalência depende da duração. Uma doença crônica pode ter incidência baixa e prevalência alta, porque os casos se acumulam ao longo dos anos.\n\nOs dados de mortalidade vêm do **Sistema de Informações sobre Mortalidade (SIM)**, alimentado pela declaração de óbito, e os de nascimentos, do **Sistema de Informações sobre Nascidos Vivos (Sinasc)**, alimentado pela declaração de nascido vivo. **Esperança de vida ao nascer** é o número médio de anos que um recém-nascido viveria se as taxas de mortalidade do período se mantivessem (conceito de tábua de vida). O **IDH**, do PNUD, combina **renda, educação e longevidade** numa escala de 0 a 1. As faixas são: muito alto (0,800 ou mais), alto (0,700 a 0,799), médio (0,550 a 0,699) e baixo (abaixo de 0,550). O IDH é um índice de desenvolvimento, e a saúde entra nele como uma de três dimensões.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Indicadores de mortalidade, letalidade e proporção',
          colunas: ['Indicador', 'Fórmula', 'O que mede', 'Pegadinha'],
          linhas: [
            [
              'Taxa de mortalidade infantil',
              'Óbitos de menores de 1 ano ÷ nascidos vivos × 1.000',
              'Risco de morrer no primeiro ano de vida',
              'O denominador é o número de nascidos vivos, e não a população total',
            ],
            [
              'Mortalidade neonatal',
              'Óbitos de 0 a 27 dias ÷ nascidos vivos × 1.000',
              'Parte da mortalidade infantil no primeiro mês',
              'Precoce: 0 a 6 dias. Tardia: 7 a 27 dias',
            ],
            [
              'Mortalidade pós-neonatal',
              'Óbitos de 28 dias a menos de 1 ano ÷ nascidos vivos × 1.000',
              'Parte da mortalidade infantil após o primeiro mês',
              'Neonatal somada à pós-neonatal dá a mortalidade infantil',
            ],
            [
              'Razão de mortalidade materna',
              'Óbitos maternos ÷ nascidos vivos × 100.000',
              'Risco de morte por causa ligada à gestação',
              'Inclui o período até 42 dias após o fim da gestação',
            ],
            [
              'Coeficiente de mortalidade geral',
              'Total de óbitos ÷ população × 1.000',
              'Risco de morte da população como um todo',
              'Não ajusta por idade; comparar populações exige padronização',
            ],
            [
              'Taxa de letalidade',
              'Óbitos por uma doença ÷ casos dessa doença × 100',
              'Gravidade da doença entre os doentes',
              'Não é risco na população; depende do diagnóstico e do acesso ao tratamento',
            ],
            [
              'Mortalidade proporcional',
              'Óbitos por uma causa ÷ total de óbitos × 100',
              'Peso relativo de uma causa no conjunto dos óbitos',
              'Não mede risco; sobe quando outra causa cai',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Era das pestes e fomes:** mortalidade alta e esperança de vida baixa. Predominam as doenças infecciosas e as carências nutricionais, e a morte atinge sobretudo as crianças.',
          '**Era das pandemias em recuo:** a mortalidade cai e a esperança de vida sobe. As infecções continuam importantes, mas já estão controladas em grande parte, e as doenças crônicas começam a ganhar peso.',
          '**Era das doenças degenerativas e produzidas pelo homem:** predominam as doenças crônico-degenerativas (cardiovasculares, neoplasias, diabetes) e as causas externas, como acidentes e violências. Com o envelhecimento, cresce a demanda por cuidado crônico.',
          '**Quarta fase:** revisões posteriores da teoria propõem uma fase de degenerativas adiadas, em que a morte por doença crônica ocorre cada vez mais tarde. Em prova, a versão clássica tem três eras.',
          '**No Brasil:** convivem as três situações. A **tripla carga de doenças** reúne infecciosas e carenciais, crônicas e causas externas. A **polarização epidemiológica** descreve o contraste entre grupos sociais ou regiões em fases diferentes da transição.',
        ],
      },
      {
        tipo: 'formula',
        formula: 'TMI = (óbitos de menores de 1 ano ÷ nascidos vivos no mesmo período) × 1.000',
        legenda:
          'Taxa de mortalidade infantil por mil nascidos vivos. A neonatal e a pós-neonatal dividem o mesmo numerador, e a soma das duas é a mortalidade infantil.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Calculando a mortalidade infantil',
        enunciado:
          'Em um município, nasceram 4.000 crianças vivas em 2025. Morreram 80 crianças com menos de 1 ano: 50 nos primeiros 27 dias de vida e 30 entre 28 dias e 1 ano. Calcule a taxa de mortalidade infantil, a neonatal e a pós-neonatal.',
        resolucao:
          'TMI = 80 ÷ 4.000 × 1.000 = **20 por mil nascidos vivos**. Neonatal = 50 ÷ 4.000 × 1.000 = **12,5 por mil**. Pós-neonatal = 30 ÷ 4.000 × 1.000 = **7,5 por mil**. Conferência: 12,5 + 7,5 = 20. Se a alternativa usar a população total como denominador, ela está errada, mesmo que o número pareça plausível.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Incidência e prevalência',
        enunciado:
          'Em uma cidade de 100.000 habitantes, 500 pessoas desenvolveram diabetes ao longo de 2025. No fim do ano, 8.000 pessoas convivem com a doença. Qual é a incidência anual aproximada e por que a prevalência é tão maior?',
        resolucao:
          'A incidência é 500 ÷ 100.000 × 1.000 = **5 por mil ao ano**, aproximadamente, já que se considera a população sem diabetes no início do ano. A prevalência é 8.000 ÷ 100.000 × 1.000 = **80 por mil**. A diferença vem da duração: cada caso novo permanece como caso prevalente por anos, e os casos se acumulam.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) na taxa de mortalidade infantil, o denominador são os **nascidos vivos**, e não a população total; (b) **letalidade** é calculada sobre os doentes, e **mortalidade** sobre a população, então uma doença pode ter letalidade alta e mortalidade baixa; (c) **mortalidade proporcional** indica o peso de uma causa, não o risco; (d) neonatal vai de 0 a 27 dias, sendo precoce de 0 a 6 dias e tardia de 7 a 27 dias; (e) o **óbito materno** ocorre durante a gestação ou até 42 dias após o seu fim, e o **óbito materno tardio** ocorre entre 43 dias e 1 ano depois do fim da gestação (CID-10); (f) prevalência depende da duração, e incidência não. Antes de escolher a alternativa, identifique o numerador, o denominador e o multiplicador.',
      },
    ],
    fontes: [DATASUS, OMRAN, ODS, CID10, PNUD, MEDRONHO],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- epi-estudos ---------- */
  {
    temaId: 'epi-estudos',
    titulo: 'Desenhos de estudo, medidas de associação e testes diagnósticos',
    resumo:
      'A banca cobra qual desenho responde a cada pergunta (coorte mede incidência e risco relativo; caso-controle mede odds ratio; transversal mede prevalência), o cálculo de RR, OR e dos quatro indicadores de um teste diagnóstico, além dos vieses e da confusão.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Os desenhos se dividem em **observacionais**, em que o pesquisador apenas observa (coorte, caso-controle, transversal e ecológico), e **experimentais**, em que ele aloca a intervenção (ensaio clínico). O que muda de um desenho para outro é o sentido em que a análise caminha. Na **coorte**, parte-se da exposição e segue-se até o desfecho, o que permite medir **incidência** e **risco relativo (RR)**. No **caso-controle**, parte-se do desfecho: escolhem-se casos e controles e investiga-se a exposição passada. Como o pesquisador fixa o número de casos, não calcula incidência; a medida é o **odds ratio (OR)**. No **transversal**, exposição e desfecho são medidos ao mesmo tempo. A medida é a **prevalência**, e não há como garantir que a exposição veio antes.\n\nO **ensaio clínico randomizado** é o padrão-ouro para avaliar a eficácia de uma intervenção, porque a randomização distribui de forma aleatória fatores conhecidos e desconhecidos entre os grupos. Já o **estudo ecológico** analisa grupos, como municípios ou países, e não indivíduos. Por isso está sujeito à **falácia ecológica**: a associação observada no grupo não vale necessariamente para cada pessoa.\n\nOs **testes diagnósticos** são avaliados contra um padrão de referência (padrão-ouro). Os resultados ficam em quatro células: **VP** (verdadeiros positivos), **FP** (falsos positivos), **VN** (verdadeiros negativos) e **FN** (falsos negativos). A **sensibilidade** e a **especificidade** são propriedades do teste. O **valor preditivo** depende também da prevalência da doença na população testada.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Desenhos de estudo: direção, medida e limite',
          colunas: ['Desenho', 'Direção', 'Medida principal', 'Limite ou pegadinha'],
          linhas: [
            [
              'Coorte',
              'Exposição → desfecho',
              'Incidência e risco relativo (RR)',
              'Caro e demorado para doenças raras; boa sequência temporal',
            ],
            [
              'Caso-controle',
              'Desfecho → exposição',
              'Odds ratio (OR)',
              'Não calcula incidência; a escolha do controle é o ponto crítico',
            ],
            [
              'Transversal',
              'Exposição e desfecho no mesmo momento',
              'Prevalência e razão de prevalência',
              'Não estabelece causa, porque não há sequência temporal',
            ],
            [
              'Ecológico',
              'Grupos (médias ou taxas)',
              'Medidas coletivas',
              'Falácia ecológica: o resultado do grupo não vale para o indivíduo',
            ],
            [
              'Ensaio clínico randomizado',
              'Intervenção alocada pelo pesquisador',
              'Redução de risco e eficácia',
              'Padrão-ouro para eficácia, mas caro e sujeito a limites éticos',
            ],
          ],
        },
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Tabela 2×2 para medidas de associação (a, b, c, d)',
          colunas: ['Grupo', 'Com o desfecho', 'Sem o desfecho'],
          linhas: [
            ['Expostos', 'a', 'b'],
            ['Não expostos', 'c', 'd'],
          ],
          nota: 'Em teste diagnóstico, as linhas são o resultado do teste, e as células recebem os nomes VP, FP, FN e VN.',
        },
      },
      {
        tipo: 'formula',
        formula: 'RR = [a ÷ (a + b)] ÷ [c ÷ (c + d)]',
        legenda:
          'Risco relativo, usado na coorte: risco nos expostos dividido pelo risco nos não expostos. RR maior que 1 indica fator de risco; menor que 1, proteção.',
      },
      {
        tipo: 'formula',
        formula: 'OR = (a × d) ÷ (b × c)',
        legenda:
          'Odds ratio, ou razão de chances, usado no caso-controle. Em doença rara, o OR se aproxima do RR.',
      },
      {
        tipo: 'formula',
        formula:
          'Sensibilidade = VP ÷ (VP + FN); Especificidade = VN ÷ (VN + FP); VPP = VP ÷ (VP + FP); VPN = VN ÷ (VN + FN)',
        legenda:
          'Sensibilidade e especificidade são propriedades do teste. VPP e VPN mudam com a prevalência da doença.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Viés de seleção:** os grupos comparados diferem pela forma como foram selecionados. Acontece na amostragem ou na inclusão no estudo.',
          '**Viés de informação:** erro na medida da exposição ou do desfecho. O exemplo clássico é o viés de memória: o caso lembra a exposição melhor do que o controle.',
          '**Confusão:** fator associado tanto à exposição quanto ao desfecho, que não é etapa intermediária entre eles. Controla-se por restrição, pareamento, estratificação ou análise multivariada. A randomização controla a confusão conhecida e a desconhecida.',
          '**Causalidade (Bradford Hill, 1965):** força, consistência, especificidade, temporalidade, gradiente dose-resposta, plausibilidade, coerência, evidência experimental e analogia. Só a **temporalidade** é indispensável: a causa precisa preceder o efeito.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Odds ratio em caso-controle',
        enunciado:
          'Um estudo caso-controle tem 100 casos e 100 controles. Entre os casos, 60 foram expostos ao fator e 40 não foram. Entre os controles, 30 foram expostos e 70 não foram. Calcule o OR.',
        resolucao:
          'Na tabela 2×2: a = 60 (expostos com a doença), b = 30 (expostos sem a doença), c = 40 (não expostos com a doença), d = 70 (não expostos sem a doença). OR = (60 × 70) ÷ (30 × 40) = 4.200 ÷ 1.200 = **3,5**. Os expostos têm 3,5 vezes mais chances de ter a doença. Como o número de casos foi fixado pelo pesquisador, esse desenho não permite calcular a incidência nem o RR.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Sensibilidade, especificidade e valores preditivos',
        enunciado:
          'Um teste rápido é aplicado em 1.000 pessoas. Cem têm a doença, confirmada pelo padrão-ouro, e 900 não têm. Entre os doentes, o teste dá positivo em 90. Entre os sadios, dá negativo em 810. Calcule a sensibilidade, a especificidade, o VPP e o VPN.',
        resolucao:
          'VP = 90; FN = 10; VN = 810; FP = 90. Sensibilidade = 90 ÷ 100 = **90%**. Especificidade = 810 ÷ 900 = **90%**. VPP = 90 ÷ (90 + 90) = **50%**: metade dos positivos é falsa. VPN = 810 ÷ (810 + 10) ≈ **98,8%**. Com prevalência de 10%, mesmo um teste com 90% de sensibilidade e de especificidade erra metade dos positivos.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **OR não é RR**. O OR só se aproxima do RR em doença rara, e em coorte a medida correta é o RR; (b) caso-controle não calcula incidência nem RR; (c) transversal não estabelece causa, porque a sequência temporal não é conhecida; (d) sensibilidade e especificidade não mudam com a prevalência, mas VPP e VPN mudam; (e) **SnNout**: teste muito sensível, quando negativo, ajuda a excluir a doença. **SpPin**: teste muito específico, quando positivo, ajuda a confirmar; (f) na tabela de um teste diagnóstico, as linhas são o resultado do teste, e não a exposição; nomeie as células como VP, FP, FN e VN.',
      },
    ],
    fontes: [BRADFORD, GORDIS, MEDRONHO],
    atualizadoEm: '2026-12-02',
  },
];
