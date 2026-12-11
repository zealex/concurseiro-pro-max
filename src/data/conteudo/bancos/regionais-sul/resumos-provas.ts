import type { ResumoTema } from '../../../types';

/** Resumos das provas reais (matéria geral): temas novos e bloco "Como cai nas provas". */

const ATUALIZADO = '2026-12-11';

export const RESUMOS_PROVA: ResumoTema[] = [
  /* ---------- reg-ma-historia ---------- */
  {
    temaId: 'reg-ma-historia',
    titulo: 'Maranhão: história',
    resumo:
      'Cai a fundação de São Luís pelos franceses, a adesão à Independência em 1823 e a Balaiada (1838–1841). As bancas trocam o modo como os fatos aconteceram, a data e os protagonistas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A história colonial do Maranhão começa com os **franceses**, que fundaram **São Luís em 1612** na chamada França Equinocial. Os portugueses expulsaram os invasores em **1615**. Por mais de um século, o território foi administrado separadamente do restante da colônia, no **Estado do Maranhão** (1621 a 1774), o que explica a força de sua elite ligada ao comércio e à agricultura.',
      },
      {
        tipo: 'texto',
        texto:
          'A **adesão à Independência** foi formalizada em **28 de julho de 1823**, pela Câmara da província. A decisão veio depois da chegada da esquadra de **Lord Cochrane** à Baía de São Marcos.Houve conflitos no interior, mas o processo foi, em grande parte, uma adesão negociada e pacífica. O **Pará** foi a última província a aderir, em 15 de agosto de 1823.',
      },
      {
        tipo: 'texto',
        texto:
          'A **Balaiada** (1838–1841) foi uma revolta popular do interior, de composição social heterogênea: trabalhadores pobres, vaqueiros e escravizados se juntaram contra as elites locais. Os líderes foram **Raimundo Gomes**, **Cosme Bento** e **Manuel Francisco dos Anjos Ferreira**, o “Balaio”. A repressão foi comandada pelo coronel **Luís Alves de Lima e Silva**, futuro **Duque de Caxias**.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Fato', 'Data', 'Pegadinha'],
          linhas: [
            ['Fundação de São Luís', '1612', 'Foram os franceses; os portugueses tomaram a cidade em 1615.'],
            ['Adesão à Independência', '28/07/1823', 'Decorreu da chegada de Cochrane, não de derrota militar da elite.'],
            ['Última província a aderir', '15/08/1823', 'É o Pará, e não o Maranhão.'],
            ['Balaiada', '1838–1841', 'Revolta popular e heterogênea, não um levante de uma só classe.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Adesão de 1823',
        enunciado:
          'Julgue: a adesão do Maranhão à Independência resultou da derrota militar de parte da elite que defendia a permanência com Portugal.',
        resolucao:
          '**Errado.** A adesão foi formalizada pela Câmara em 28/07/1823, depois da chegada de Lord Cochrane, e foi em grande parte pacífica. A banca transforma um processo negociado em uma derrota militar.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) São Luís foi fundada pelos **franceses**, não pelos portugueses; (b) o Maranhão **não** foi a última província a aderir, e sim o **Pará** (15/08/1823); (c) a Balaiada foi **popular e heterogênea**, não um movimento de uma só elite; (d) o nome “Balaio” vem do ofício de fazer balaios, e não de um partido; (e) a repressão foi de **Luís Alves de Lima e Silva**, depois Duque de Caxias.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (seis itens Cebraspe 2017, em certo ou errado), o tema aparece em três frentes: o modo como a adesão de 1823 aconteceu, a composição social da Balaiada e a identificação dos líderes da revolta. A banca troca o modo do processo (negociado × militar), atribui à elite ou ao povo o que é do outro lado e pede lideranças trocadas. A amostra é pequena, então o padrão é indicativo: releia o item com atenção ao verbo que descreve o processo.',
      },
    ],
    fontes: [
      'IBGE Cidades (MA). https://cidades.ibge.gov.br/brasil/ma/panorama',
      'Câmara dos Deputados. Balaiada: a luta sem fim (2013, 180 anos da revolta). https://www2.camara.leg.br/a-camara/visiteacamara/cultura-na-camara/arquivos/balaiada-a-luta-sem-fim-2013-180-anos-da-revolta',
      'Governo do Maranhão. https://www.ma.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-ma-geografia ---------- */
  {
    temaId: 'reg-ma-geografia',
    titulo: 'Maranhão: geografia',
    resumo:
      'Cai o relevo de bacia sedimentar (formas tabulares), a posição de transição entre Nordeste e Amazônia, a hidrografia e a economia ligada ao Porto do Itaqui e à soja. As bancas trocam a origem do relevo e o tipo de controle sobre ele.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O Maranhão fica na **transição** entre o Nordeste semiárido, a Amazônia e o Cerrado. Grande parte do território pertence à **Bacia Sedimentar do Parnaíba**, formada por camadas de rochas sedimentares. Por isso o relevo predomina em **chapadas e tabuleiros**, de formas **tabulares e subtabulares**, em vez de serras de rochas cristalinas.',
      },
      {
        tipo: 'texto',
        texto:
          'O clima é tropical, com chuvas concentradas no verão. A vegetação muda de leste para oeste: **Mata dos Cocais**, dominada por **babaçu**, no leste e centro-norte; **Cerrado** no sul e no oeste; e manchas da **Amazônia** no extremo oeste. No litoral noroeste ficam os **Lençóis Maranhenses**, com dunas e lagoas, e a **Baixada Maranhense**, planície alagável com muitos lagos.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Rio Parnaíba:** divisa com o Piauí, que segue até o litoral norte, onde forma o delta.',
          '**Rios Itapecuru, Mearim e Pindaré:** drenam para o litoral maranhense, na vertente atlântica.',
          '**Rio Tocantins:** corre pelo oeste do estado, na bacia Tocantins–Araguaia, e não na bacia do Amazonas.',
          '**Economia:** Porto do Itaqui, em São Luís, ligado à Estrada de Ferro Carajás; soja e milho no sul e leste (região do Matopiba); extrativismo do babaçu e pesca artesanal.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Unidade', 'Característica', 'Pegadinha'],
          linhas: [
            ['Bacia Sedimentar do Parnaíba', 'Chapadas e tabuleiros, relevo tabular', 'Não é relevo de rochas cristalinas e dobradas.'],
            ['Baixada Maranhense', 'Planície alagável, com lagos', 'Não é chapada.'],
            ['Lençóis Maranhenses', 'Dunas e lagoas no litoral', 'Ficam no litoral, e não no interior amazônico.'],
            ['Mata dos Cocais', 'Babaçu, transição de biomas', 'Não é Caatinga e não é Mata Atlântica.'],
            ['Matopiba', 'Região agrícola de quatro estados', 'O Maranhão é um dos quatro, mas Matopiba não é um estado.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Forma do relevo',
        enunciado:
          'Julgue: o relevo do Maranhão apresenta feições típicas das bacias sedimentares, com formas tabulares e subtabulares.',
        resolucao:
          '**Certo.** A maior parte do território está sobre a Bacia Sedimentar do Parnaíba, com chapadas e tabuleiros de topo plano.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o Maranhão **não** é um estado semiárido em toda a sua extensão; ele é de transição; (b) a banca afirma, em um item, que o relevo é modelado por “forte controle litológico” em todo o território, o que é errado: não generalize o papel da litologia; (c) o rio **Tocantins** não pertence à bacia do Amazonas; (d) Matopiba é uma região de planejamento agrícola, e não uma unidade federativa.',
      },
    ],
    fontes: [
      'IBGE Cidades (MA). https://cidades.ibge.gov.br/brasil/ma/panorama',
      'IBGE. Matopiba (quadro geográfico e definição oficial). https://www.ibge.gov.br/geociencias/organizacao-do-territorio/estrutura-territorial/34329-matopiba.html',
      'Embrapa. Nota técnica 1: delimitação do Matopiba. https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1037313/1/NT1DelimitacaoMatopiba.pdf',
      'Governo do Maranhão. https://www.ma.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-ac-historia ---------- */
  {
    temaId: 'reg-ac-historia',
    titulo: 'Acre: história',
    resumo:
      'Cai o Tratado de Petrópolis (1903), a Revolução Acreana e a passagem de território federal a estado (1962). As bancas trocam a natureza do acordo, as datas e os personagens.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Até o século XIX, a região do atual Acre estava em disputa entre Brasil e Bolívia. O **Tratado de Ayacucho** (1867) deixou a área ao sul do paralelo 10°20’ sob domínio boliviano, mas os **seringueiros** brasileiros ocuparam a região durante o **ciclo da borracha**. A tensão cresceu e gerou conflitos armados, como a **Revolução Acreana** (1902–1903), liderada por **Plácido de Castro**.',
      },
      {
        tipo: 'texto',
        texto:
          'O **Tratado de Petrópolis**, assinado em **17 de novembro de 1903**, incorporou o Acre ao Brasil. Em troca, o Brasil fez compensações à Bolívia, por meio de uma **permuta de territórios** e de outras contrapartidas, entre elas a construção de uma ferrovia (Madeira–Mamoré). Foi criado o **Território Federal do Acre**, em **1904**, que só virou **estado** em **15 de junho de 1962**, pela Lei nº 4.070.',
      },
      {
        tipo: 'lista',
        ordenada: true,
        itens: [
          '**1867:** Tratado de Ayacucho, com a fronteira pelo paralelo 10°20’ sul.',
          '**1899:** proclamação do “Estado Independente do Acre” por Luís Gálvez Rodríguez de Arias.',
          '**1902–1903:** Revolução Acreana, liderada por Plácido de Castro.',
          '**1903:** Tratado de Petrópolis com a Bolívia.',
          '**1904:** criação do Território Federal do Acre.',
          '**1962:** Acre elevado a estado (Lei nº 4.070, de 15/06/1962).',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Fato', 'Data', 'Pegadinha'],
          linhas: [
            ['Tratado de Ayacucho', '1867', 'Deixou o Acre com a Bolívia; não é o Tratado de Petrópolis.'],
            ['Tratado de Petrópolis', '17/11/1903', 'Formalizou a permuta de territórios e as compensações.'],
            ['Território Federal', '1904', 'Não é 1903: a data do tratado é uma e a do território, outra.'],
            ['Estado do Acre', '15/06/1962', 'Antes disso, era território federal por cerca de 58 anos.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Natureza do Tratado de Petrópolis',
        enunciado:
          'Sobre o Tratado de Petrópolis (1903), assinale a afirmativa correta: (A) estabeleceu a independência do Acre; (B) formalizou a permuta de territórios e compensações entre Brasil e Bolívia; (C) criou o estado do Acre em 1904; (D) transferiu o Acre ao Peru.',
        resolucao:
          '**Alternativa B.** O tratado formalizou a permuta e as compensações. A (A) confunde com o movimento de 1899; a (C) confunde a data do território com a do estado; a (D) inventa um terceiro país.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) Petrópolis (**1903**) é o acordo; **1904** é a criação do território; **1962** é a criação do estado; (b) o Tratado de Ayacucho (1867) deixou o Acre com a Bolívia, e não foi Petrópolis; (c) o “Estado Independente do Acre” de 1899 não é a Revolução Acreana, que foi liderada por Plácido de Castro; (d) o Acre foi território federal até 1962, e por isso é um estado relativamente novo.',
      },
    ],
    fontes: [
      'BRASIL. Lei nº 4.070, de 15 de junho de 1962 (eleva o Acre a estado). Planalto: https://www.planalto.gov.br/ccivil_03/leis/1950-1969/l4070.htm',
      'IBGE Cidades (AC). https://cidades.ibge.gov.br/brasil/ac/panorama',
      'Governo do Acre. https://www.ac.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-ac-geografia ---------- */
  {
    temaId: 'reg-ac-geografia',
    titulo: 'Acre: geografia e economia',
    resumo:
      'Cai a drenagem toda para a bacia do Amazonas, o clima equatorial, o relevo de planícies e baixos planaltos e a economia extrativista e de serviços. As bancas trocam a bacia hidrográfica e o tipo de atividade econômica.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O Acre fica na **Amazônia Ocidental**, na fronteira com o Peru e a Bolívia. Seu clima é **equatorial quente e úmido**, com chuvas abundantes. O relevo é de **planícies e baixos planaltos (depressões)**, sem grandes altitudes. Esse conjunto explica a densa floresta e a presença de rios de planície, com meandros e grande vazão.',
      },
      {
        tipo: 'texto',
        texto:
          'Todos os grandes rios acreanos pertencem à **bacia do Amazonas**: **Juruá, Purus, Acre, Iaco e Envira**. Isso significa que a drenagem do estado é toda para o Amazonas, e não para a bacia do Paraná ou para a do Tocantins. A economia tradicional é o **extrativismo** (borracha, castanha, madeira manejada), com pecuária e agricultura familiar, e um peso grande dos **serviços** e da administração pública.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Hidrografia:** rios de planície, todos da bacia amazônica.',
          '**Clima:** equatorial, quente e úmido.',
          '**Relevo:** planícies, baixos planaltos e depressões, sem altitudes elevadas.',
          '**Extrativismo:** borracha, castanha, madeira manejada; Reserva Extrativista Chico Mendes, criada pelo Decreto nº 99.144/1990 nos municípios de Xapuri, Rio Branco, Brasiléia e Assis Brasil.',
          '**Povos:** indígenas (inclusive grupos em isolamento), ribeirinhos, seringueiros e extrativistas.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Elemento', 'Característica', 'Pegadinha'],
          linhas: [
            ['Hidrografia', 'Rios da bacia amazônica', 'Não há drenagem para a bacia do Paraná.'],
            ['Relevo', 'Planícies e baixos planaltos', 'Não é um estado de serras elevadas.'],
            ['Clima', 'Equatorial quente e úmido', 'Não é semiárido.'],
            ['Economia', 'Extrativismo e serviços', 'Não é um polo industrial como o de Manaus.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Drenagem',
        enunciado:
          'Julgue: os principais rios do Acre, como o Juruá e o Purus, pertencem à bacia hidrográfica do Amazonas.',
        resolucao:
          '**Certo.** Os rios de planície acreanos drenam para o Amazonas. A banca costuma trocar essa bacia pela do Paraná ou pela do Tocantins.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o Acre não é drenado para a bacia do Paraná, mesmo que o enunciado mencione o “sul do Brasil”; (b) não é um estado de relevo serrano; (c) o clima é equatorial úmido, e não semiárido; (d) a economia é extrativista e de serviços, não de grande indústria.',
      },
    ],
    fontes: [
      'IBGE Cidades (AC). https://cidades.ibge.gov.br/brasil/ac/panorama',
      'Governo do Acre. https://www.ac.gov.br',
      'BRASIL. Decreto nº 99.144, de 12 de março de 1990 (cria a Reserva Extrativista Chico Mendes). Planalto: https://www.planalto.gov.br/ccivil_03/decreto/1990-1994/D99144.htm',
      'Instituto Chico Mendes de Conservação da Biodiversidade (ICMBio). https://www.gov.br/icmbio',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-mt-historia ---------- */
  {
    temaId: 'reg-mt-historia',
    titulo: 'Mato Grosso: história',
    resumo:
      'Cai a criação da Capitania de Mato Grosso (1748), a fronteira com o Paraguai e a Bolívia, a Guerra do Paraguai (Forte Coimbra, 1864) e a divisão de 1977. As bancas trocam datas e a ordem das capitais.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A ocupação de Mato Grosso começou com a **mineração do ouro**. Cuiabá foi a primeira grande povoação, e a região foi desmembrada de São Paulo pelo **alvará de 9 de maio de 1748**, que criou a **Capitania de Mato Grosso**. O primeiro governador, **Rolim de Moura**, chegou em 1751. A capital inicial foi **Vila Bela da Santíssima Trindade**, fundada em 1752 às margens do rio Guaporé, na fronteira com a Bolívia.',
      },
      {
        tipo: 'texto',
        texto:
          'A fronteira era o centro da estratégia militar. Pelo sul, a região se relacionava com o Paraguai, que era colônia espanhola, e a cidade de **Assunção** era referência de fronteira. Na **Guerra do Paraguai** (Tríplice Aliança), o Paraguai invadiu Mato Grosso em **dezembro de 1864**. O **Forte Coimbra** foi atacado e tomado pelos paraguaios.',
      },
      {
        tipo: 'lista',
        itens: [
          '**1748:** criação da Capitania de Mato Grosso (alvará de 9 de maio).',
          '**1751:** chegada do primeiro governador, Rolim de Moura.',
          '**1752:** fundação de Vila Bela, capital inicial.',
          '**1864:** invasão paraguaia; ataque ao Forte Coimbra em dezembro.',
          '**1889:** a província torna-se estado com a República.',
          '**1977:** criação do Mato Grosso do Sul pela Lei Complementar nº 31.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Fato', 'Data', 'Pegadinha'],
          linhas: [
            ['Capitania de Mato Grosso', '09/05/1748', 'Não é 1750, que é a data do Tratado de Madri.'],
            ['Capital inicial', 'Vila Bela, 1752', 'Não é Cuiabá; Cuiabá é a capital atual.'],
            ['Invasão paraguaia', 'Dezembro de 1864', 'Foi no início da Guerra do Paraguai.'],
            ['Mato Grosso do Sul', '1977', 'A divisão não ocorreu em 1889.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Invasão de 1864',
        enunciado:
          'Sobre a Guerra do Paraguai e Mato Grosso, assinale a afirmativa correta: (A) a invasão paraguaia ocorreu no fim do conflito, depois da retomada de Corumbá; (B) a invasão paraguaia começou no início do conflito e ocupou o território com pouca resistência inicial; (C) Mato Grosso não participou do conflito; (D) o Forte Coimbra nunca foi atacado.',
        resolucao:
          '**Alternativa B.** A invasão ocorreu no início do conflito, em 1864, e encontrou pouca resistência inicial pela fraca presença militar. As demais afirmativas invertem a ordem dos fatos ou negam a participação do estado.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a capitania foi criada em **1748**, e não em 1750 (Tratado de Madri); (b) a capital inicial foi **Vila Bela**, e não Cuiabá; (c) a invasão foi em **1864**, no início da guerra; (d) a divisão com o Mato Grosso do Sul foi em **1977**, e não em 1889, que é a data da passagem a estado.',
      },
    ],
    fontes: [
      'IBGE. Vila Bela da Santíssima Trindade (Biblioteca IBGE, DTB). https://biblioteca.ibge.gov.br/visualizacao/dtb/matogrosso/vilabeladasantissimatrindade.pdf',
      'IBGE Cidades (MT). https://cidades.ibge.gov.br/brasil/mt/panorama',
      'BRASIL. Lei Complementar nº 31, de 11 de outubro de 1977 (criação do Mato Grosso do Sul). Planalto: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp31.htm',
      'Governo de Mato Grosso. https://www.mt.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-mt-geografia ---------- */
  {
    temaId: 'reg-mt-geografia',
    titulo: 'Mato Grosso: geografia e economia',
    resumo:
      'Cai a distribuição dos três biomas (Amazônia, Cerrado e Pantanal), a liderança do rebanho bovino e da produção agrícola, a logística de escoamento e o risco de desmatamento. As bancas trocam a localização dos biomas e o sentido dos eixos rodoviários.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Mato Grosso ocupa uma área de **transição** entre três grandes domínios: a **Amazônia** no norte, o **Cerrado** no centro e leste, e o **Pantanal** no sudoeste. O Pantanal é uma planície inundável, drenada pela **Bacia do Alto Paraguai**. O relevo tem planaltos e chapadas, como o **Planalto dos Parecis** e a **Chapada dos Guimarães**, perto de Cuiabá.',
      },
      {
        tipo: 'texto',
        texto:
          'A economia está ligada ao **agronegócio** e à **pecuária**. O estado lidera o rebanho bovino do país (IBGE, Pesquisa da Pecuária Municipal, 2024) e figura entre os maiores produtores de **soja** e **algodão**. Como o estado fica longe dos portos, o escoamento depende de **rodovias** (como a **BR-163**, rumo ao Pará, e a **BR-364**) e da **ferrovia** que chega ao porto de Santos. O desmatamento amazônico aparece com destaque nas estatísticas recentes.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Domínio', 'Localização', 'Pegadinha'],
          linhas: [
            ['Amazônia', 'Norte do estado', 'Não é Cerrado.'],
            ['Cerrado', 'Centro e leste, onde se concentra a agricultura', 'Não é o bioma do sudoeste.'],
            ['Pantanal', 'Sudoeste, Bacia do Alto Paraguai', 'Não é Cerrado, mesmo tendo vegetação aberta.'],
            ['Chapada dos Guimarães', 'Perto de Cuiabá', 'Não fica na divisa com a Bolívia.'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Rebanho bovino:** Mato Grosso é o maior do país (IBGE, PPM 2024).',
          '**Agricultura:** soja, milho e algodão, com grande área no Cerrado.',
          '**Logística:** BR-163 (rumo a Santarém), BR-364 (ligação com Rondônia e o Sudeste) e ferrovia para o porto de Santos.',
          '**Ambiente:** o estado aparece entre os maiores riscos de desmatamento na Amazônia Legal.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Biomas',
        enunciado:
          'Julgue: o bioma Pantanal ocupa a porção sudoeste de Mato Grosso, drenada pela Bacia do Alto Paraguai.',
        resolucao:
          '**Certo.** O Pantanal é a planície inundável do sudoeste, na Bacia do Alto Paraguai. A banca costuma trocar o Pantanal pelo Cerrado ou pela Amazônia.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) Pantanal fica no **sudoeste**, e não no norte; (b) a Amazônia ocupa o **norte**, e o Cerrado, o centro e o leste; (c) o desmatamento é tema de gráfico: leia os valores e a legenda antes de concluir; (d) o escoamento é rodoviário e ferroviário, e a banca troca a rota ao descrever a BR-163 e a BR-364.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (quatro questões FGV 2024), o padrão cobra três eixos: (a) a localização dos biomas, com afirmativas V ou F; (b) a leitura de um gráfico de risco de desmatamento por estado, com a pergunta sobre a posição de Mato Grosso; (c) a logística de escoamento da produção para exportação. Os enunciados são longos. Leia o gráfico e a legenda antes das afirmativas, e confira a rota de escoamento.',
      },
    ],
    fontes: [
      'IBGE Cidades (MT). https://cidades.ibge.gov.br/brasil/mt/panorama',
      'IBGE. Pesquisa da Pecuária Municipal 2024 (informativo). https://biblioteca.ibge.gov.br/visualizacao/periodicos/84/ppm_2024_v52_br_informativo.pdf',
      'Companhia Nacional de Abastecimento (Conab). Acompanhamento de safra. https://www.conab.gov.br',
      'Governo de Mato Grosso. https://www.mt.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-go-historia ---------- */
  {
    temaId: 'reg-go-historia',
    titulo: 'Goiás: história',
    resumo:
      'Cai a Revolução de 1930 em Goiás, a construção de Goiânia (1933), a transferência da capital (1937) e a modernização do cerrado no regime militar. As bancas trocam as datas de fundação e de transferência e os protagonistas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A ocupação de Goiás começou com as **bandeiras** e a **mineração do ouro**, no século XVIII. A antiga capital foi **Vila Boa de Goiás**, hoje **Cidade de Goiás**, reconhecida como patrimônio mundial pela UNESCO. Nessa época, o território ainda estava ligado às decisões da Capitania de São Paulo e depois ganhou administração própria.',
      },
      {
        tipo: 'texto',
        texto:
          'Na **Revolução de 1930**, o movimento em Goiás foi liderado por **Pedro Ludovico Teixeira**, que depois se tornou interventor federal. Ele decidiu transferir a capital para uma cidade nova. O projeto de **Goiânia** foi encomendado ao arquiteto **Attílio Corrêa Lima**, em estilo **Art Déco**. A **pedra fundamental** foi lançada em **24 de outubro de 1933**. A transferência formal da capital ocorreu em **1937**, e a inauguração oficial, em **1942**.',
      },
      {
        tipo: 'lista',
        itens: [
          '**1933:** pedra fundamental de Goiânia (24/10), com o projeto de Attílio Corrêa Lima.',
          '**1937:** transferência formal da capital, da Cidade de Goiás para Goiânia.',
          '**1942:** inauguração oficial de Goiânia.',
          '**Regime militar:** modernização do cerrado, com pesquisa agropecuária e expansão da agricultura moderna.',
          '**1988:** o norte goiano é desmembrado e dá origem ao Tocantins.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Fato', 'Data', 'Pegadinha'],
          linhas: [
            ['Fundação de Goiânia', '24/10/1933', 'Foi a fundação; a transferência veio depois.'],
            ['Transferência da capital', '1937', 'Não é 1933; a Cidade de Goiás deixou de ser capital.'],
            ['Inauguração oficial', '1942', 'Não é a data da transferência.'],
            ['Revolução de 1930', '1930', 'Liderada por Pedro Ludovico Teixeira em Goiás.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Capital e datas',
        enunciado:
          'Em que ano a capital de Goiás foi formalmente transferida da Cidade de Goiás para Goiânia?',
        resolucao:
          '**1937.** A fundação de Goiânia, em 1933, é a data da pedra fundamental. A transferência formal veio em 1937, e a inauguração oficial, em 1942.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **1933** é a fundação de Goiânia; **1937** é a transferência da capital; **1942** é a inauguração oficial; (b) quem liderou a Revolução de 1930 em Goiás foi **Pedro Ludovico**; (c) Goiânia não foi fundada em 1937, e sim em 1933; (d) o Tocantins foi desmembrado de Goiás em **1988**, não em 1937 nem em 1960.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (três questões: duas FGV 2014 e uma do Instituto Verbena 2026), o padrão cobra três temas: (a) a Revolução de 1930 e a troca de grupos políticos no estado; (b) a modernização conservadora do regime militar, com a expansão da agricultura moderna no cerrado; (c) saúde pública e epidemias de varíola no século XIX, em textos de época. A banca usa textos longos. Identifique primeiro a época de cada fato e só depois a alternativa.',
      },
    ],
    fontes: [
      'Governo de Goiás. História da Cidade de Goiânia (Casa Civil). https://goias.gov.br/casacivil/goiania/',
      'IBGE Cidades (GO). https://cidades.ibge.gov.br/brasil/go/panorama',
      'Governo de Goiás. https://goias.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-go-geografia ---------- */
  {
    temaId: 'reg-go-geografia',
    titulo: 'Goiás: geografia e economia',
    resumo:
      'Cai o Cerrado como bioma dominante, os latossolos de baixa fertilidade natural, as duas grandes bacias, a urbanização e a polarização de Goiânia e a logística. As bancas trocam causa e efeito e o papel de cada região.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Goiás é quase todo coberto pelo **Cerrado**, com relevo de **chapadas e planaltos** no centro-oeste. Seus solos são predominantemente **latossolos**: profundos e bem drenados, mas de **baixa fertilidade natural**. Para serem usados na agricultura intensiva, precisam de **calagem** (correção da acidez) e **adubação**. Essa característica foi decisiva na modernização do cerrado nas décadas de 1960 e 1970.',
      },
      {
        tipo: 'texto',
        texto:
          'O estado drena para **duas grandes bacias**: a do **Paraná** (rios Paranaíba, Corumbá e São Marcos) e a do **Tocantins–Araguaia** (rios Araguaia e Paranã). A urbanização avançou rápido: em poucas décadas, a população urbana passou a ser a maior parte do total. **Goiânia** polariza uma grande região metropolitana, e seus problemas sociais se espalham pelos municípios vizinhos. O **entorno de Brasília** (Luziânia, Formosa e Águas Lindas) é outra área de forte dinâmica.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Bacias:** Paraná (Paranaíba) e Tocantins–Araguaia.',
          '**Economia:** agricultura (soja, milho, cana-de-açúcar), pecuária, mineração (fosfato, níquel e ouro) e indústria em Goiânia e Anápolis.',
          '**Logística:** Plataforma Logística Multimodal de Goiás, que busca reduzir custos de movimentação de cargas.',
          '**Urbanização:** Goiânia polariza municípios vizinhos.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Elemento', 'Característica', 'Pegadinha'],
          linhas: [
            ['Cerrado', 'Bioma dominante', 'Não é Caatinga.'],
            ['Latossolos', 'Solos profundos, pouco férteis', 'A baixa fertilidade exige calagem e adubação.'],
            ['Bacias', 'Paraná e Tocantins–Araguaia', 'Goiás não drena só para uma bacia.'],
            ['Entorno de Brasília', 'Luziânia, Formosa, Águas Lindas', 'Não é a região metropolitana de Goiânia.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Solos do cerrado',
        enunciado:
          'Julgue: o cerrado goiano apresenta, em grande parte, latossolos profundos e de baixa fertilidade natural, que exigem calagem e adubação para uso agrícola intensivo.',
        resolucao:
          '**Certo.** Os latossolos são profundos e bem drenados, mas pouco férteis em sua condição natural. A correção com calcário e a adubação tornam o uso agrícola possível.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) causa e efeito: a urbanização e os problemas sociais de Goiânia se espalham para os municípios vizinhos, e a banca inverte isso; (b) latossolo é profundo, mas pouco fértil; (c) Goiás tem duas grandes bacias, e não só uma; (d) o entorno de Brasília não é a região metropolitana de Goiânia.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (cinco questões: três FGV 2014 e duas Fundação Universa 2010), o padrão cobra: (a) os latossolos e o uso agrícola do cerrado; (b) a urbanização e a polarização de Goiânia, com afirmativas de causa e efeito; (c) a Plataforma Logística e o escoamento da produção; (d) municípios de destaque na produção, como o de cana-de-açúcar. A pegadinha mais comum é inverter causa e efeito.',
      },
    ],
    fontes: [
      'IBGE Cidades (GO). https://cidades.ibge.gov.br/brasil/go/panorama',
      'Governo de Goiás. https://goias.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-pe-geografia ---------- */
  {
    temaId: 'reg-pe-geografia',
    titulo: 'Pernambuco: geografia e economia',
    resumo:
      'Cai a divisão em Zona da Mata, Agreste e Sertão, o Vale do São Francisco, o polo de Suape e o Agreste das confecções. As bancas trocam a região com a atividade econômica e o município com o estado vizinho.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Pernambuco se divide em faixas paralelas ao litoral. A **Zona da Mata**, úmida e com **Mata Atlântica**, concentra a **cana-de-açúcar** e a região metropolitana do **Recife**. Em seguida vem o **Agreste**, de transição, com forte **indústria de confecções** e agricultura familiar. Por último, o **Sertão**, de clima **semiárido** e vegetação de **Caatinga**, com pecuária e irrigação.',
      },
      {
        tipo: 'texto',
        texto:
          'No oeste, o **rio São Francisco** banha o **Vale do São Francisco**, onde a **fruticultura irrigada** (manga e uva) se destaca. **Petrolina** fica em Pernambuco, e **Juazeiro** fica na Bahia, do outro lado do rio. No litoral sul, o **Complexo Industrial e Portuário de Suape**, no município de Ipojuca, é um dos principais polos industriais do estado. **Fernando de Noronha**, arquipélago de Pernambuco, é um distrito estadual.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Região', 'Característica', 'Atividade', 'Pegadinha'],
          linhas: [
            ['Zona da Mata', 'Úmida, Mata Atlântica', 'Cana-de-açúcar', 'Não é semiárida.'],
            ['Agreste', 'Transição', 'Confecções e agricultura familiar', 'Não é Sertão.'],
            ['Sertão', 'Semiárido, Caatinga', 'Pecuária e irrigação', 'Caatinga é o bioma.'],
            ['Vale do São Francisco', 'Irrigado, no oeste', 'Fruticultura (manga e uva)', 'Petrolina é PE; Juazeiro é BA.'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Confecções:** Caruaru, Toritama e Santa Cruz do Capibaribe, no Agreste.',
          '**Suape:** porto e complexo industrial em Ipojuca, no litoral sul.',
          '**Rios:** São Francisco (oeste) e Capibaribe (Recife).',
          '**Fernando de Noronha:** arquipélago, distrito estadual de Pernambuco.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Associação',
        enunciado:
          'Associe: (1) Zona da Mata; (2) Agreste; (3) Sertão do São Francisco. Atividades: (a) fruticultura irrigada; (b) confecções; (c) cana-de-açúcar.',
        resolucao:
          '**1-c, 2-b, 3-a.** A cana é da Zona da Mata, as confecções do Agreste e a fruticultura irrigada do Vale do São Francisco.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **Petrolina** é de Pernambuco e **Juazeiro** é da Bahia, em margens opostas do rio São Francisco; (b) Suape é um complexo portuário e industrial, e não o porto de Recife; (c) o Agreste não é o Sertão; (d) Caatinga é o bioma do Sertão, e a Zona da Mata tem Mata Atlântica.',
      },
    ],
    fontes: [
      'IBGE Cidades (PE). https://cidades.ibge.gov.br/brasil/pe/panorama',
      'Governo de Pernambuco. https://www.pe.gov.br',
      'IBGE. Divisão regional do Brasil (regiões intermediárias e imediatas, 2017). https://servicodados.ibge.gov.br/api/v1/localidades',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-pi-geografia ---------- */
  {
    temaId: 'reg-pi-geografia',
    titulo: 'Piauí: geografia e economia',
    resumo:
      'Cai o litoral curto e o Delta do Parnaíba, a capital Teresina (1852), a Caatinga e a Mata dos Cocais, e a economia do interior ligada ao babaçu e à agropecuária. As bancas trocam o rio de divisa e a localização dos destaques.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O Piauí tem **litoral muito curto**, na porção norte, onde fica o **Delta do Parnaíba**, formado na foz do rio Parnaíba. O **rio Parnaíba** é a divisa com o Maranhão e desemboca nesse delta. A capital, **Teresina**, foi fundada em **16 de agosto de 1852**, entre os rios Parnaíba e Poti.',
      },
      {
        tipo: 'texto',
        texto:
          'O interior é dominado pela **Caatinga** no semiárido e pelo **Cerrado** no sul e oeste. No leste e no norte aparece a **Mata dos Cocais**, com babaçu e carnaúba. A economia combina **agropecuária** (com avanço da soja no sul, na região do Matopiba), **extrativismo** do babaçu e da carnaúba e **turismo**, com destaque para o **Parque Nacional da Serra da Capivara**, com sítios arqueológicos, e o **Delta do Parnaíba**.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Delta do Parnaíba:** foz do rio Parnaíba, no litoral norte do estado.',
          '**Rio Parnaíba:** divisa com o Maranhão.',
          '**Teresina:** capital, entre os rios Parnaíba e Poti, fundada em 1852.',
          '**Serra da Capivara:** parque com sítios arqueológicos.',
          '**Mata dos Cocais:** babaçu e carnaúba no leste e no norte.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Destaque', 'Localização', 'Pegadinha'],
          linhas: [
            ['Delta do Parnaíba', 'Norte, litoral', 'Fica na foz do Parnaíba, e não no interior do estado.'],
            ['Serra da Capivara', 'Sul-sudeste, São Raimundo Nonato', 'Não é a Chapada do Araripe, que fica na divisa com o Ceará.'],
            ['Teresina', 'Centro-norte, fora do litoral', 'Não é uma capital litorânea.'],
            ['Mata dos Cocais', 'Leste e norte', 'Não é Caatinga.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Litoral e capital',
        enunciado:
          'Julgue: a capital do Piauí, Teresina, fica no litoral e é banhada pelo oceano Atlântico.',
        resolucao:
          '**Errado.** Teresina fica no interior, entre os rios Parnaíba e Poti. O litoral piauiense é curto e fica no norte.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o litoral piauiense é curto, e não extenso; (b) o rio Parnaíba separa Piauí e Maranhão, e não Piauí e Ceará; (c) a Serra da Capivara é um parque arqueológico, e não a Chapada do Araripe; (d) Teresina é capital do interior, fundada em 1852 entre os rios Parnaíba e Poti.',
      },
    ],
    fontes: [
      'IBGE. Teresina (Biblioteca IBGE, DTB). https://biblioteca.ibge.gov.br/visualizacao/dtb/piaui/teresina.pdf',
      'IBGE Cidades (PI). https://cidades.ibge.gov.br/brasil/pi/teresina/panorama',
      'Governo do Piauí. https://www.pi.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-al-historia ---------- */
  {
    temaId: 'reg-al-historia',
    titulo: 'Alagoas: história',
    resumo:
      'Cai a separação de Alagoas em relação a Pernambuco (decreto de 16 de setembro de 1817), a transferência da capital para Maceió (1839) e o Quilombo dos Palmares. As bancas trocam datas e a sequência de unidades administrativas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O território alagoano foi, durante séculos, parte da **Capitania de Pernambuco**, com economia baseada na **cana-de-açúcar**. A emancipação veio por decreto de **D. João VI**, de **16 de setembro de 1817**, que criou a **Capitania das Alagoas** desmembrada de Pernambuco.',
      },
      {
        tipo: 'texto',
        texto:
          'A capital foi transferida para **Maceió** em 1839, por lei provincial de 9 de dezembro de 1839; antes disso, a sede era a cidade de Alagoas, hoje **Marechal Deodoro**. No século XVII, a **Serra da Barriga**, no sul do estado, abrigou o **Quilombo dos Palmares**, liderado por Zumbi.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Fato', 'Data', 'Pegadinha'],
          linhas: [
            ['Criação da Capitania das Alagoas', '16/09/1817', 'Foi um decreto de D. João VI, desmembrando-a de Pernambuco.'],
            ['Maceió como capital', '1839', 'A sede anterior era a cidade de Alagoas, hoje Marechal Deodoro.'],
            ['Quilombo dos Palmares', 'Século XVII', 'Na Serra da Barriga, no sul do estado.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Emancipação',
        enunciado:
          'Qual é a data do decreto que desmembrou Alagoas de Pernambuco e criou a Capitania das Alagoas?',
        resolucao:
          '**16 de setembro de 1817**, por decreto de D. João VI. A data não é a da República (1889), nem a da capital (1839).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **1817** é a separação de Pernambuco; **1839** é a capital em Maceió; (b) a sede anterior a Maceió foi a cidade de Alagoas, hoje Marechal Deodoro, e não Penedo; (c) Palmares fica na Serra da Barriga, em Alagoas, e não em Pernambuco.',
      },
    ],
    fontes: [
      'BRASIL. Decreto de 16 de setembro de 1817 (criação da Capitania das Alagoas). Câmara dos Deputados (Legin). https://www2.camara.leg.br/legin/fed/decret_sn/anterioresa1824/decreto-39415-16-setembro-1817-569577-publicacaooriginal-92811-pe.html',
      'IBGE Cidades (AL). https://cidades.ibge.gov.br/brasil/al/panorama',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-ap-historia ---------- */
  {
    temaId: 'reg-ap-historia',
    titulo: 'Amapá: história',
    resumo:
      'Cai a Questão do Amapá (disputa com a França resolvida por arbitragem em 1900), a criação do Território Federal (1943) e a elevação a estado (1988). As bancas trocam a forma de solução (arbitragem × guerra) e as datas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Questão do Amapá** foi uma disputa de fronteira com a **França**, então com colônia na Guiana. Os franceses avançaram sobre o território em **1895**, e a discussão envolvia qual rio marcava o limite: o **Oiapoque** ou o **Araguari**. Em vez de guerra, os países firmaram um tratado de **arbitragem** em 1897.',
      },
      {
        tipo: 'texto',
        texto:
          'O árbitro foi o presidente da **Confederação Suíça** (Conselho Federal), **Walter Hauser**, que deu o laudo em **1º de dezembro de 1900**, favorável ao Brasil: a fronteira ficou no **rio Oiapoque**. A defesa brasileira foi conduzida pelo **Barão do Rio Branco**. Em **1943**, pelo Decreto-Lei nº 5.812, o Amapá foi desmembrado do Pará e virou **Território Federal**. Em **1988**, a Constituição o elevou a **estado**.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Fato', 'Data', 'Pegadinha'],
          linhas: [
            ['Intrusão francesa', '1895', 'Não houve guerra entre Brasil e França.'],
            ['Tratado de arbitragem', '1897', 'Assinado para resolver a disputa.'],
            ['Laudo arbitral', '01/12/1900', 'Favorável ao Brasil; árbitro Walter Hauser.'],
            ['Território Federal', '1943', 'Desmembrado do Pará; não era estado.'],
            ['Estado do Amapá', '1988', 'Pelo ADCT, art. 14, e não em 1943.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Solução da disputa',
        enunciado:
          'Como foi resolvida a Questão do Amapá entre Brasil e França? (A) por guerra; (B) por negociação bilateral sem árbitro; (C) por arbitragem internacional, confiada ao presidente da Confederação Suíça; (D) pela cessão do território à França.',
        resolucao:
          '**Alternativa C.** A arbitragem foi confiada ao presidente da Confederação Suíça, Walter Hauser, que deu o laudo em 1900. As demais alternativas descrevem métodos que não foram usados.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a disputa foi resolvida por **arbitragem**, e não por guerra; (b) o árbitro foi o presidente da **Suíça** (Walter Hauser); (c) a fronteira ficou no **Oiapoque**, e não no Araguari; (d) o Amapá foi **território federal** em 1943 e **estado** só em 1988.',
      },
    ],
    fontes: [
      'BRASIL. Constituição Federal de 1988, ADCT, art. 14 (criação do Estado do Amapá). Planalto (texto compilado): https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
      'BRASIL. Decreto-Lei nº 5.812, de 13 de setembro de 1943 (territórios federais). Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/1937-1946/del5812.htm',
      'IBGE Cidades (AP). https://cidades.ibge.gov.br/brasil/ap/macapa/panorama',
      'Governo do Amapá. https://www.ap.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cg-amazonia-geografia ---------- */
  {
    temaId: 'cg-amazonia-geografia',
    titulo: 'Amazônia Legal: geografia, biomas e economia',
    resumo:
      'Cai a diferença entre Amazônia Legal (área administrativa) e bioma Amazônia, a rede hidrográfica, a Zona Franca de Manaus e os grandes empreendimentos (Carajás, Balbina, Belo Monte). As bancas trocam o conceito administrativo pelo ambiental e a causa pelo efeito.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Amazônia Legal** é uma **área de atuação administrativa**, definida pela **Lei Complementar nº 124/2007**, que trata da competência da **SUDAM**. Ela reúne nove estados: **Acre, Amapá, Amazonas, Pará, Rondônia, Roraima, Tocantins, Mato Grosso** e a parte do **Maranhão** a oeste do meridiano 44º. É mais da metade do território nacional, mas não coincide com o bioma Amazônia.',
      },
      {
        tipo: 'texto',
        texto:
          'Dentro da Amazônia Legal há **Cerrado** (em Mato Grosso, Tocantins e no oeste do Maranhão) e **Pantanal** (em Mato Grosso). O **bioma Amazônia** ocupa a maior parte do Amazonas, do Pará, do Acre, do Amapá, de Rondônia e de Roraima. A **rede hidrográfica** é dominada pelo **rio Amazonas** e seus afluentes, como o **Negro**, o **Madeira**, o **Purus**, o **Juruá**, o **Tapajós** e o **Xingu**, mas o **Tocantins** deságua no Atlântico, pela Baía de Marajó, e fica fora da bacia do Amazonas.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Zona Franca de Manaus:** criada pelo Decreto-Lei nº 288/1967, com incentivos fiscais e polo industrial.',
          '**Serra dos Carajás (PA):** minério de ferro, escoado pela Estrada de Ferro Carajás até o Porto do Itaqui (MA).',
          '**Hidrelétricas:** Belo Monte (Xingu, PA), Tucuruí (Tocantins, PA), Balbina (Uatumã, AM) e as do Madeira (RO), com impactos socioambientais discutidos.',
          '**Agropecuária:** soja e pecuária em Mato Grosso, Tocantins e Pará.',
          '**Extrativismo:** castanha, açaí, madeira manejada e pesca.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Elemento', 'Característica', 'Pegadinha'],
          linhas: [
            ['Amazônia Legal', 'Área administrativa, nove estados', 'Não é bioma; inclui Cerrado e Pantanal.'],
            ['Maranhão na Amazônia Legal', 'Só a parte a oeste do meridiano 44º', 'Não é o estado inteiro.'],
            ['Rio Tocantins', 'Deságua no Atlântico (Baía de Marajó)', 'Não é afluente do Amazonas.'],
            ['Zona Franca de Manaus', 'Decreto-Lei nº 288/1967', 'Não é livre comércio sem regras: tem incentivos fiscais específicos.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Amazônia Legal × bioma',
        enunciado: 'Julgue: a Amazônia Legal inclui áreas de Cerrado.',
        resolucao:
          '**Certo.** A Amazônia Legal é uma área administrativa. Mato Grosso, Tocantins e o oeste do Maranhão têm Cerrado dentro dela.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) Amazônia Legal não é o mesmo que bioma Amazônia; (b) o Maranhão entra só com a parte a oeste do meridiano 44º; (c) o Tocantins drena para o Atlântico, e não para o Amazonas; (d) a Zona Franca é de Manaus e tem regras e incentivos próprios; (e) Balbina gerou impactos ambientais discutidos, e a banca costuma inverter causa e efeito.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (treze questões de Cebraspe, FGV e outras bancas, de 2019 a 2023), o padrão é: (a) confundir Amazônia Legal com bioma; (b) afirmativas sobre a Zona Franca de Manaus, como incentivos fiscais e crescimento urbano de Manaus; (c) impactos de hidrelétricas e de projetos de gás e petróleo sobre a bacia e as populações locais; (d) a rede urbana de Manaus como polo regional. Em afirmativas V ou F, a banca troca o efeito pela causa e exagera o papel de um único empreendimento.',
      },
    ],
    fontes: [
      'BRASIL. Lei Complementar nº 124, de 3 de janeiro de 2007 (área de atuação da SUDAM). Planalto: https://www.planalto.gov.br/ccivil_03/LEIS/LCP/Lcp124.htm',
      'BRASIL. Decreto-Lei nº 288, de 28 de fevereiro de 1967 (Zona Franca de Manaus). Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/del0288.htm',
      'SUFRAMA (Superintendência da Zona Franca de Manaus). https://www.gov.br/suframa',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cg-amazonia-historia ---------- */
  {
    temaId: 'cg-amazonia-historia',
    titulo: 'Amazônia e Rondônia: história e ocupação',
    resumo:
      'Cai o sistema de aviamento e o ciclo da borracha, a política pombalina para os indígenas, a abertura do Amazonas à navegação internacional (1866–1867) e a formação de Rondônia. As bancas relacionam unidades administrativas e datas, e trocam causa e efeito.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A ocupação da Amazônia começou com a **Coroa portuguesa**, que organizou o **Estado do Maranhão** e depois o **Estado do Grão-Pará e Rio Negro**. Com o **Tratado de Madri** (1750), a fronteira passou a seguir o princípio do **uti possidetis**, ou seja, ficava com quem ocupava. O **Marquês de Pombal** (no reinado de D. José I) tirou dos missionários o controle sobre os indígenas e criou o **Diretório dos Índios** (1757), dando controle direto ao Estado.',
      },
      {
        tipo: 'texto',
        texto:
          'No ciclo da **borracha** (aproximadamente 1879 a 1912), a exploração dependia do **sistema de aviamento**: o comerciante adiantava mercadorias ao seringueiro, que pagava com borracha, sempre em dívida. A região vivia um comércio “às avessas”, em que o lucro estava na intermediação. Para escoar a produção, foi construída a **Estrada de Ferro Madeira–Mamoré**. A **abertura do rio Amazonas** à navegação internacional veio com os decretos de **1866** (nº 3.749) e **1867** (nº 3.920), este último com o regulamento da navegação.',
      },
      {
        tipo: 'lista',
        itens: [
          '**1750:** Tratado de Madri (uti possidetis).',
          '**1757:** Diretório dos Índios, de Pombal.',
          '**1866–1867:** decretos que abrem o Amazonas à navegação internacional.',
          '**1903:** Tratado de Petrópolis (Acre).',
          '**1943:** criação do Território Federal do Guaporé (Rondônia), com capital em Porto Velho.',
          '**1981–1982:** Rondônia vira estado (Lei Complementar nº 41, de 22/12/1981, instalado em 1982).',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Fato', 'Data', 'Pegadinha'],
          linhas: [
            ['Diretório dos Índios', '1757', 'Pombal tirou o poder dos missionários.'],
            ['Abertura do Amazonas', '1866 (decreto) e 1867 (vigor)', 'A data 1866 é a do decreto; o regulamento da navegação é de 1867.'],
            ['Ciclo da borracha', 'c. 1879–1912', 'Sistema de aviamento, com dívida do seringueiro.'],
            ['Território do Guaporé (Rondônia)', '1943', 'Não é estado; o estado veio em 1981–1982.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Política pombalina',
        enunciado:
          'No reinado de D. José I, Pombal tratou da Amazônia. Assinale a afirmativa que caracteriza corretamente a política em relação aos indígenas: (A) o controle direto do Estado substituiu a mediação dos religiosos; (B) os missionários mantiveram o controle total; (C) os indígenas foram excluídos das políticas; (D) a escravidão indígena foi ampliada.',
        resolucao:
          '**Alternativa A.** Pombal retirou o poder dos missionários e colocou o controle no Estado. As demais afirmativas invertem essa política.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **aviamento** é sistema de crédito com dívida, e não de propriedade da terra; (b) o decreto de abertura é de **1866**, e o regulamento da navegação é de **1867**; (c) Rondônia foi **território** em 1943 e **estado** em 1981–1982; (d) o Tratado de Madri (1750) não é o Tratado de Petrópolis (1903); (e) o Diretório dos Índios é de Pombal (1757), não dos jesuítas.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (sete questões: Cebraspe 2023 e FGV 2022 e 2024), o padrão cobra: (a) o sistema de aviamento e o ciclo da borracha; (b) a política pombalina para os indígenas; (c) a abertura do Amazonas e o debate parlamentar; (d) a estrutura administrativa colonial, em questões de relacionar unidades e descrições; (e) uma charge sobre o Acre e a diplomacia. A banca relaciona datas e unidades e atribui a uma política o efeito de outra.',
      },
    ],
    fontes: [
      'Câmara dos Deputados (Legin). Decreto nº 3.749, de 7 de dezembro de 1866 (abertura do Amazonas). https://www2.camara.leg.br/legin/fed/decret/1824-1899/decreto-3749-7-dezembro-1866-554560-publicacaooriginal-73201-pe.html',
      'Câmara dos Deputados (Legin). Decreto nº 3.920, de 31 de julho de 1867 (regulamento da navegação). https://www2.camara.leg.br/legin/fed/decret/1824-1899/decreto-3920-31-julho-1867-554152-publicacaooriginal-72597-pe.html',
      'BRASIL. Decreto-Lei nº 5.812, de 13 de setembro de 1943. Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/1937-1946/del5812.htm',
      'IBGE Cidades (RO). https://cidades.ibge.gov.br/brasil/ro/porto-velho/panorama',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-to-historia ---------- */
  {
    temaId: 'reg-to-historia',
    titulo: 'Tocantins: história',
    resumo:
      'Cai a criação do Tocantins pela Constituição de 1988 (art. 13 do ADCT), a instalação em 1989, a história do norte goiano e a Belém–Brasília. As bancas trocam a data de criação com a de instalação e a capital provisória com a definitiva.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O Tocantins nasceu do **norte de Goiás**, região pouco atendida pelo governo federal até meados do século XX. A **Belém–Brasília**, construída entre **1958 e 1960**, cortou a região e acelerou o povoamento, a pecuária e a abertura de fazendas. O movimento pela separação ganhou força nas décadas seguintes.',
      },
      {
        tipo: 'texto',
        texto:
          'O estado foi criado pelo **art. 13 do Ato das Disposições Constitucionais Transitórias** (ADCT) da Constituição de 1988, que desmembrou o território de Goiás. A instalação ocorreu em **1º de janeiro de 1989**. A capital provisória foi **Miracema do Tocantins**; a definitiva é **Palmas**, planejada e construída a partir de 1989. Por ter sido criado pela Constituição de 1988, o Tocantins é apontado como o último estado criado no país.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Fato', 'Data', 'Pegadinha'],
          linhas: [
            ['Criação pela Constituição', 'Promulgada em 05/10/1988', 'Criação não é a mesma data da instalação.'],
            ['Instalação', '01/01/1989', 'Não é 1988.'],
            ['Capital provisória', 'Miracema do Tocantins', 'Não é a capital atual.'],
            ['Capital definitiva', 'Palmas', 'Planejada a partir de 1989.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Base legal',
        enunciado: 'Em que artigo do ADCT da Constituição de 1988 foi criado o estado do Tocantins?',
        resolucao:
          '**Art. 13 do ADCT.** Ele previu o desmembramento de Goiás e fixou a instalação para não antes de 1º de janeiro de 1989.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) criação (1988) × instalação (1989); (b) Miracema foi a capital provisória, e Palmas é a definitiva; (c) o estado foi desmembrado de **Goiás**, e não de Mato Grosso; (d) a Belém–Brasília (1958–1960) não criou o estado: ela apenas acelerou o povoamento da região.',
      },
    ],
    fontes: [
      'BRASIL. Constituição Federal de 1988, ADCT, art. 13 (criação do Estado do Tocantins). Planalto (texto compilado): https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
      'BRASIL. Emenda Constitucional nº 110, de 2021 (convalida atos de 1989 a 1994). Câmara dos Deputados (Legin): https://www2.camara.leg.br/legin/fed/emecon/2021/emendaconstitucional-110-12-julho-2021-791579-norma-pl.html',
      'IBGE Cidades (TO). https://cidades.ibge.gov.br/brasil/to/palmas/panorama',
      'Governo do Tocantins. https://www.to.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-to-geografia ---------- */
  {
    temaId: 'reg-to-geografia',
    titulo: 'Tocantins: geografia e economia',
    resumo:
      'Cai o Cerrado como bioma dominante, a não inserção do estado no semiárido, a Ilha do Bananal, a bacia Tocantins–Araguaia e a economia ligada à agropecuária e à infraestrutura. As bancas trocam o bioma, a bacia de drenagem e a posição do estado nos rankings.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O Tocantins é um estado de **transição** entre o **Cerrado**, que predomina, e a **Amazônia**, no norte e no leste. Não está inserido em região semiárida. O relevo tem **planaltos e chapadas** e a **planície aluvial** dos rios Tocantins e Araguaia, que formam a **bacia Tocantins–Araguaia**. Essa bacia drena para o **Atlântico**, pela Baía de Marajó, e não para o Amazonas.',
      },
      {
        tipo: 'texto',
        texto:
          'A **Ilha do Bananal**, entre os canais do rio Araguaia, é apontada como a **maior ilha fluvial do mundo**. Ela tem um regime de cheias que transforma grande parte do território entre a seca e a chuva, e parte dela é ocupada pelo **Parque Nacional do Araguaia** e por terras indígenas. A economia combina **agropecuária** (soja, arroz e pecuária, com avanço no sul e leste, na região do Matopiba), **turismo** (como o Jalapão) e a administração de **Palmas**, polo regional.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Bioma:** Cerrado dominante; Amazônia no norte e leste.',
          '**Bacia:** Tocantins–Araguaia, com drenagem para o Atlântico.',
          '**Ilha do Bananal:** maior ilha fluvial do mundo, no rio Araguaia.',
          '**Jalapão:** turismo no leste (dunas e fervedouros).',
          '**Matopiba:** o Tocantins integra a região, com 139 municípios (Embrapa, Nota Técnica 1, 2014).',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Elemento', 'Característica', 'Pegadinha'],
          linhas: [
            ['Ilha do Bananal', 'Maior ilha fluvial do mundo', 'Não é a Marajó, que é fluviomarinha.'],
            ['Clima e bioma', 'Cerrado, sem semiárido', 'Não está inserido em região semiárida.'],
            ['Bacia', 'Tocantins–Araguaia', 'Drena para o Atlântico, não para o Amazonas.'],
            ['Jalapão', 'Leste, turismo', 'Não é o litoral.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Semiárido',
        enunciado:
          'Julgue: o estado do Tocantins está inserido em uma região semiárida e não apresenta predomínio do Cerrado.',
        resolucao:
          '**Errado.** O Tocantins não está inserido em região semiárida, e o Cerrado é o bioma predominante.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a Ilha do Bananal é fluvial; a Marajó é fluviomarinha, e não é a maior ilha fluvial; (b) o estado não é semiárido; (c) o Tocantins drena para o Atlântico, e não para o Amazonas; (d) não afirme posições em rankings econômicos sem conferir a fonte e o ano.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas (quatro questões Cebraspe 2024), o padrão cobra: (a) a inserção do estado no semiárido, com afirmativas V ou F; (b) o papel da Belém–Brasília e da infraestrutura na estrutura produtiva; (c) Palmas como polo regional de base econômica; (d) o sistema hidrográfico Tocantins–Araguaia. A banca usa rankings e posições sem fonte. Verifique o ano e a fonte antes de aceitar a afirmativa.',
      },
    ],
    fontes: [
      'IBGE Cidades (TO). https://cidades.ibge.gov.br/brasil/to/panorama',
      'Instituto Chico Mendes de Conservação da Biodiversidade (ICMBio). Parque Nacional do Araguaia. https://www.gov.br/icmbio',
      'Embrapa. Nota técnica 1: delimitação do Matopiba. https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1037313/1/NT1DelimitacaoMatopiba.pdf',
      'Governo do Tocantins. https://www.to.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- reg-to-institucional ---------- */
  {
    temaId: 'reg-to-institucional',
    titulo: 'Tocantins: instituições e administração estadual',
    resumo:
      'Cai a Constituição estadual de 1989, a Assembleia Legislativa unicameral, a Defensoria Pública e o papel das instituições federais na titulação de terras quilombolas. As bancas trocam o órgão responsável por cada ato, como certificação e titulação.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Constituição do Estado do Tocantins** foi promulgada em **5 de outubro de 1989**, e organiza os três poderes estaduais. O **Legislativo** é a **Assembleia Legislativa**, unicameral: há só uma casa, e não duas como no Congresso Nacional. O **Executivo** é chefiado pelo governador, e o **Judiciário** tem sede em Palmas.',
      },
      {
        tipo: 'texto',
        texto:
          'A **Defensoria Pública** presta assistência jurídica gratuita e atua na defesa de direitos de populações vulneráveis, entre elas as **comunidades quilombolas**, que são várias no estado. Mas a identificação e a titulação das terras seguem regras federais: a **Fundação Cultural Palmares** certifica a autodefinição quilombola, e o **INCRA** faz a delimitação e a titulação das terras, conforme o **Decreto nº 4.887/2003**.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Instituição', 'Papel', 'Pegadinha'],
          linhas: [
            ['Assembleia Legislativa', 'Legislativo estadual unicameral', 'Não é a Câmara dos Deputados.'],
            ['Defensoria Pública', 'Assistência jurídica e defesa de direitos', 'Não titula terras.'],
            ['Fundação Cultural Palmares', 'Certifica a autodefinição quilombola', 'Não titula a terra.'],
            ['INCRA', 'Delimitação e titulação de terras quilombolas', 'Não certifica a identidade.'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Defensoria e quilombolas',
        enunciado:
          'Julgue: a Defensoria Pública tem papel relevante na garantia de direitos das comunidades quilombolas do Tocantins.',
        resolucao:
          '**Certo.** A Defensoria presta assistência jurídica e atua na defesa dos direitos dessas comunidades. A banca costuma acrescentar que ela também titula as terras, o que é errado.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a Assembleia Legislativa é unicameral, e não tem Senado; (b) a certidão de autodefinição quilombola é da Fundação Cultural Palmares, e não do INCRA; (c) a titulação das terras é do INCRA; (d) a Constituição do Tocantins (1989) não é a Constituição Federal (1988).',
      },
    ],
    fontes: [
      'BRASIL. Decreto nº 4.887, de 20 de novembro de 2003 (titulação de terras quilombolas). Planalto: https://www.planalto.gov.br/ccivil_03/decreto/2003/D4887.htm',
      'Assembleia Legislativa do Tocantins (texto da Constituição Estadual de 1989). https://www.al.to.leg.br',
      'Fundação Cultural Palmares. https://www.gov.br/palmares',
      'Governo do Tocantins. https://www.to.gov.br',
    ],
    atualizadoEm: ATUALIZADO,
  },
];
