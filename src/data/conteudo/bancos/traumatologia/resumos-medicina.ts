import type { ResumoTema } from '../../../types';

const CP = 'Código Penal, Decreto-Lei 2.848/1940 (Planalto): planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';
const CPP = 'Código de Processo Penal, Decreto-Lei 3.689/1941 (Planalto): planalto.gov.br/ccivil_03/decreto-lei/del3689.htm';
const ESTATUTO = 'Lei 10.826/2003, Estatuto do Desarmamento (Planalto): planalto.gov.br/ccivil_03/_ato2003-2006/2003/lei/l10.826.htm';
const FRANCA = 'França, Genival Veloso de. Medicina Legal (Guanabara Koogan): obra de referência; conferir a edição vigente';
const CROCE = 'Croce, Delton; Croce Jr., Delton. Manual de Medicina Legal (Saraiva): obra de referência; conferir a edição vigente';
const ATUALIZADO = '2026-12-02';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- trauma-mecanica ---------- */
  {
    temaId: 'trauma-mecanica',
    titulo: 'Lesões por instrumentos: contusos, cortantes e perfurantes',
    resumo:
      'A banca cobra a classificação do ferimento pelo instrumento e pela relação entre comprimento e profundidade (inciso, punctório, contuso, perfurocortante). Cobra também a diferença entre escoriação, equimose e ferida, e a qualificação da lesão corporal pelo art. 129 do Código Penal.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Energia **mecânica** é a transferida ao corpo por instrumento que atua por contato. O instrumento **contundente** tem superfície obtusa e lesiona por compressão e atrito: punho, pé, pedra, pedaço de madeira e, na queda, o próprio chão. O instrumento **cortante** tem gume e produz ferimento por deslizamento da lâmina. O **perfurante** tem ponta e penetra os tecidos. O **perfurocortante** combina ponta e gume, e a lâmina deixa as duas marcas no ferimento.\n\nA banca cobra a leitura do ferimento, e o critério decisivo é a **relação entre comprimento e profundidade**, não o tamanho absoluto da lesão. Se o comprimento predomina, o ferimento é **inciso**. Se a profundidade predomina, é **punctório**. Bordas regulares, vertentes planas e ângulos agudos apontam para corte. Bordas irregulares, com **pontes de tecido** atravessando o fundo, apontam para **ferida contusa**. O **cortocontuso** combina corte e contusão, com sinais dos dois mecanismos.\n\nPenalmente, a lesão corporal está no **art. 129 do Código Penal**. O caput pune a ofensa à integridade corporal ou à saúde, com detenção de três meses a um ano. O **§ 1º** trata da lesão **grave**: incapacidade para as ocupações habituais por mais de **30 dias**, perigo de vida, debilidade permanente de membro, sentido ou função, ou aceleração de parto (reclusão de um a cinco anos). O **§ 2º** trata da lesão **gravíssima**: incapacidade permanente para o trabalho, enfermidade incurável, perda ou inutilização de membro, sentido ou função, deformidade permanente ou aborto (reclusão de dois a oito anos). O **§ 3º** pune a lesão seguida de morte quando o agente não quis o resultado nem assumiu o risco de produzi-lo (reclusão de quatro a doze anos). O **§ 4º** permite reduzir a pena de um sexto a um terço quando o agente age sob violenta emoção, logo após injusta provocação da vítima.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Instrumento × ferimento × característica',
          colunas: ['Instrumento', 'Ferimento típico', 'Característica que a banca cobra'],
          linhas: [
            ['Contundente (superfície obtusa)', 'Ferida contusa, equimose, escoriação', 'Bordas irregulares, pontes de tecido e contusão em volta'],
            ['Cortante (gume)', 'Ferimento inciso', 'Comprimento maior que a profundidade; bordas regulares, vertentes planas, ângulos agudos'],
            ['Perfurante (ponta)', 'Ferimento punctório', 'Profundidade maior que o comprimento; orifício pequeno'],
            ['Perfurocortante (ponta e gume)', 'Ferimento perfurocortante', 'Marcas da ponta e do gume na mesma lesão'],
            ['Cortocontundente', 'Ferimento cortocontuso', 'Corte e contusão combinados, com sinais dos dois mecanismos'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Escoriação**: lesão da camada superficial da pele, por raspagem. Pode sangrar pouco.',
          '**Equimose**: extravasamento de sangue no tecido, sem rompimento da pele. A cor evolui com o tempo, mas a datação pela cor é apenas aproximada.',
          '**Lesões de hesitação**: cortes superficiais, múltiplos e paralelos, sobretudo em punhos e pescoço. Sugerem autolesão ou suicídio, mas não são exclusivas.',
          '**Lesões de defesa**: em mãos, antebraços e face, quando a vítima tenta proteger-se. Indicam agressão com resistência.',
          '**Exame complementar**: quando o primeiro exame foi incompleto, faz-se o exame complementar (CPP, art. 168).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Ferimento e classificação',
        enunciado:
          'Um homem é atingido por navalha no antebraço. A lesão tem 4 cm de comprimento, 0,3 cm de profundidade, bordas regulares e ângulos agudos. Qual é o tipo de ferimento?',
        resolucao:
          'Predomina o **comprimento** sobre a profundidade, com bordas regulares e ângulos agudos. É ferimento **inciso**, por instrumento cortante. Se a profundidade predominasse, seria punctório.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Qualificação pelo tempo de incapacidade',
        enunciado:
          'Após agressão, a vítima fica incapacitada para o trabalho habitual por 40 dias, sem perigo de vida e sem sequela permanente. Como a lesão se classifica?',
        resolucao:
          'A incapacidade para as ocupações habituais por **mais de 30 dias** caracteriza lesão **grave** (CP, art. 129, § 1º). A conta é feita pela ocupação habitual, e não pela internação. Sem sequela permanente, não há lesão gravíssima.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) ferimento **inciso** e **punctório** se decidem pela relação entre comprimento e profundidade. (b) Ferida contusa tem bordas irregulares e pontes de tecido; a incisa tem bordas regulares. (c) Equimose não rompe a pele; escoriação atinge a camada superficial. (d) A cor da equimose não data a lesão com precisão. (e) No § 1º, o prazo de **30 dias** é de incapacidade para as ocupações habituais, não de internação. (f) No § 3º, a morte sem intenção de matar exige que o agente não tenha assumido o risco.',
      },
    ],
    fontes: [CP, CROCE, FRANCA],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- paf ---------- */
  {
    temaId: 'paf',
    titulo: 'Projéteis de arma de fogo: orifícios, zonas de tiro e resíduos',
    resumo:
      'A banca cobra a distinção entre orifício de entrada e de saída, as zonas de tiro (queimadura, esfumaçamento e tatuagem) que indicam a distância do disparo, e a diferença entre cano raiado e cano liso. Cobra também o alcance e o limite da pesquisa de resíduos de disparo.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O projétil lesiona pela **energia cinética** que transfere aos tecidos. O trajeto que ele deixa é a **cavidade permanente**. Projéteis de alta velocidade distendem os tecidos ao redor do trajeto, e essa distensão, a **cavidade temporária** (cavitação), desaparece depois. Armas de **cano raiado** (estriado) imprimem no projétil estrias identificáveis, o que permite o confronto balístico com a arma apreendida. Armas de **cano liso**, como a espingarda, disparam vários projéteis pequenos que se dispersam, e a dispersão cresce com a distância.\n\nO **orifício de entrada** é, em regra, menor e circular quando o tiro é perpendicular. Quando o tiro é oblíquo, o orifício fica alongado, em elipse. Em volta dele pode haver a **orla de contusão** ou de escoriação, causada pelo atrito e pela pressão do projétil. O **orifício de saída** costuma ser maior, irregular, em fenda ou estrelado, e não tem orla de escoriação. A regra tem exceções, por isso o perito confirma a entrada e a saída pela trajetória e pela pesquisa do projétil.\n\nAs **zonas de tiro** indicam a distância do disparo. Na **queimadura** (chamuscamento), o calor e os gases queimam pelos e epiderme, o que aparece no tiro de contato ou muito próximo. A **zona de esfumaçamento** é a fuligem depositada na pele e nas roupas, típica de curta distância. A **tatuagem** é formada por grãos de pólvora não queimada incrustados na pele, e é a zona mais afastada das três. Sem nenhuma delas, o tiro foi à distância. A distância é estimada pelo perito com teste de disparo, pois cada arma e cada munição se comportam de modo próprio.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Zonas de tiro',
          colunas: ['Zona', 'O que é', 'O que indica'],
          linhas: [
            ['Queimadura (chamuscamento)', 'Pelos e epiderme queimados pelo calor e pelos gases', 'Tiro de contato ou muito próximo'],
            ['Esfumaçamento', 'Fuligem depositada na pele e nas roupas', 'Tiro de curta distância'],
            ['Tatuagem', 'Grãos de pólvora não queimada incrustados na pele', 'Tiro de curta distância; a zona mais afastada das três'],
            ['Orla de contusão', 'Anel contuso ou escoriado em torno do orifício de entrada', 'Orifício de entrada, em qualquer distância'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Tiro de contato**: a boca do cano encostada na pele. Reúne queimadura, fuligem e, às vezes, a marca da boca do cano.',
          '**Tiro à queima-roupa** (muito próximo): costuma haver tatuagem e esfumaçamento.',
          '**Tiro à distância**: sem zonas de tiro.',
          '**Pesquisa de resíduos de disparo (PRD)**: busca elementos característicos da munição, como bário, antimônio e chumbo, nas mãos ou nas roupas. Positiva indica contato com a arma ou com o ambiente do disparo, mas não prova autoria. Negativa não exclui o disparo, porque os resíduos podem ser removidos ou não se depositar.',
          '**Tiro de suicídio**: costuma ser de contato, em região de fácil acesso à mão, como a têmpora e a boca.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Entrada ou saída, e distância',
        enunciado:
          'Homem morto com orifício circular no tórax, com orla de escoriação e sem fuligem, pólvora ou queimadura na pele. No dorso há uma lesão maior, irregular e em fenda. Qual a interpretação?',
        resolucao:
          'A orla de escoriação e o tamanho menor identificam o orifício de **entrada**. A lesão maior, irregular e sem orla é a **saída**. A ausência de fuligem, pólvora e queimadura indica tiro **à distância**. A trajetória é confirmada no laudo.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Resíduo positivo',
        enunciado:
          'Suspeito com resíduos de disparo positivos nas mãos alega que apenas segurou a arma. Qual a conclusão pericial?',
        resolucao:
          'A PRD positiva indica contato com a arma ou com o ambiente do disparo, mas não prova autoria. A conclusão depende do conjunto de provas, e o laudo registra apenas o que foi encontrado.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a saída é, em regra, maior e irregular, sem orla de escoriação, mas há exceções. (b) Tatuagem são grãos de **pólvora não queimada**; queimadura é efeito de **calor e gases**. (c) PRD positiva não prova autoria, e a negativa não exclui o disparo. (d) Cano raiado identifica a arma pelas estrias; cano liso deixa dispersão de chumbos. (e) Tiro de suicídio costuma ser de contato, mas a conclusão depende das circunstâncias.',
      },
    ],
    fontes: [ESTATUTO, CROCE, FRANCA],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- energias-fisicas ---------- */
  {
    temaId: 'energias-fisicas',
    titulo: 'Energias físicas: queimaduras, eletricidade, frio e pressão',
    resumo:
      'A banca cobra a classificação da queimadura pelo grau (profundidade), e não pela extensão, a reação vital no incêndio, as marcas elétricas (marca de Jellinek e figuras de Lichtenberg) e o barotrauma. Cobra também o sinal de morte por hipotermia.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Pelo **calor**, a queimadura se classifica pelo **grau**, que é a profundidade, e não se confunde com a **extensão**, que é a área do corpo atingida. O primeiro grau atinge a epiderme e causa eritema, sem bolhas. O segundo grau atinge a derme, forma bolhas e causa dor intensa. O terceiro grau é necrose de toda a espessura da pele, com **escara**; a dor pode diminuir pela destruição das terminações nervosas. O quarto grau atinge músculos e ossos, e pode haver carbonização. A classificação de Dupuytren tem subdivisões mais finas, usadas em perícia para detalhar o quadro.\n\nNa morte por incêndio, a banca cobra a **reação vital**. Se há **fuligem nas vias aéreas** e **carboxi-hemoglobina** elevada, a vítima respirava durante o incêndio e estava viva quando o fogo atuou. A queimadura sozinha não prova essa vitalidade. No frio, o achado clássico é a **hipotermia**, com congelamento das extremidades; as **manchas de Wischnewski**, lesões gástricas hemorrágicas, aparecem nessa morte.\n\nNa **eletricidade**, a **corrente alternada** é mais perigosa, porque provoca tetania, prende a vítima ao condutor e pode levar à **fibrilação ventricular**. A corrente contínua costuma causar uma contração única. A **marca de Jellinek** é a lesão elétrica de contato, acinzentada, com bordas elevadas e centro deprimido, e é indolor. As **figuras de Lichtenberg** são arborescentes e transitórias, típicas de descarga de alta voltagem ou de raio, e não são queimaduras profundas. Na **pressão**, a variação brusca da pressão atmosférica causa o **barotrauma**, como em mergulho, descompressão ou explosão. Ele lesiona órgãos que contêm ar: tímpano, pulmão e intestino.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Agente × lesão típica × sinal que a banca cobra',
          colunas: ['Agente', 'Lesão típica', 'Sinal que a banca cobra'],
          linhas: [
            ['Calor, 1º grau', 'Eritema, sem bolhas', 'Epiderme afetada, sem bolha'],
            ['Calor, 2º grau', 'Bolhas e dor intensa', 'Comprometimento da derme'],
            ['Calor, 3º e 4º graus', 'Necrose, escara e carbonização', 'Fuligem nas vias aéreas e carboxi-hemoglobina indicam reação vital'],
            ['Frio', 'Congelamento de extremidades e hipotermia', 'Manchas de Wischnewski no estômago'],
            ['Corrente elétrica', 'Marca de Jellinek', 'Entrada ou saída, bordas elevadas, centro deprimido, indolor'],
            ['Descarga de alta voltagem ou raio', 'Figuras de Lichtenberg', 'Figuras arborescentes e transitórias'],
            ['Barotrauma', 'Ruptura timpânica, pneumotórax, embolia gasosa', 'Lesões em órgãos que contêm ar'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Grau × extensão**: o grau é a profundidade da lesão; a extensão é a área atingida. O laudo descreve os dois, porque respondem a perguntas diferentes.',
          '**Morte por incêndio**: investigar fuligem nas vias aéreas e carboxi-hemoglobina, que mostram reação vital.',
          '**Explosão**: além do barotrauma, a onda de choque lesiona órgãos com ar, e os fragmentos projetados causam lesões penetrantes.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Vitalidade no incêndio',
        enunciado:
          'Corpo de um homem encontrado em casa incendiada. Há queimaduras de 3º grau no tronco, fuligem nas vias aéreas e carboxi-hemoglobina elevada. O que se conclui?',
        resolucao:
          'A fuligem nas vias aéreas e a carboxi-hemoglobina indicam **reação vital**: o homem respirava durante o incêndio. A perícia aponta a asfixia pelos gases e as queimaduras como possíveis causas, e o laudo descreve o grau e a extensão.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Marca elétrica',
        enunciado:
          'Lesão circular, acinzentada, indolor, com bordas elevadas e centro deprimido, no ponto de contato com fio energizado. Qual a classificação?',
        resolucao:
          'É a **marca de Jellinek**, lesão elétrica de contato. Não é queimadura térmica, porque é indolor e tem centro deprimido.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) grau é profundidade; extensão é área. São coisas diferentes. (b) A marca de Jellinek é indolor e tem bordas elevadas. (c) A **corrente alternada** é mais perigosa que a contínua. (d) A figura de Lichtenberg é transitória e não é queimadura profunda. (e) Fuligem nas vias aéreas indica reação vital; a queimadura sozinha não prova que a vítima estava viva.',
      },
    ],
    fontes: [FRANCA, CROCE],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- energias-quimicas ---------- */
  {
    temaId: 'energias-quimicas',
    titulo: 'Energias químicas: cáusticos, vitriolagem e venenos',
    resumo:
      'A banca cobra o tipo de necrose: por coagulação, nos ácidos, e por liquefação, nos álcalis. Cobra também a diferença entre lesão local por cáustico e intoxicação sistêmica por veneno, e o enquadramento da deformidade por substância corrosiva como lesão gravíssima.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Energia **química** lesiona por contato direto, como os **cáusticos** e **corrosivos**, ou por ação sistêmica depois da absorção, como os **venenos**. Os cáusticos produzem queimaduras químicas, e o modo como a substância destrói o tecido define o tipo de lesão.\n\nO ponto mais cobrado é o tipo de **necrose**. Os **ácidos** produzem **necrose por coagulação**: as proteínas coagulam e formam uma **escara** que limita a penetração do ácido. Os **álcalis** produzem **necrose por liquefação**: a substância penetra mais fundo e liquefaz os tecidos, por isso a lesão tende a ser mais profunda. A gravidade depende da concentração, do tempo de contato e da quantidade da substância, e o perito registra a extensão e a profundidade no laudo.\n\nQuando o cáustico é **ingerido**, a lesão atinge boca, faringe, esôfago e estômago, e a sequela mais temida é a **estenose esofágica**, que aparece depois, por cicatriz. Quando é lançado na face, como na **vitriolagem**, a lesão química pode deixar deformidade permanente, que configura lesão **gravíssima** (CP, art. 129, § 2º). O **veneno**, por sua vez, age de forma sistêmica após a absorção, e a prova é toxicológica: a perícia pesquisa a substância no material biológico, como sangue, urina, conteúdo gástrico e vísceras, com cadeia de custódia.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Agente × mecanismo × o que a banca cobra',
          colunas: ['Agente', 'Mecanismo', 'O que a banca cobra'],
          linhas: [
            ['Ácidos (ex.: sulfúrico, clorídrico)', 'Necrose por coagulação, com escara que limita a penetração', 'Lesão tende a ser mais superficial que a dos álcalis'],
            ['Álcalis (ex.: soda cáustica, amônia)', 'Necrose por liquefação, com penetração maior', 'Lesão tende a ser mais profunda, com risco de perfuração'],
            ['Cáustico ingerido', 'Lesão de boca, faringe, esôfago e estômago', 'Estenose esofágica como sequela tardia'],
            ['Vitriolagem (ácido na face)', 'Lesão química de face e pescoço, pelo escorrimento', 'Deformidade permanente pode ser lesão gravíssima'],
            ['Veneno', 'Ação sistêmica após a absorção', 'Exame toxicológico no material biológico'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Descrição no laudo**: localização, extensão, profundidade e aspecto da escara, com registro fotográfico quando possível.',
          '**Identificação do agente**: o perito pesquisa a substância no local, nos recipientes e nas roupas, e a análise química confirma a natureza do produto.',
          '**Tempo de atuação**: a lesão local aparece logo após o contato, mas a intoxicação sistêmica depende da absorção e pode ser tardia.',
          '**Perda de sentido**: a perda da visão por cáustico é perda de sentido e, portanto, enquadra-se na lesão gravíssima do § 2º do art. 129 do CP.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Soda cáustica na face',
        enunciado:
          'Homem atingido na face por soda cáustica. A lesão é profunda, com liquefação dos tecidos, e deixa cicatriz que causa deformidade permanente. Como se classifica?',
        resolucao:
          'O álcali causa **necrose por liquefação**, com lesão profunda. A deformidade permanente enquadra-se no **§ 2º do art. 129 do CP**, lesão **gravíssima**, e não na lesão grave do § 1º.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Ácido ingerido',
        enunciado:
          'Vítima ingeriu ácido sulfúrico e tem escara na boca e na faringe. A perícia pode concluir, só pela lesão local, que houve intoxicação sistêmica?',
        resolucao:
          'Não. A escara mostra lesão por **cáustico**, de contato local. Para afirmar intoxicação sistêmica, a perícia precisa do **exame toxicológico** e da correlação com o quadro clínico e a necropsia.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) ácido causa **coagulação** e escara; álcali causa **liquefação** e lesão mais profunda. (b) Cáustico age por contato local; veneno age pela absorção, e a lesão externa não prova intoxicação. (c) Deformidade permanente por cáustico é lesão gravíssima, não grave. (d) Estenose esofágica é sequela, e não aparece logo após a ingestão.',
      },
    ],
    fontes: [CP, CROCE, FRANCA],
    atualizadoEm: ATUALIZADO,
  },
];
