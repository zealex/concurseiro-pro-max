import type { ResumoTema } from '../../../types';

const CPP = 'Código de Processo Penal, Decreto-Lei 3.689/1941 (Planalto): planalto.gov.br/ccivil_03/decreto-lei/del3689.htm';
const FRANCA = 'França, Genival Veloso de. Medicina Legal (Guanabara Koogan): obra de referência; conferir a edição vigente';
const CROCE = 'Croce, Delton; Croce Jr., Delton. Manual de Medicina Legal (Saraiva): obra de referência; conferir a edição vigente';
const ATUALIZADO = '2026-12-02';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- asfixias-constricao ---------- */
  {
    temaId: 'asfixias-constricao',
    titulo: 'Asfixia por constrição: enforcamento, estrangulamento e esganadura',
    resumo:
      'A banca cobra a diferença entre as três formas de constrição do pescoço, pela força aplicada (peso do corpo, força externa com instrumento ou força manual), e pela morfologia do sulco: oblíquo e incompleto no enforcamento, horizontal e completo no estrangulamento. Cobra também os sinais de necropsia que sustentam ou afastam o suicídio.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **asfixia por constrição** é a compressão do pescoço por força externa. A banca separa as três formas pela força aplicada. No **enforcamento**, a força constritora é o próprio **peso do corpo**, ou de parte dele, tracionando o laço. No **estrangulamento**, a força é externa e aplicada com instrumento, como corda, fio ou cinto. Na **esganadura**, a força é **manual**.\n\nO mecanismo de morte combina três fatores: a **asfixia**, pela obstrução das vias aéreas; a **compressão venosa e arterial**, que traz congestão da cabeça e hipóxia cerebral, pela compressão das jugulares e das carótidas; e o **reflexo vagal**, em que a estimulação do seio carotídeo leva a parada cardíaca e morte súbita. A necropsia, sozinha, não prova qual mecanismo atuou.\n\nO **sulco** é a marca do laço na pele e o principal critério morfológico. No enforcamento, ele é **oblíquo, ascendente e geralmente incompleto**, com o ponto mais profundo na região posterior, junto ao nó. No estrangulamento, é **horizontal e completo**, com profundidade uniforme. Na esganadura, não há sulco definido: as marcas são **escoriações em meia-lua**, feitas pelas unhas, e **equimoses digitais** nas laterais do pescoço, correspondentes aos dedos.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Forma × força constritora × sulco',
          colunas: ['Forma', 'Força constritora', 'Sulco e achados que a banca cobra'],
          linhas: [
            ['Enforcamento', 'Peso do corpo ou de parte dele', 'Sulco oblíquo, ascendente, incompleto, mais profundo junto ao nó'],
            ['Estrangulamento', 'Força externa, com instrumento (corda, fio, cinto)', 'Sulco horizontal, completo, de profundidade uniforme'],
            ['Esganadura', 'Força manual', 'Escoriações em meia-lua e equimoses digitais; sulco pouco definido'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Fraturas do hioide e das cartilagens da laringe**: são frequentes no estrangulamento e na esganadura. No enforcamento são raras e aparecem sobretudo em idosos. A ausência delas não afasta o homicídio.',
          '**Petéquias** na conjuntiva e na face (sinal de Tardieu): indicam congestão venosa da cabeça e apoiam a asfixia por constrição.',
          '**Dissecção em planos** do pescoço: equimoses no tecido subcutâneo, sob o sulco, só aparecem quando a pele é afastada em camadas.',
          '**Língua projetada**: pode aparecer, mas não é constante.',
          '**Suicídio ou homicídio**: sulco oblíquo, nó, ponto de suspensão e ausência de luta favorecem o suicídio. Sulco horizontal, marcas de unhas, equimoses digitais e lesões de defesa favorecem o homicídio. A conclusão vem do conjunto dos dados, não de um sinal isolado.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Enforcamento ou estrangulamento',
        enunciado:
          'Homem encontrado suspenso por cordão amarrado ao teto. O sulco no pescoço é oblíquo e incompleto, com ponto mais profundo na nuca. Não há lesões de defesa. Qual a forma de constrição?',
        resolucao:
          'Sulco oblíquo, ascendente e incompleto, com o ponto mais profundo junto ao nó, é **enforcamento**. A força foi o peso do corpo. A ausência de lesões de defesa é compatível com suicídio, mas a conclusão sobre a morte cabe ao conjunto dos dados.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Marcas de unhas',
        enunciado:
          'Mulher com escoriações em meia-lua no pescoço e equimoses digitais nas laterais, sem sulco definido. Qual a forma de constrição?',
        resolucao:
          'Força manual, ou seja, **esganadura**. As escoriações feitas pelas unhas e as equimoses digitais são a marca típica. Esse conjunto aponta para agressão de outra pessoa.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) enforcamento tem sulco oblíquo e incompleto; estrangulamento tem sulco horizontal e completo. Não confunda profundidade com completude do sulco. (b) Esganadura se caracteriza pela força manual, com marcas de unhas e equimoses digitais. (c) Fratura do hioide não é exclusiva do homicídio, e sua ausência não afasta o homicídio. (d) A constrição mata por mais de um mecanismo, e a necropsia não prova sozinha qual deles atuou.',
      },
    ],
    fontes: [CROCE, FRANCA, CPP],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- afogamento ---------- */
  {
    temaId: 'afogamento',
    titulo: 'Afogamento: asfixia por imersão e diagnóstico de exclusão',
    resumo:
      'A banca cobra a diferença entre afogamento úmido (com aspiração de líquido) e seco (laringoespasmo), o caráter de diagnóstico de exclusão e os sinais não específicos, como espuma, enfisema aquoso e manchas de Paltauf. Cobra também o alcance dos testes de Gettler e das diatomáceas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **afogamento** é a asfixia que ocorre na **imersão** em líquido. Pode haver **aspiração** do líquido ou **laringoespasmo**, que fecha a via aérea sem entrada de água. O quadro segue fases: **apneia voluntária**, quando a vítima prende a respiração; **luta**, com aspiração involuntária do líquido; perda da consciência; e, por fim, **parada cardiorrespiratória**. Quando há líquido nos pulmões, fala-se em **afogamento úmido**. No **afogamento seco**, a morte se dá por laringoespasmo, com pouco ou nenhum líquido nos pulmões.\n\nO diagnóstico de afogamento é de **exclusão**. Nenhum sinal é **patognomônico**, isto é, exclusivo dessa morte. Por isso o perito precisa afastar traumatismo, intoxicação e morte natural antes de concluir, e reunir o contexto da imersão com o conjunto dos achados. A morte resulta de asfixia e hipóxia cerebral, com possível arritmia cardíaca.\n\nNa prática, a perícia avalia o contexto antes de interpretar os achados: como a vítima entrou na água, se havia álcool, se sabia nadar e se houve queda, mergulho ou lesão prévia. Um traumatismo craniano anterior à imersão, por exemplo, muda a conclusão, mesmo com espuma nas vias aéreas.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Achado × valor diagnóstico × cuidado',
          colunas: ['Achado', 'Valor diagnóstico', 'Cuidado que a banca cobra'],
          linhas: [
            ['Espuma nas vias aéreas, boca e narinas', 'Sugere asfixia por imersão', 'Não é exclusiva; aparece em outras asfixias'],
            ['Enfisema aquoso (pulmões volumosos e pesados)', 'Achado inespecífico', 'Também aparece em edema pulmonar de outras causas'],
            ['Manchas de Paltauf (hemorragias sob a pleura)', 'Associadas ao afogamento', 'Não são obrigatórias nem patognomônicas'],
            ['Teste de Gettler (cloretos do sangue)', 'Ajuda a inferir o tipo de água', 'Em água doce, o lado esquerdo do coração tem menos cloretos; interpretação limitada'],
            ['Teste das diatomáceas', 'Algas em órgãos e na medula óssea indicam aspiração de água', 'Pode haver contaminação; não basta sozinho'],
            ['Maceração de mãos e pés (mão de lavadeira)', 'Imersão prolongada', 'Não é específica de afogamento'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Local da imersão**: rio, mar, piscina ou banheira orientam a leitura dos testes e a investigação das circunstâncias.',
          '**Água doce × água salgada**: a diferença de concentração altera o sangue e os cloretos, o que sustenta o uso do teste de Gettler, com cautela.',
          '**Afogamento em criança pequena**: o perito investiga a supervisão e afasta lesões que sugiram agressão antes de aceitar a hipótese de acidente.',
          '**Pulmões**: peso e volume são registrados no laudo, e o achado só ganha valor com o contexto da imersão.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Achados em corpo retirado do rio',
        enunciado:
          'Corpo retirado de rio, com espuma na boca e nas narinas, pulmões aumentados e pesados, sem lesões externas. Qual a conclusão pericial?',
        resolucao:
          'Os achados são **compatíveis** com afogamento, mas o diagnóstico só se firma por **exclusão**. O perito deve afastar traumatismo craniano, intoxicação e morte natural, e cruzar o contexto da imersão com os exames. Nenhum achado isolado conclui sozinho.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Afogamento seco',
        enunciado:
          'Criança encontrada na piscina, sem líquido significativo nos pulmões e com sinais de laringoespasmo. Como se classifica a morte?',
        resolucao:
          'É afogamento **seco**: a morte ocorreu por laringoespasmo, sem aspiração relevante de água. A ausência de líquido nos pulmões não afasta o afogamento.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) afogamento é diagnóstico de **exclusão**. (b) Espuma não é exclusiva de afogamento. (c) O Gettler depende do tipo de água e tem interpretação limitada. (d) No afogamento seco, o pulmão não tem líquido e a morte se dá por laringoespasmo; isso não afasta o diagnóstico. (e) As diatomáceas, sozinhas, não bastam, por causa do risco de contaminação.',
      },
    ],
    fontes: [CROCE, FRANCA],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- sufocacao ---------- */
  {
    temaId: 'sufocacao',
    titulo: 'Sufocação, soterramento e confinamento: obstrução e compressão',
    resumo:
      'A banca cobra a diferença entre sufocação direta (obstrução de boca, nariz ou vias aéreas) e indireta (compressão torácica, com síndrome de Perthes e máscara equimótica). Cobra também o soterramento, o confinamento e a distinção entre asfixia mecânica e asfixia química pelo monóxido de carbono.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **sufocação** impede a entrada de ar. É **direta** quando há obstrução externa da boca e do nariz, com mão, travesseiro ou saco plástico, ou obstrução interna por corpo estranho ou conteúdo alimentar, como na aspiração de vômito. É **indireta** quando a compressão do tórax ou do abdômen impede os movimentos respiratórios, sem obstrução das vias aéreas.\n\nA **síndrome de Perthes**, ou **asfixia traumática**, é a compressão toracoabdominal intensa, com congestão venosa acima do local comprimido. A face, o pescoço e a parte superior do tronco ficam cianóticos e com petéquias, formando a **máscara equimótica**. O **soterramento** por terra, areia, neve ou escombros combina obstrução e compressão. A necropsia procura **material nas vias aéreas**, o que indica que a vítima respirava durante o soterramento. O **confinamento** ocorre em espaço fechado com ar escasso ou viciado, como porta-malas, câmara ou container. A morte se dá por hipóxia, com acúmulo de gás carbônico (hipercapnia), e não deixa sinal específico.\n\nNão confunda a **asfixia mecânica**, que obstrui ou comprime, com a **asfixia química**, em que o gás impede o oxigênio de chegar ou de ser usado pelas células. O **monóxido de carbono** é o exemplo clássico: forma **carboxi-hemoglobina**, e a lividez costuma ter cor **vermelho-cereja**. Ele não deixa marca no pescoço nem obstrui fisicamente as vias aéreas.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Forma × mecanismo × achado',
          colunas: ['Forma', 'Mecanismo', 'Achado que a banca cobra'],
          linhas: [
            ['Sufocação direta', 'Obstrução da boca e do nariz, ou de vias aéreas por corpo estranho', 'Escoriações ou equimoses nos lábios e na mucosa; podem não existir'],
            ['Sufocação indireta (compressão torácica)', 'Impede os movimentos respiratórios', 'Cianose e petéquias acima da compressão; máscara equimótica'],
            ['Soterramento', 'Obstrução e compressão por material sólido', 'Terra, areia ou poeira nas vias aéreas'],
            ['Confinamento', 'Ar escasso ou viciado em espaço fechado', 'Sem sinal específico; investigar o local'],
            ['Monóxido de carbono (asfixia química)', 'Bloqueio do transporte de oxigênio pela hemoglobina', 'Carboxi-hemoglobina elevada; lividez vermelho-cereja'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'Sufocação direta: procure marcas leves nos lábios e na mucosa oral.',
          'Soterramento: procure terra, areia ou poeira nas vias aéreas.',
          'Compressão torácica: procure petéquias e cianose acima da área comprimida.',
          'Suspeita de monóxido de carbono: dosar a carboxi-hemoglobina no sangue.',
          'Idosos acamados e crianças pequenas: investigar cuidadores, história e sinais de contenção, porque a vítima tem pouca capacidade de reação.',
          'Álcool e sedativos: investigar o uso, porque reduzem os reflexos de proteção das vias aéreas e favorecem a aspiração de vômito.',
          'Confinamento: examinar o ambiente, a ventilação, a presença de gases e a forma de fechamento.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Travesseiro sobre o rosto',
        enunciado:
          'Idoso acamado é encontrado com travesseiro sobre a face. Há apenas uma escoriação discreta no lábio. Qual a forma de asfixia?',
        resolucao:
          'A obstrução da boca e do nariz por travesseiro caracteriza **sufocação direta**. A marca discreta no lábio é compatível, mas a sua ausência não exclui o mecanismo. O perito avalia também o contexto e a história.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Porta-malas fechado',
        enunciado:
          'Pessoa encontrada em porta-malas fechado, sem lesões. Qual o mecanismo e o achado?',
        resolucao:
          'É **confinamento**: ar escasso ou viciado, com hipóxia e acúmulo de gás carbônico. Não há sinal específico, por isso a investigação depende do local e das circunstâncias.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a sufocação direta obstrui boca, nariz ou vias aéreas; a indireta comprime o tórax, sem obstrução. (b) A síndrome de Perthes é asfixia traumática por compressão, e a máscara equimótica é o seu sinal. (c) O monóxido de carbono é asfixia química, não mecânica, e não deixa marca no pescoço. (d) O confinamento pode não deixar marca. (e) Material nas vias aéreas, no soterramento, indica que a vítima respirava.',
      },
    ],
    fontes: [CROCE, FRANCA, CPP],
    atualizadoEm: ATUALIZADO,
  },
];
