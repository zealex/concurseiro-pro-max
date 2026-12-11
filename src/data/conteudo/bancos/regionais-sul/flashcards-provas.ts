import type { Flashcard } from '../../../types';

/** Flashcards complementares do que caiu nas provas reais (matéria geral). */
export const FLASHCARDS_PROVA: Flashcard[] = [
  /* ---------- reg-ma-historia ---------- */
  { id: 'reg-ma-historia-f01', temaId: 'reg-ma-historia', frente: 'Quando e por quem foi fundada São Luís?', verso: 'Em 1612, pelos franceses (França Equinocial). Os portugueses a tomaram em 1615.' },
  { id: 'reg-ma-historia-f02', temaId: 'reg-ma-historia', frente: 'Quando o Maranhão aderiu à Independência, e por que essa adesão foi decidida?', verso: 'Em 28/07/1823, formalizada pela Câmara da província depois da chegada de Lord Cochrane. Foi em grande parte pacífica.' },
  { id: 'reg-ma-historia-f03', temaId: 'reg-ma-historia', frente: 'Qual foi a última província a aderir à Independência?', verso: 'O Pará, em 15/08/1823. Não foi o Maranhão.' },
  { id: 'reg-ma-historia-f04', temaId: 'reg-ma-historia', frente: 'Quando ocorreu a Balaiada e quem a reprimiu?', verso: 'Entre 1838 e 1841. A repressão foi comandada por Luís Alves de Lima e Silva, futuro Duque de Caxias.' },
  { id: 'reg-ma-historia-f05', temaId: 'reg-ma-historia', frente: 'Qual era a composição social da Balaiada?', verso: 'Heterogênea: trabalhadores pobres, vaqueiros e escravizados, contra as elites locais. Não foi movimento de uma só classe.' },
  { id: 'reg-ma-historia-f06', temaId: 'reg-ma-historia', frente: 'Quem foi Lord Cochrane na história do Maranhão?', verso: 'Almirante britânico contratado por D. Pedro I. Sua esquadra chegou à Baía de São Marcos e pressionou a adesão de 1823.' },

  /* ---------- reg-ma-geografia ---------- */
  { id: 'reg-ma-geografia-f01', temaId: 'reg-ma-geografia', frente: 'Qual bacia sedimentar domina o relevo maranhense?', verso: 'A Bacia Sedimentar do Parnaíba, com chapadas e tabuleiros de formas tabulares e subtabulares.' },
  { id: 'reg-ma-geografia-f02', temaId: 'reg-ma-geografia', frente: 'Qual formação vegetal de transição, dominada pelo babaçu, marca o leste e o centro-norte do Maranhão?', verso: 'A Mata dos Cocais.' },
  { id: 'reg-ma-geografia-f03', temaId: 'reg-ma-geografia', frente: 'Qual rio é a divisa entre Maranhão e Piauí?', verso: 'O rio Parnaíba, que segue até o litoral norte e forma o delta.' },
  { id: 'reg-ma-geografia-f04', temaId: 'reg-ma-geografia', frente: 'Qual é a planície alagável com muitos lagos no Maranhão?', verso: 'A Baixada Maranhense. Não é chapada.' },
  { id: 'reg-ma-geografia-f05', temaId: 'reg-ma-geografia', frente: 'Onde ficam os Lençóis Maranhenses?', verso: 'No litoral noroeste do estado, com dunas e lagoas.' },
  { id: 'reg-ma-geografia-f06', temaId: 'reg-ma-geografia', frente: 'Qual porto de São Luís é ligado à Estrada de Ferro Carajás?', verso: 'O Porto do Itaqui.' },

  /* ---------- reg-ac-historia ---------- */
  { id: 'reg-ac-historia-f01', temaId: 'reg-ac-historia', frente: 'Qual tratado incorporou o Acre ao Brasil, e em que data?', verso: 'O Tratado de Petrópolis, em 17/11/1903, com a Bolívia. Formalizou a permuta de territórios e as compensações.' },
  { id: 'reg-ac-historia-f02', temaId: 'reg-ac-historia', frente: 'Quem liderou a Revolução Acreana (1902–1903)?', verso: 'Plácido de Castro.' },
  { id: 'reg-ac-historia-f03', temaId: 'reg-ac-historia', frente: 'Em que ano o Acre virou território federal e em que ano virou estado?', verso: 'Território em 1904; estado em 15/06/1962, pela Lei nº 4.070.', fonte: 'Lei nº 4.070/1962' },
  { id: 'reg-ac-historia-f04', temaId: 'reg-ac-historia', frente: 'Qual tratado de 1867 deixou o atual Acre sob a Bolívia?', verso: 'O Tratado de Ayacucho, com a fronteira pelo paralelo 10°20’ sul.' },
  { id: 'reg-ac-historia-f05', temaId: 'reg-ac-historia', frente: 'Quem proclamou o “Estado Independente do Acre” em 1899?', verso: 'Luís Gálvez Rodríguez de Arias, boliviano. Não é a Revolução Acreana.' },
  { id: 'reg-ac-historia-f06', temaId: 'reg-ac-historia', frente: 'Qual produto marcou o extrativismo acreano no fim do século XIX e início do XX?', verso: 'A borracha, no ciclo da borracha, com o sistema de aviamento.' },

  /* ---------- reg-ac-geografia ---------- */
  { id: 'reg-ac-geografia-f01', temaId: 'reg-ac-geografia', frente: 'Para qual bacia hidrográfica drenam os rios acreanos?', verso: 'Bacia do Amazonas: Juruá, Purus, Acre, Iaco e Envira.' },
  { id: 'reg-ac-geografia-f02', temaId: 'reg-ac-geografia', frente: 'Qual é o clima predominante no Acre?', verso: 'Equatorial, quente e úmido, com chuvas abundantes. Não é semiárido.' },
  { id: 'reg-ac-geografia-f03', temaId: 'reg-ac-geografia', frente: 'Em quais municípios acreanos fica a Reserva Extrativista Chico Mendes?', verso: 'Xapuri, Rio Branco, Brasiléia e Assis Brasil, segundo o Decreto nº 99.144/1990.', fonte: 'Decreto nº 99.144/1990, art. 1º' },
  { id: 'reg-ac-geografia-f04', temaId: 'reg-ac-geografia', frente: 'Qual é o tipo de relevo predominante no Acre?', verso: 'Planícies e baixos planaltos (depressões), sem grandes altitudes.' },
  { id: 'reg-ac-geografia-f05', temaId: 'reg-ac-geografia', frente: 'Além do extrativismo e da pecuária, qual setor tem grande peso na economia acreana?', verso: 'Os serviços e a administração pública.' },
  { id: 'reg-ac-geografia-f06', temaId: 'reg-ac-geografia', frente: 'Quais grupos tradicionais marcam a população acreana, além dos seringueiros?', verso: 'Povos indígenas (inclusive grupos em isolamento), ribeirinhos e extrativistas.' },

  /* ---------- reg-mt-historia ---------- */
  { id: 'reg-mt-historia-f01', temaId: 'reg-mt-historia', frente: 'Quando foi criada a Capitania de Mato Grosso, e por qual ato?', verso: 'Em 09/05/1748, por alvará régio, desmembrada de São Paulo.' },
  { id: 'reg-mt-historia-f02', temaId: 'reg-mt-historia', frente: 'Qual foi a primeira capital de Mato Grosso?', verso: 'Vila Bela da Santíssima Trindade (1752), às margens do Guaporé. Cuiabá a sucedeu como capital.' },
  { id: 'reg-mt-historia-f03', temaId: 'reg-mt-historia', frente: 'Quando o Forte Coimbra foi atacado pelos paraguaios?', verso: 'Em dezembro de 1864, no início da Guerra do Paraguai.' },
  { id: 'reg-mt-historia-f04', temaId: 'reg-mt-historia', frente: 'Por que a fronteira sul de Mato Grosso era estratégica no século XVIII?', verso: 'Fazia fronteira com o Paraguai espanhol, cuja cidade-referência era Assunção.' },
  { id: 'reg-mt-historia-f05', temaId: 'reg-mt-historia', frente: 'Quando o Mato Grosso do Sul foi separado de Mato Grosso?', verso: 'Em 1977, pela Lei Complementar nº 31.' },
  { id: 'reg-mt-historia-f06', temaId: 'reg-mt-historia', frente: 'Quando a antiga província de Mato Grosso virou estado?', verso: 'Em 1889, com a República.' },

  /* ---------- reg-mt-geografia ---------- */
  { id: 'reg-mt-geografia-f01', temaId: 'reg-mt-geografia', frente: 'Quais são os três grandes biomas de Mato Grosso, e onde ficam?', verso: 'Amazônia (norte), Cerrado (centro e leste) e Pantanal (sudoeste).' },
  { id: 'reg-mt-geografia-f02', temaId: 'reg-mt-geografia', frente: 'Qual bacia drena o Pantanal mato-grossense?', verso: 'A Bacia do Alto Paraguai.' },
  { id: 'reg-mt-geografia-f03', temaId: 'reg-mt-geografia', frente: 'Qual estado tem o maior rebanho bovino do Brasil?', verso: 'Mato Grosso, segundo a Pesquisa da Pecuária Municipal do IBGE (2024).', fonte: 'IBGE, PPM 2024' },
  { id: 'reg-mt-geografia-f04', temaId: 'reg-mt-geografia', frente: 'Qual rodovia liga Mato Grosso ao norte, rumo a Santarém (PA)?', verso: 'A BR-163.' },
  { id: 'reg-mt-geografia-f05', temaId: 'reg-mt-geografia', frente: 'Qual ferrovia dá a Mato Grosso acesso ao porto de Santos?', verso: 'A Malha Norte (Rumo).' },
  { id: 'reg-mt-geografia-f06', temaId: 'reg-mt-geografia', frente: 'Qual chapada fica perto de Cuiabá e é conhecida pelo Véu de Noiva?', verso: 'A Chapada dos Guimarães.' },

  /* ---------- reg-go-historia ---------- */
  { id: 'reg-go-historia-f01', temaId: 'reg-go-historia', frente: 'Quem liderou a Revolução de 1930 em Goiás e a construção de Goiânia?', verso: 'Pedro Ludovico Teixeira, depois interventor federal.' },
  { id: 'reg-go-historia-f02', temaId: 'reg-go-historia', frente: 'Quando foi lançada a pedra fundamental de Goiânia?', verso: 'Em 24/10/1933, com o projeto de Attílio Corrêa Lima.' },
  { id: 'reg-go-historia-f03', temaId: 'reg-go-historia', frente: 'Em que ano a capital foi formalmente transferida para Goiânia?', verso: 'Em 1937. A inauguração oficial veio em 1942.' },
  { id: 'reg-go-historia-f04', temaId: 'reg-go-historia', frente: 'Qual era a antiga capital de Goiás?', verso: 'Vila Boa de Goiás, hoje Cidade de Goiás.' },
  { id: 'reg-go-historia-f05', temaId: 'reg-go-historia', frente: 'Qual é o estilo arquitetônico do projeto urbanístico de Goiânia?', verso: 'Art Déco.' },
  { id: 'reg-go-historia-f06', temaId: 'reg-go-historia', frente: 'Qual instituição ligada a Goiás apoiou a expansão agrícola do cerrado no regime militar?', verso: 'A Emgopa (Empresa Goiana de Pesquisa Agropecuária), no contexto da modernização conservadora.' },

  /* ---------- reg-go-geografia ---------- */
  { id: 'reg-go-geografia-f01', temaId: 'reg-go-geografia', frente: 'Quais são as duas grandes bacias hidrográficas de Goiás?', verso: 'Paraná (rio Paranaíba) e Tocantins–Araguaia.' },
  { id: 'reg-go-geografia-f02', temaId: 'reg-go-geografia', frente: 'Qual é o bioma predominante em Goiás?', verso: 'O Cerrado.' },
  { id: 'reg-go-geografia-f03', temaId: 'reg-go-geografia', frente: 'Qual é a característica dos latossolos goianos?', verso: 'Solos profundos e bem drenados, de baixa fertilidade natural: exigem calagem e adubação.' },
  { id: 'reg-go-geografia-f04', temaId: 'reg-go-geografia', frente: 'Quais municípios goianos formam o entorno de Brasília?', verso: 'Luziânia, Formosa e Águas Lindas, entre outros.' },
  { id: 'reg-go-geografia-f05', temaId: 'reg-go-geografia', frente: 'Qual cidade goiana concentra o Distrito Agroindustrial?', verso: 'Anápolis.' },
  { id: 'reg-go-geografia-f06', temaId: 'reg-go-geografia', frente: 'Qual é o efeito da polarização de Goiânia sobre os municípios vizinhos?', verso: 'Aumento de problemas sociais e de moradia nos municípios vizinhos, que recebem parte da demanda da capital.' },

  /* ---------- reg-pe-geografia ---------- */
  { id: 'reg-pe-geografia-f01', temaId: 'reg-pe-geografia', frente: 'Quais são as três faixas de Pernambuco, do litoral ao interior?', verso: 'Zona da Mata, Agreste e Sertão, com o Vale do São Francisco no oeste.' },
  { id: 'reg-pe-geografia-f02', temaId: 'reg-pe-geografia', frente: 'Qual é o polo de confecções do Agreste pernambucano?', verso: 'Caruaru, Toritama e Santa Cruz do Capibaribe.' },
  { id: 'reg-pe-geografia-f03', temaId: 'reg-pe-geografia', frente: 'Qual é o complexo portuário e industrial do litoral sul de Pernambuco?', verso: 'O Complexo de Suape, no município de Ipojuca.' },
  { id: 'reg-pe-geografia-f04', temaId: 'reg-pe-geografia', frente: 'Qual é o rio que banha o oeste de Pernambuco e a fruticultura irrigada?', verso: 'O rio São Francisco, no Vale do São Francisco.' },
  { id: 'reg-pe-geografia-f05', temaId: 'reg-pe-geografia', frente: 'Petrolina é de Pernambuco ou da Bahia?', verso: 'De Pernambuco. Juazeiro, do outro lado do rio, é da Bahia.' },
  { id: 'reg-pe-geografia-f06', temaId: 'reg-pe-geografia', frente: 'Qual é a condição administrativa de Fernando de Noronha?', verso: 'Distrito estadual de Pernambuco.' },

  /* ---------- reg-pi-geografia ---------- */
  { id: 'reg-pi-geografia-f01', temaId: 'reg-pi-geografia', frente: 'Qual é a capital do Piauí e em que data foi fundada?', verso: 'Teresina, em 16/08/1852, entre os rios Parnaíba e Poti.' },
  { id: 'reg-pi-geografia-f02', temaId: 'reg-pi-geografia', frente: 'Onde fica o Delta do Parnaíba, e qual rio o forma?', verso: 'No litoral norte do Piauí, na foz do rio Parnaíba. A área é protegida pela APA Delta do Parnaíba (ICMBio).' },
  { id: 'reg-pi-geografia-f03', temaId: 'reg-pi-geografia', frente: 'Qual rio é a divisa entre Piauí e Maranhão?', verso: 'O rio Parnaíba.' },
  { id: 'reg-pi-geografia-f04', temaId: 'reg-pi-geografia', frente: 'Qual é o bioma do sertão piauiense?', verso: 'A Caatinga, com Cerrado no sul e oeste e Mata dos Cocais no leste e norte.' },
  { id: 'reg-pi-geografia-f05', temaId: 'reg-pi-geografia', frente: 'Qual parque piauiense tem sítios arqueológicos famosos?', verso: 'O Parque Nacional da Serra da Capivara, em São Raimundo Nonato.' },
  { id: 'reg-pi-geografia-f06', temaId: 'reg-pi-geografia', frente: 'Quais são as principais plantas extrativistas da Mata dos Cocais piauiense?', verso: 'O babaçu e a carnaúba (no vale do Parnaíba).' },

  /* ---------- reg-al-historia ---------- */
  { id: 'reg-al-historia-f01', temaId: 'reg-al-historia', frente: 'Quando Alagoas foi separada de Pernambuco?', verso: 'Em 16/09/1817, por decreto de D. João VI.' },
  { id: 'reg-al-historia-f02', temaId: 'reg-al-historia', frente: 'Em que ano Maceió passou a ser a capital de Alagoas?', verso: 'Em 1839.' },
  { id: 'reg-al-historia-f03', temaId: 'reg-al-historia', frente: 'Qual era a capital de Alagoas antes de Maceió?', verso: 'A cidade de Alagoas, hoje Marechal Deodoro. A capital passou a Maceió por lei provincial de 9/12/1839.' },
  { id: 'reg-al-historia-f04', temaId: 'reg-al-historia', frente: 'Onde ficava o Quilombo dos Palmares em Alagoas?', verso: 'Na Serra da Barriga, no sul do estado, em União dos Palmares.' },
  { id: 'reg-al-historia-f05', temaId: 'reg-al-historia', frente: 'A qual capitania Alagoas pertencia antes de 1817?', verso: 'À Capitania de Pernambuco.' },
  { id: 'reg-al-historia-f06', temaId: 'reg-al-historia', frente: 'Qual é a atividade econômica histórica do território alagoano?', verso: 'A cana-de-açúcar, nos engenhos.' },

  /* ---------- reg-ap-historia ---------- */
  { id: 'reg-ap-historia-f01', temaId: 'reg-ap-historia', frente: 'Qual disputa de fronteira envolveu o Amapá e a França?', verso: 'A Questão do Amapá, sobre o limite entre os rios Oiapoque e Araguari.' },
  { id: 'reg-ap-historia-f02', temaId: 'reg-ap-historia', frente: 'Como foi resolvida a Questão do Amapá?', verso: 'Por arbitragem internacional: o presidente da Confederação Suíça, Walter Hauser, deu laudo favorável ao Brasil em 1900.' },
  { id: 'reg-ap-historia-f03', temaId: 'reg-ap-historia', frente: 'Quem conduziu a defesa do Brasil na Questão do Amapá?', verso: 'O Barão do Rio Branco.' },
  { id: 'reg-ap-historia-f04', temaId: 'reg-ap-historia', frente: 'Quando o Amapá virou território federal, e de onde foi desmembrado?', verso: 'Em 1943, pelo Decreto-Lei nº 5.812, desmembrado do Pará.', fonte: 'Decreto-Lei nº 5.812/1943' },
  { id: 'reg-ap-historia-f05', temaId: 'reg-ap-historia', frente: 'Quando o Amapá virou estado?', verso: 'Em 1988, pelo ADCT, art. 14.', fonte: 'ADCT, art. 14' },
  { id: 'reg-ap-historia-f06', temaId: 'reg-ap-historia', frente: 'Qual rio define a fronteira do Amapá com a Guiana Francesa, pelo laudo de 1900?', verso: 'O Oiapoque.' },

  /* ---------- cg-amazonia-geografia ---------- */
  { id: 'cg-amazonia-geografia-f01', temaId: 'cg-amazonia-geografia', frente: 'Qual lei define a Amazônia Legal?', verso: 'A Lei Complementar nº 124/2007, que a delimita como área de atuação da SUDAM.', fonte: 'LC nº 124/2007, art. 2º' },
  { id: 'cg-amazonia-geografia-f02', temaId: 'cg-amazonia-geografia', frente: 'A Amazônia Legal é o mesmo que o bioma Amazônia?', verso: 'Não. É uma área administrativa, que inclui Cerrado (MT, TO, oeste do MA) e Pantanal (MT).' },
  { id: 'cg-amazonia-geografia-f03', temaId: 'cg-amazonia-geografia', frente: 'Para onde deságua o rio Tocantins?', verso: 'No Atlântico, pela Baía de Marajó. Ele fica fora da bacia do Amazonas.' },
  { id: 'cg-amazonia-geografia-f04', temaId: 'cg-amazonia-geografia', frente: 'Qual decreto-lei criou a Zona Franca de Manaus, e em que ano?', verso: 'O Decreto-Lei nº 288, de 1967.', fonte: 'Decreto-Lei nº 288/1967' },
  { id: 'cg-amazonia-geografia-f05', temaId: 'cg-amazonia-geografia', frente: 'Qual é a grande hidrelétrica do rio Xingu, no Pará?', verso: 'Belo Monte.' },
  { id: 'cg-amazonia-geografia-f06', temaId: 'cg-amazonia-geografia', frente: 'Qual é a província mineral paraense de onde sai o minério escoado pelo Itaqui?', verso: 'A Serra dos Carajás, pela Estrada de Ferro Carajás.' },

  /* ---------- cg-amazonia-historia ---------- */
  { id: 'cg-amazonia-historia-f01', temaId: 'cg-amazonia-historia', frente: 'O que é o sistema de aviamento na borracha?', verso: 'Crédito adiantado pelo comerciante ao seringueiro, pago em borracha, o que gerava dívida permanente.' },
  { id: 'cg-amazonia-historia-f02', temaId: 'cg-amazonia-historia', frente: 'Qual política de Pombal tratou dos indígenas na Amazônia?', verso: 'O Diretório dos Índios (1757), que tirou o poder dos missionários e deu controle direto ao Estado.' },
  { id: 'cg-amazonia-historia-f03', temaId: 'cg-amazonia-historia', frente: 'Quando o rio Amazonas foi aberto à navegação internacional?', verso: 'Pelos decretos de 1866 (nº 3.749) e 1867 (nº 3.920). O regulamento da navegação é de 1867.', fonte: 'Decreto nº 3.749/1866; Decreto nº 3.920/1867' },
  { id: 'cg-amazonia-historia-f04', temaId: 'cg-amazonia-historia', frente: 'Qual é o marco inicial do Território Federal de Rondônia?', verso: 'O Território Federal do Guaporé, criado em 1943 pelo Decreto-Lei nº 5.812, com capital em Porto Velho.' },
  { id: 'cg-amazonia-historia-f05', temaId: 'cg-amazonia-historia', frente: 'Quando Rondônia virou estado?', verso: 'Pela Lei Complementar nº 41, de 22/12/1981, instalado em 1982.' },
  { id: 'cg-amazonia-historia-f06', temaId: 'cg-amazonia-historia', frente: 'Qual ciclo econômico marcou a Amazônia entre o fim do século XIX e o início do XX?', verso: 'O ciclo da borracha, de c. 1879 a 1912, com boom e declínio.' },

  /* ---------- reg-to-historia ---------- */
  { id: 'reg-to-historia-f01', temaId: 'reg-to-historia', frente: 'Em qual artigo do ADCT o Tocantins foi criado?', verso: 'No art. 13, com desmembramento de Goiás.', fonte: 'CF/88, ADCT, art. 13' },
  { id: 'reg-to-historia-f02', temaId: 'reg-to-historia', frente: 'Quando o Tocantins foi criado e quando foi instalado?', verso: 'Criado pela Constituição promulgada em 05/10/1988; instalado em 01/01/1989.' },
  { id: 'reg-to-historia-f03', temaId: 'reg-to-historia', frente: 'Qual foi a capital provisória do Tocantins?', verso: 'Miracema do Tocantins. A capital definitiva é Palmas.' },
  { id: 'reg-to-historia-f04', temaId: 'reg-to-historia', frente: 'Qual rodovia construída entre 1958 e 1960 cortou o norte goiano?', verso: 'A Belém–Brasília.' },
  { id: 'reg-to-historia-f05', temaId: 'reg-to-historia', frente: 'O Tocantins é o último estado criado no Brasil?', verso: 'Sim, foi o último criado pela Constituição de 1988.' },
  { id: 'reg-to-historia-f06', temaId: 'reg-to-historia', frente: 'O que a EC nº 110/2021 fez com os atos do Tocantins?', verso: 'Convalidou atos administrativos praticados entre 1989 e 1994.' },

  /* ---------- reg-to-geografia ---------- */
  { id: 'reg-to-geografia-f01', temaId: 'reg-to-geografia', frente: 'Qual é a maior ilha fluvial do mundo e onde fica?', verso: 'A Ilha do Bananal, entre os canais do rio Araguaia, no Tocantins.' },
  { id: 'reg-to-geografia-f02', temaId: 'reg-to-geografia', frente: 'Qual é o bioma predominante no Tocantins?', verso: 'O Cerrado. O estado não está inserido em região semiárida.' },
  { id: 'reg-to-geografia-f03', temaId: 'reg-to-geografia', frente: 'Quais rios formam a bacia do Tocantins–Araguaia, e para onde ela drena?', verso: 'Os rios Tocantins e Araguaia, que drenam para o Atlântico, pela Baía de Marajó.' },
  { id: 'reg-to-geografia-f04', temaId: 'reg-to-geografia', frente: 'Onde fica o Jalapão e qual é a sua atração?', verso: 'No leste do Tocantins; turismo com dunas e fervedouros.' },
  { id: 'reg-to-geografia-f05', temaId: 'reg-to-geografia', frente: 'Qual é o polo regional do Tocantins?', verso: 'Palmas, a capital.' },
  { id: 'reg-to-geografia-f06', temaId: 'reg-to-geografia', frente: 'Em qual região agrícola de quatro estados o Tocantins se encontra, no sul e leste?', verso: 'No Matopiba, que reúne MA, TO, PI e BA. O Tocantins entra com 139 municípios, segundo a Embrapa (Nota Técnica 1, 2014).' },

  /* ---------- reg-to-institucional ---------- */
  { id: 'reg-to-institucional-f01', temaId: 'reg-to-institucional', frente: 'Qual é a data da Constituição do Tocantins?', verso: '05/10/1989.' },
  { id: 'reg-to-institucional-f02', temaId: 'reg-to-institucional', frente: 'Qual órgão certifica a autodefinição quilombola?', verso: 'A Fundação Cultural Palmares, e não o INCRA.' },
  { id: 'reg-to-institucional-f03', temaId: 'reg-to-institucional', frente: 'Qual órgão faz a delimitação e a titulação das terras quilombolas?', verso: 'O INCRA, conforme o Decreto nº 4.887/2003.', fonte: 'Decreto nº 4.887/2003' },
  { id: 'reg-to-institucional-f04', temaId: 'reg-to-institucional', frente: 'O Legislativo do Tocantins é unicameral?', verso: 'Sim. A Assembleia Legislativa tem uma única casa.' },
  { id: 'reg-to-institucional-f05', temaId: 'reg-to-institucional', frente: 'Qual instituição presta assistência jurídica gratuita e defende comunidades quilombolas no Tocantins?', verso: 'A Defensoria Pública do Tocantins.' },
  { id: 'reg-to-institucional-f06', temaId: 'reg-to-institucional', frente: 'Qual é a capital do Tocantins?', verso: 'Palmas.' },

  /* ---------- reg-municipio (complemento: 2 de 10) ---------- */
  { id: 'reg-municipio-f09', temaId: 'reg-municipio', frente: 'Qual é a diferença entre censo e estimativa populacional do IBGE?', verso: 'O censo é a contagem completa (o último é de 2022). A estimativa é uma projeção anual para os anos seguintes.' },
  { id: 'reg-municipio-f10', temaId: 'reg-municipio', frente: 'O que é um município limítrofe?', verso: 'O que faz divisa direta com o município em questão. O vizinho do vizinho não é limítrofe.' },
];
