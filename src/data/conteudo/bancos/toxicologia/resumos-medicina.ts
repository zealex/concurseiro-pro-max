import type { ResumoTema } from '../../../types';

const NR07 = 'NR-07 (PCMSO), Anexo I: Portaria MTP 567/2022';
const IARC = 'IARC, Monographs (classificação carcinogênica, grupo 1)';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- tox-metais ---------- */
  {
    temaId: 'tox-metais',
    titulo: 'Metais: chumbo, mercúrio, cádmio, cromo e manganês',
    resumo:
      'A banca cobra o quadro clínico de cada metal, o indicador biológico que a NR-07 traz para ele e as lacunas da norma: manganês e mercúrio orgânico não têm IBE no Anexo I.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Os metais cobrados em prova têm três perguntas em comum: **qual é o quadro clínico**, **qual é o indicador biológico** e **o que a NR-07 traz para ele**. São tóxicos **cumulativos**: alguns se depositam em ossos e tecidos e continuam ligados ao organismo muito depois do contato, o que explica os sinais tardios.\n\nO **chumbo** é o caso clássico e atinge vários sistemas. Ele **inibe a ALA-desidratase**, enzima da síntese do heme, e por isso o **ácido delta-aminolevulínico urinário (ALA-U)** sobe. A anemia costuma ser **hipocrômica**, com **basofilia pontilhada** dos eritrócitos. A **linha de Burton**, depósito de sulfeto de chumbo na margem gengival, é o sinal clássico de intoxicação. Entre as manifestações mais cobradas estão a **cólica saturnina**, a **neuropatia motora**, com punho ou pé caído, e a nefropatia. O **Pb-S** (chumbo no sangue) reflete a fração circulante e a exposição recente; o estoque fica no osso.\n\nO **mercúrio** tem três formas com efeitos distintos. O **mercúrio metálico**, inalado como vapor, causa o **mercurialismo**, com tremor, **eritismo** (rubor e alteração do humor), gengivite e estomatite. O **mercúrio inorgânico**, na forma de sais, é nefrotóxico e leva à necrose tubular. O **metilmercúrio**, orgânico, causa parestesias, ataxia, **constrição concêntrica do campo visual** e surdez; foi o agente da tragédia de Minamata.\n\nO **cádmio** é **carcinógeno humano** e atinge principalmente o túbulo renal proximal. O sinal precoce é a **proteinúria de baixo peso molecular**. Pode causar enfisema e osteomalácia, o quadro da doença de itai-itai.\n\nO **cromo** exige separar as valências. O **trivalente** é nutriente essencial. O **hexavalente** é o tóxico: causa dermatite, **úlcera e perfuração do septo nasal**, asma e câncer de pulmão.\n\nO **manganês** atinge os gânglios da base e produz o **manganismo**, um quadro parkinsoniano. Como nenhum desses sinais é patognomônico, o diagnóstico combina história de exposição, quadro clínico e indicador.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Metais: quadro clínico, indicador da NR-07 e pegadinha',
          colunas: ['Metal', 'Quadro clínico-chave', 'Indicador (NR-07, Anexo I)', 'Pegadinha'],
          linhas: [
            [
              'Chumbo inorgânico',
              'Anemia hipocrômica com basofilia pontilhada, linha de Burton, cólica saturnina, neuropatia motora',
              'Pb-S: 60 µg/100 mL e ALA-U: 10 mg/g de creatinina (Quadro 2, NC)',
              'Pb-S a partir de 30 µg/100 mL em mulher em idade fértil obriga o afastamento',
            ],
            [
              'Mercúrio metálico',
              'Tremor, eritismo, gengivite, estomatite',
              'Mercúrio na urina: 20 µg/g de creatinina (Quadro 1, AJ)',
              'Mercúrio inorgânico e metilmercúrio não constam no Anexo I',
            ],
            [
              'Cádmio',
              'Proteinúria tubular, enfisema, osteomalácia; carcinógeno',
              'Cádmio na urina: 5 µg/g de creatinina (Quadro 2, NC)',
              'Quadro 2 tem significado clínico',
            ],
            [
              'Cromo hexavalente',
              'Dermatite, úlcera e perfuração do septo nasal, asma, câncer de pulmão',
              'Cromo na urina: 25 µg/L (FJFS) e 10 µg/L (AJ-FJ), Quadro 1',
              'O trivalente é nutriente; o tóxico é o hexavalente',
            ],
            [
              'Manganês',
              'Manganismo: quadro parkinsoniano por acometimento dos gânglios da base',
              'Não consta no Anexo I',
              'Lacuna da norma: não há IBE para monitorar',
            ],
          ],
          nota: 'Quadro 1 (IBE/EE): exposição excessiva, sem significado diagnóstico. Quadro 2 (IBE/SC): significado clínico. NC: coleta em qualquer momento. AJ: antes da jornada. FJFS: final do último dia da semana. AJ-FJ: diferença entre antes e depois da jornada.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Quadro 2 (IBE/SC)**: Pb-S e ALA-U do chumbo e o cádmio urinário têm significado clínico. Todos são coletados em qualquer momento (NC).',
          '**Mulher em idade fértil**: Pb-S a partir de 30 µg/100 mL obriga o afastamento da exposição ao chumbo, mesmo abaixo do valor geral de 60 µg/100 mL.',
          '**Mercúrio metálico**: indicador urinário de 20 µg/g de creatinina, coletado antes da jornada (AJ). Quadro 1.',
          '**Cromo hexavalente**: urina, 25 µg/L no final do último dia da semana (FJFS), e 10 µg/L na diferença entre antes e depois da jornada (AJ-FJ). Quadro 1.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Chumbo em trabalhadora em idade fértil',
        enunciado:
          'Trabalhadora de 27 anos, em idade fértil, exposta ao chumbo em uma fábrica de baterias. O exame de rotina mostra Pb-S de 32 µg/100 mL. Qual é a conduta à luz da NR-07?',
        resolucao:
          'O valor está abaixo de 60 µg/100 mL, mas a regra específica para mulheres em idade fértil manda **afastar da exposição** a partir de 30 µg/100 mL. Nesse caso, o valor geral de 60 não serve de referência. A coleta é não crítica (NC), ou seja, pode ser feita em qualquer momento.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o **Quadro 2** tem significado clínico; quem está no **Quadro 1** indica exposição excessiva, sem valor diagnóstico. (b) A **ALA-U** é indicador de efeito bioquímico, pela inibição da ALA-desidratase, e não de exposição. (c) A **linha de Burton** é sinal gengival, não anêmico: não a confunda com a basofilia pontilhada. (d) O **cromo trivalente** é essencial; o carcinogênico é o **hexavalente**. (e) O **manganês** não tem IBE no Anexo I, e o **mercúrio orgânico** também não consta. Guarde os números: 60 µg/100 mL (Pb-S), 30 µg/100 mL (mulher em idade fértil) e 20 µg/g (mercúrio metálico urinário).',
      },
    ],
    fontes: [NR07, IARC],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- tox-solventes ---------- */
  {
    temaId: 'tox-solventes',
    titulo: 'Solventes orgânicos: benzeno, tolueno, xilenos e n-hexano',
    resumo:
      'A banca cobra o alvo de cada solvente (benzeno na medula, tolueno no sistema nervoso, n-hexano na polineuropatia), o indicador urinário correspondente na NR-07 e a regra de que todos esses indicadores são do Quadro 1, sem valor diagnóstico.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Os **solventes orgânicos** são lipossolúveis: atravessam a pele e os pulmões e se distribuem para o sistema nervoso e o tecido gorduroso. Por isso, a prova cobra o **órgão-alvo** de cada um, mais do que a fórmula química.\n\nO **benzeno** é o mais cobrado. É **carcinógeno humano** e ataca a medula óssea: causa **aplasia medular**, **pancitopenia** e **leucemia mieloide aguda**. A NR-07 traz dois metabólitos urinários específicos, o **ácido S-fenilmercaptúrico (S-PMA)** e o **ácido trans,trans-mucônico (TTMA)**, medidos no final da jornada.\n\nO **tolueno** é o típico tóxico do **sistema nervoso central**: causa narcose, cefaleia e alterações cognitivas, além de ototoxicidade, e pode produzir acidose tubular renal. O **xileno** segue a mesma linha, com ação no SNC e irritação de mucosas.\n\nO **n-hexano** tem efeito próprio: **polineuropatia distal sensitivo-motora**, que começa nos pés e nas mãos e pode levar a marcha atáxica e fraqueza distal. O metabólito que indica exposição é a **2,5-hexanodiona**. A **metiletilcetona (MEK)** é descrita como potencializadora dessa neurotoxicidade, e também tem indicador na norma.\n\nO **estireno** é metabolizado a **ácido mandélico** e **ácido fenilglioxílico**, medidos juntos na urina. O **tricloroetileno** é indicado pelo **ácido tricloroacético** urinário e pelo tricloroetanol no sangue.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Solventes: órgão-alvo, indicador e coleta (NR-07, Anexo I)',
          colunas: ['Solvente', 'Alvo principal', 'Indicador (Quadro 1)', 'Coleta'],
          linhas: [
            [
              'Benzeno',
              'Medula: aplasia, pancitopenia, leucemia',
              'S-PMA: 45 µg/g de creatinina; TTMA: 750 µg/g de creatinina (urina)',
              'FJ',
            ],
            [
              'Tolueno',
              'Sistema nervoso central; ototoxicidade',
              'Tolueno no sangue: 0,02 mg/L; tolueno na urina: 0,03 mg/L; orto-cresol na urina: 0,3 mg/g de creatinina',
              'AJFS (sangue); FJ (urina)',
            ],
            [
              'Xilenos',
              'Sistema nervoso central; mucosas',
              'Ácido metilhipúrico na urina: 1,5 g/g de creatinina',
              'FJ',
            ],
            [
              'n-Hexano',
              'Polineuropatia distal sensitivo-motora',
              '2,5-hexanodiona na urina: 0,5 mg/L',
              'FJ (sem hidrólise)',
            ],
            [
              'Estireno',
              'Sistema nervoso central; mucosas',
              'Ácidos mandélico + fenilglioxílico na urina: 400 mg/g de creatinina',
              'FJ',
            ],
            [
              'Tricloroetileno',
              'Sistema nervoso central, fígado; sensibilização cardíaca',
              'Ácido tricloroacético na urina: 15 mg/L; tricloroetanol no sangue: 0,5 mg/L',
              'FJFS',
            ],
            [
              'Metiletilcetona',
              'Irritação de mucosas; potencializa a neurotoxicidade do n-hexano',
              'MEK na urina: 2 mg/L',
              'FJ',
            ],
          ],
          nota: 'Todos os indicadores acima são do Quadro 1 (IBE/EE), que sinaliza exposição excessiva e não tem significado diagnóstico. FJ: final da jornada. FJFS: final do último dia da semana. AJFS: início da última jornada da semana. H: exige hidrólise. SH: sem hidrólise.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Quadro 1 para todos**: nenhum solvente desta tabela tem IBE/SC. Uma alteração só sinaliza exposição acima do esperado depois de descartadas outras fontes.',
          '**Benzeno (S-PMA)**: válido só para não fumantes (NF). O cigarro também eleva o metabólito, então o valor não se aplica ao fumante.',
          '**Hidrólise**: o orto-cresol exige hidrólise (H); a 2,5-hexanodiona é analisada sem hidrólise (SH).',
          '**Tolueno no sangue**: coleta no início da última jornada da semana (AJFS).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Interpretando a urina de um pintor',
        enunciado:
          'Pintor de automóveis, 40 anos, exposto a tolueno e xilenos em cabine sem ventilação adequada. No final da jornada de sexta-feira, a urina mostra orto-cresol de 0,4 mg/g de creatinina e ácido metilhipúrico de 1,0 g/g. Como interpretar?',
        resolucao:
          'O orto-cresol está **acima** do valor de referência de 0,3 mg/g e foi coletado no momento previsto. Como é IBE do **Quadro 1**, sinaliza **exposição excessiva ao tolueno**, sem diagnóstico. O ácido metilhipúrico está abaixo de 1,5 g/g e não indica excesso de xilenos. O resultado orienta a revisão da ventilação e a avaliação clínica pelo PCMSO, mas não fecha diagnóstico.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o **benzeno** causa leucemia e aplasia; o indicador específico é o S-PMA ou o TTMA, e o **fenol** urinário é inespecífico (Quadro 1, EPNE e NE). (b) O **n-hexano** causa polineuropatia, e o indicador é a 2,5-hexanodiona, **sem hidrólise**. (c) O **tolueno** age no SNC e é ototóxico; o indicador é o orto-cresol, **com hidrólise**. (d) O **xileno** tem como indicador o ácido metilhipúrico. (e) Todos os solventes desta lista estão no **Quadro 1**: nenhum tem significado clínico pela norma. (f) O S-PMA vale apenas para **não fumantes**.',
      },
    ],
    fontes: [NR07, IARC],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- tox-agrotoxicos ---------- */
  {
    temaId: 'tox-agrotoxicos',
    titulo: 'Agrotóxicos: organofosforados, carbamatos e paraquat',
    resumo:
      'A banca cobra o mecanismo de inibição da acetilcolinesterase, a diferença de reversibilidade entre organofosforados e carbamatos, a síndrome colinérgica, a regra da atividade basal das colinesterases na NR-07 e o paraquat, que não tem antídoto específico.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Os **organofosforados** e os **carbamatos** têm o mesmo alvo: a **acetilcolinesterase**, enzima que degrada a acetilcolina na fenda sináptica. Ao inibi-la, o agrotóxico faz a acetilcolina se acumular e superestimula os receptores muscarínicos e nicotínicos. O resultado é a **síndrome colinérgica**.\n\nA diferença entre as duas classes está na **reversibilidade**. O organofosforado **fosforila** a enzima e a inibição fica praticamente **irreversível** após o **envelhecimento** (aging), quando o complexo se estabiliza. A recuperação depende da síntese de enzima nova e leva semanas. O carbamato **carbamila** a enzima de forma **reversível**, e a atividade volta em horas a poucos dias. Por isso, o carbamato costuma ter quadro mais curto.\n\nA síndrome **muscarínica** tem sinais como miose, sialorreia, lacrimejamento, broncorreia e broncoespasmo, bradicardia, diarreia, vômitos e incontinência urinária. A **nicotínica** causa fasciculações, fraqueza muscular e risco de paralisia respiratória, que é o que mais ameaça a vida.\n\nO tratamento combina **atropina**, para bloquear os receptores muscarínicos, com a **oxima** (pralidoxima), para reativar a enzima nos casos de organofosforado. As doses e as indicações seguem o protocolo vigente.\n\nO **paraquat** é um herbicida da família dos bipiridílios, sem relação com a inibição da colinesterase. Concentra-se nas células pulmonares e causa **fibrose pulmonar** progressiva, além de lesão renal e hepática. **Não há antídoto específico**: o tratamento é de suporte, e a mortalidade é alta. Quem associa paraquat à colinesterase erra o mecanismo.\n\nNa vigilância, o IBE das colinesterases tem regra própria. A **atividade basal** é medida em trabalhador afastado dos inibidores por pelo menos **30 dias**. Depois, o valor de referência é **70%** da basal para a acetilcolinesterase eritrocitária e **60%** para a butilcolinesterase plasmática ou sérica.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Inibidores da colinesterase: mecanismo, reversibilidade e monitoração',
          colunas: ['Aspecto', 'Organofosforados', 'Carbamatos'],
          linhas: [
            ['Inibição da acetilcolinesterase', 'Fosforilação', 'Carbamilação'],
            [
              'Reversibilidade',
              'Praticamente irreversível após envelhecimento; regeneração em semanas',
              'Reversível; recuperação em horas a poucos dias',
            ],
            ['Tratamento', 'Atropina e oxima (pralidoxima), segundo o protocolo vigente', 'Atropina e suporte; oxima só se o protocolo indicar'],
            [
              'Monitoração (NR-07, Anexo I)',
              'Acetilcolinesterase eritrocitária: 70% da basal; butilcolinesterase: 60% (Quadro 2, FJ)',
              'Mesmo indicador: inseticidas inibidores da colinesterase (Quadro 2)',
            ],
          ],
          nota: 'Atividade basal: medida após pelo menos 30 dias sem exposição aos inibidores. Quadro 2 (IBE/SC): significado clínico. FJ: final da jornada.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Síndrome muscarínica**: miose, sialorreia, lacrimejamento, broncorreia e broncoespasmo, bradicardia, diarreia, vômitos e incontinência urinária.',
          '**Síndrome nicotínica**: fasciculações, fraqueza muscular e risco de paralisia respiratória.',
          '**Sem basal, sem referência**: a queda da colinesterase só é interpretável com a atividade basal pré-ocupacional. Por isso a regra dos 30 dias.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Intoxicação por organofosforado',
        enunciado:
          'Trabalhador de pulverização de lavoura usou organofosforado no dia anterior e apresenta sudorese, miose, salivação e fasciculações. No final da jornada, a atividade da acetilcolinesterase eritrocitária está em 55% da basal. Qual a interpretação e a conduta?',
        resolucao:
          'O quadro é compatível com **intoxicação colinérgica**: miose e salivação são sinais muscarínicos, e as fasciculações são nicotínicas. A atividade de 55% está abaixo do valor de referência de 70%, e esse indicador tem **significado clínico** (Quadro 2). A conduta é de emergência, com atropina e a oxima segundo o protocolo vigente, e a exposição deve ser suspensa. O IBE reforça a suspeita, mas o diagnóstico é clínico.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **organofosforado** fosforila e tem inibição irreversível após envelhecimento; **carbamato** carbamila e é reversível. (b) O **paraquat** não é anticolinesterásico: o alvo é o pulmão, e não há antídoto específico. (c) O IBE de colinesterase está no **Quadro 2**, e a atividade basal exige **30 dias** sem exposição. (d) Na síndrome, o efeito muscarínico responde à **atropina**; a fraqueza e a fasciculação nicotínicas levam à paralisia respiratória.',
      },
    ],
    fontes: [NR07],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- tox-gases ---------- */
  {
    temaId: 'tox-gases',
    titulo: 'Gases e asfixiantes: monóxido de carbono e cianeto',
    resumo:
      'A banca cobra o mecanismo de cada gás (o CO se liga à hemoglobina e o cianeto bloqueia a respiração celular), o erro da oximetria de pulso na intoxicação por CO, o IBE de carboxi-hemoglobina e a diferença entre os valores de não fumantes e de fumantes.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **monóxido de carbono** (CO) é um gás incolor e inodoro, produto da combustão incompleta. Liga-se à **hemoglobina** com afinidade muito maior que a do oxigênio, formando a **carboxi-hemoglobina** (COHb). Ainda desloca a curva de dissociação da oxi-hemoglobina para a esquerda, o que reduz a liberação de oxigênio aos tecidos. O resultado é uma **hipóxia de transporte**, sem cianose.\n\nO quadro é inespecífico: cefaleia, tontura, náuseas, confusão e, em casos graves, sintomas neurológicos e cardíacos. Quando várias pessoas adoecem no mesmo ambiente fechado, a suspeita deve ser de CO. A **oximetria de pulso** é a armadilha clássica: o aparelho lê a COHb como oxi-hemoglobina, e a saturação pode aparecer normal mesmo na intoxicação grave. A confirmação é feita pela **COHb** no sangue ou pelo CO no ar exalado.\n\nO tratamento é o **oxigênio** em alta concentração, com indicação de **oxigenoterapia hiperbárica** em casos graves, segundo o protocolo vigente.\n\nO **cianeto** atua de outro modo: inibe a **citocromo-oxidase** mitocondrial e interrompe a cadeia respiratória. A célula não consegue usar o oxigênio, e a hipóxia é **histotóxica**, com acidose láctica, mesmo com oxigênio sanguíneo normal. O cheiro de **amêndoas amargas** existe, mas nem todas as pessoas o percebem, o que torna o sinal pouco confiável. Os antídotos (hidroxocobalamina, tiossulfato de sódio e nitrito) são definidos no protocolo vigente.\n\nOs **asfixiantes simples** (nitrogênio, gás carbônico, metano) não têm toxicidade própria: deslocam o oxigênio do ar. O risco está em silos, poços e tanques, onde a perda de consciência vem sem aviso. Os **asfixiantes químicos**, como CO e cianeto, são tóxicos por si.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Gases: mecanismo, armadilha e indicador',
          colunas: ['Gás', 'Mecanismo', 'Armadilha', 'Indicador (NR-07, Anexo I)'],
          linhas: [
            [
              'Monóxido de carbono',
              'Liga-se à hemoglobina (COHb) e desloca a curva de dissociação para a esquerda',
              'Oximetria de pulso normal não exclui intoxicação',
              'Carboxi-hemoglobina: 3,5% em não fumantes (FJ); CO no ar exalado final: 20 ppm (FJ). Quadro 1',
            ],
            [
              'Cianeto',
              'Inibe a citocromo-oxidase: hipóxia histotóxica, com acidose láctica',
              'Odor de amêndoas amargas, que nem todos percebem',
              'Sem IBE localizado nesta consulta; conferir o Anexo I',
            ],
            [
              'Asfixiantes simples (N2, CO2, metano)',
              'Deslocam o oxigênio do ar inspirado',
              'Perda de consciência sem aviso',
              'Não há IBE; o controle é ambiental',
            ],
          ],
          nota: 'FJ: final da jornada. A referência de 3,5% de COHb vale só para não fumantes (NF); o fumante tem COHb basal mais alta.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**COHb em não fumantes**: 3,5% da hemoglobina, coletada no final da jornada. O valor não se aplica a fumantes.',
          '**Ar exalado**: CO no ar exalado final de 20 ppm, também no final da jornada (FJ).',
          '**Oximetria**: a saturação lida não separa a oxi-hemoglobina da carboxi-hemoglobina. Para CO, o exame é a COHb.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'COHb de um mecânico',
        enunciado:
          'Mecânico não fumante, que trabalha com motor a gasolina em galpão fechado. Ao final da jornada, a COHb é de 6% da hemoglobina. A exposição foi excessiva?',
        resolucao:
          'Sim, em termos de indicador. Os 6% estão **acima** de 3,5%, o valor de não fumantes da NR-07, coletado no final da jornada. Como é IBE do **Quadro 1**, sinaliza **exposição excessiva ao CO**, sem diagnóstico de intoxicação. A conduta é investigar a ventilação do galpão. Se houver sintomas, a avaliação é clínica, e o IBE não substitui esse julgamento.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a **oximetria de pulso** não detecta COHb: saturação normal não exclui intoxicação por CO. (b) A COHb de **3,5%** vale para **não fumantes**, com coleta no fim da jornada. (c) O **cianeto** causa hipóxia **histotóxica**, com oxigênio sanguíneo normal e lactato alto. (d) O **asfixiante simples** desloca o oxigênio; o **asfixiante químico** (CO, cianeto) é tóxico por si. (e) A COHb é **Quadro 1**: indica exposição excessiva, não doença.',
      },
    ],
    fontes: [NR07],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- ibe ---------- */
  {
    temaId: 'ibe',
    titulo: 'Indicadores biológicos de exposição (NR-07, Anexo I)',
    resumo:
      'A banca cobra o conceito de indicador biológico, a diferença entre o Quadro 1 (IBE/EE) e o Quadro 2 (IBE/SC), os momentos de coleta, as notas de interpretação e a regra de afastamento para o chumbo em mulheres em idade fértil.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Indicador biológico** é a medida, no organismo, de um agente químico, de seu **metabólito** ou de uma alteração bioquímica que ele causa. Não se confunde com a monitoração **ambiental**, que mede a concentração no ar. O IBE mede a **dose absorvida** pelo trabalhador, que depende também de pele, ventilação, uso de EPI e metabolismo individual. Por isso ele complementa, e não substitui, a avaliação do ambiente.\n\nA NR-07, Anexo I, separa os IBE em dois quadros, e essa é a primeira distinção a memorizar. O **Quadro 1 (IBE/EE)** indica **exposição excessiva**: um valor acima do de referência mostra exposição maior que a esperada, mas não tem **significado diagnóstico**, porque a alteração pode vir de outras fontes. O **Quadro 2 (IBE/SC)** tem **significado clínico**: o indicador reflete uma alteração de órgão ou um efeito, como a inibição da ALA-desidratase pelo chumbo ou a inibição da colinesterase pelos inseticidas.\n\nO IBE também depende do **momento da coleta**. A norma usa siglas: **AJ** (antes da jornada), **FJ** (final da jornada), **AJFS** (início da última jornada da semana), **FJFS** (final do último dia da semana), **FS** (após quatro ou cinco jornadas consecutivas) e **NC** (não crítica, em qualquer momento, desde que o trabalhador esteja em atividade nas semanas anteriores). Coletar no momento errado invalida a comparação.\n\nAs notas explicam por que o mesmo metabólito pode aparecer em quem não trabalha exposto: **EPNE** (também encontrado em não expostos), **NE** (não específico, pode vir de outras substâncias), **NF** (válido só para não fumantes) e **H** (exige hidrólise) ou **SH** (sem hidrólise).\n\nA regra mais cobrada é a do **chumbo**: Pb-S de 60 µg/100 mL e ALA-U de 10 mg/g de creatinina, ambos no Quadro 2 e coletados em qualquer momento. Para **mulheres em idade fértil**, o Pb-S a partir de 30 µg/100 mL obriga o afastamento. Já a **atividade basal** das colinesterases exige pelo menos 30 dias sem exposição a inibidores, para que a queda de 70% ou 60% tenha referência.\n\nTextos antigos da NR-7 falam em **IBMP** (índice biológico máximo permitido) e em **VR** (valor de referência). O número a comparar é sempre o do anexo vigente.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Os dois quadros do Anexo I (valores conferidos na Portaria MTP 567/2022)',
          colunas: ['Quadro', 'Significado', 'Exemplos'],
          linhas: [
            [
              'Quadro 1 (IBE/EE)',
              'Exposição excessiva; sem significado diagnóstico',
              'Mercúrio metálico: urina 20 µg/g de creatinina (AJ); benzeno: S-PMA 45 µg/g (FJ); tolueno: orto-cresol 0,3 mg/g (FJ); arsênio na urina: 35 µg/L (FS); COHb: 3,5% em não fumantes (FJ)',
            ],
            [
              'Quadro 2 (IBE/SC)',
              'Significado clínico: alteração de órgão ou efeito',
              'Chumbo: Pb-S 60 µg/100 mL e ALA-U 10 mg/g de creatinina (NC); cádmio na urina: 5 µg/g de creatinina (NC); colinesterases: 70% eritrocitária e 60% plasmática (FJ)',
            ],
          ],
        },
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Momentos de coleta',
          colunas: ['Sigla', 'Quando coletar'],
          linhas: [
            ['AJ', 'Antes da jornada'],
            ['FJ', 'Final da jornada'],
            ['AJ-FJ', 'Diferença entre os valores antes e depois da jornada'],
            ['AJFS', 'Início da última jornada da semana'],
            ['FJFS', 'Final do último dia de jornada da semana'],
            ['FS', 'Após quatro ou cinco jornadas consecutivas'],
            ['NC', 'Não crítica: em qualquer momento, desde que o trabalhador esteja em atividade nas semanas anteriores'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Quadro 2 é clínico**: chumbo, cádmio e colinesterases. Se a pergunta é o que tem significado clínico, a resposta é o Quadro 2.',
          '**Quadro 1 nunca diagnostica**: o valor sinaliza exposição. A investigação segue a avaliação clínica e o PCMSO.',
          '**Chumbo em mulher em idade fértil**: afastamento a partir de 30 µg/100 mL de Pb-S, mesmo abaixo de 60.',
          '**Fumantes**: a COHb de referência e o S-PMA valem só para não fumantes (NF).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Chumbo em trabalhador homem',
        enunciado:
          'Trabalhador de fundição, homem de 45 anos, exposto ao chumbo há oito anos. A coleta foi feita em qualquer momento (NC): Pb-S de 64 µg/100 mL e ALA-U de 8 mg/g de creatinina. Como classificar e o que fazer?',
        resolucao:
          'O Pb-S está **acima** de 60 µg/100 mL, e a ALA-U está abaixo de 10 mg/g. Os dois são do **Quadro 2 (IBE/SC)**, com significado clínico, e a coleta não crítica dispensa a pergunta sobre o momento. A conduta é avaliação clínica, revisão do controle ambiental e as medidas previstas no PCMSO, segundo o protocolo vigente. O IBE orienta a investigação e não substitui a avaliação clínica.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **Quadro 1** = exposição excessiva, sem diagnóstico; **Quadro 2** = significado clínico. (b) **AJ**, **FJ**, **FJFS** e **FS** não são intercambiáveis: cada agente tem o seu momento. (c) Para a **mulher em idade fértil**, Pb-S a partir de 30 µg/100 mL leva a afastamento, mesmo abaixo de 60. (d) A **atividade basal** das colinesterases exige 30 dias sem inibidores. (e) O **manganês** e o **mercúrio orgânico** não têm IBE no Anexo I.',
      },
    ],
    fontes: [NR07],
    atualizadoEm: '2026-12-02',
  },
];
