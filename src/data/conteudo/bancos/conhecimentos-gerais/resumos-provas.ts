import type { ResumoTema } from '../../../types';

/** Resumos das provas reais (matéria geral): temas novos e bloco "Como cai nas provas". */

const HOJE = '2026-12-11';

const CF = 'BRASIL. Constituição da República Federativa do Brasil de 1988. Planalto: https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
const ABL = 'Academia Brasileira de Letras: https://www.academia.org.br';
const ITAU = 'Itaú Cultural. Enciclopédia Itaú Cultural de Arte e Cultura Brasileira: https://enciclopedia.itaucultural.org.br';
const IPHAN = 'IPHAN. Patrimônio cultural imaterial: https://www.gov.br/iphan';
const DEC3551 = 'BRASIL. Decreto nº 3.551, de 4 de agosto de 2000 (registro de bens culturais de natureza imaterial). Planalto: https://www.planalto.gov.br/ccivil_03/decreto/d3551.htm';
const FIFA = 'FIFA: https://www.fifa.com';
const ATP = 'ATP Tour: https://www.atptour.com';
const COB = 'Comitê Olímpico do Brasil: https://www.cob.org.br';
const CBF = 'Confederação Brasileira de Futebol: https://www.cbf.com.br';
const L4320 = 'BRASIL. Lei nº 4.320, de 17 de março de 1964 (normas de direito financeiro). Planalto: https://www.planalto.gov.br/ccivil_03/leis/l4320.htm';
const LRF = 'BRASIL. Lei Complementar nº 101, de 4 de maio de 2000 (Lei de Responsabilidade Fiscal). Planalto: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm';
const KANDIR = 'BRASIL. Lei Complementar nº 87, de 13 de setembro de 1996 (Lei Kandir). Planalto: https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp87.htm';
const EC132 = 'BRASIL. Emenda Constitucional nº 132, de 20 de dezembro de 2023 (reforma tributária sobre o consumo). Planalto: https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm';
const CPDOC = 'CPDOC/FGV. Acervo e dicionário histórico-biográfico: https://cpdoc.fgv.br';
const DL5452 = 'BRASIL. Decreto-Lei nº 5.452, de 1º de maio de 1943 (Consolidação das Leis do Trabalho). Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm';
const L6683 = 'BRASIL. Lei nº 6.683, de 28 de agosto de 1979 (Lei da Anistia). Planalto: https://www.planalto.gov.br/ccivil_03/leis/l6683.htm';
const ONU = 'ONU. Conselho de Segurança: https://www.un.org/securitycouncil';
const MERCOSUL = 'Mercosul: https://www.mercosur.int';
const UE = 'União Europeia: https://european-union.europa.eu';
const ITAMARATY = 'Ministério das Relações Exteriores: https://www.gov.br/mre';
const IBGE = 'IBGE: https://www.ibge.gov.br';
const ANTAQ = 'ANTAQ: https://www.gov.br/antaq';
const DL288 = 'BRASIL. Decreto-Lei nº 288, de 28 de fevereiro de 1967 (Zona Franca de Manaus). Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/del0288.htm';
const IUPAC = 'IUPAC: https://iupac.org';
const SBQ = 'Sociedade Brasileira de Química: https://www.sbq.org.br';
const SBF = 'Sociedade Brasileira de Física: https://www.sbfisica.org.br';
const D1171 = 'BRASIL. Decreto nº 1.171, de 22 de junho de 1994 (Código de Ética do Servidor Público Civil do Poder Executivo Federal). Planalto: https://www.planalto.gov.br/ccivil_03/decreto/d1171.htm';
const SEP = 'Stanford Encyclopedia of Philosophy: https://plato.stanford.edu';

export const RESUMOS_PROVA: ResumoTema[] = [
  /* ---------- cg-literatura ---------- */
  {
    temaId: 'cg-literatura',
    titulo: 'Literatura brasileira: escolas, autores e obras',
    resumo:
      'A banca cobra a ligação entre escola literária, autor e obra-símbolo, com trechos conhecidos e fatos ligados à Academia Brasileira de Letras. Quem memoriza a sequência das escolas e as obras de cada época resolve a maior parte das questões.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A literatura cobrada em concurso é organizada por **escolas literárias**: cada uma tem uma época, um estilo e obras-símbolo. A banca quase sempre pede a ligação entre três informações: a **escola**, o **autor** e a **obra**. Quem sabe que “Iracema” é um romance indianista do Romantismo responde à questão sem reler o enunciado.\n\nO percurso básico vai do **Barroco** (século XVII, com Gregório de Matos e Padre Antônio Vieira) ao **Arcadismo** (século XVIII, com Cláudio Manuel da Costa e Tomás Antônio Gonzaga), ao **Romantismo** (a partir de 1836, com Gonçalves de Magalhães, Gonçalves Dias, José de Alencar e Castro Alves), ao **Realismo** e ao **Naturalismo** (Machado de Assis e Aluísio Azevedo), ao **Parnasianismo** e ao **Simbolismo** (Olavo Bilac e Cruz e Sousa), e ao **Modernismo**, que começa com a Semana de Arte Moderna de 1922.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Escola e período', 'Obra-símbolo', 'Autor', 'Pegadinha'],
          linhas: [
            ['Romantismo (a partir de 1836)', 'Iracema (1865)', 'José de Alencar', 'Indianismo romântico, e não Realismo'],
            ['Realismo (a partir de 1881)', 'Memórias póstumas de Brás Cubas (1881)', 'Machado de Assis', 'Narrador defunto e ironia; o autor começou no Romantismo'],
            ['Naturalismo (anos 1880 e 1890)', 'O cortiço (1890)', 'Aluísio Azevedo', 'O meio determina o comportamento das personagens'],
            ['Pré-modernismo', 'Os sertões (1902)', 'Euclides da Cunha', 'Relato da guerra de Canudos, entre ensaio e reportagem'],
            ['Modernismo (de 1922 em diante)', 'Macunaíma (1928)', 'Mário de Andrade', 'Herói “sem nenhum caráter”, com linguagem popular e brasileira'],
            ['Romance de 1930', 'Vidas secas (1938)', 'Graciliano Ramos', 'Família de retirantes e prosa seca, sem adjetivação'],
            ['Prosa da terceira fase modernista', 'Grande sertão: veredas (1956)', 'João Guimarães Rosa', 'Riobaldo narra; linguagem inventiva, com neologismos'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          '**Semana de Arte Moderna.** Aconteceu em fevereiro de 1922, no Teatro Municipal de São Paulo, e reuniu escritores e artistas que rompiam com o academicismo. A partir dela, o Modernismo adotou linguagem coloquial, liberdade de forma e interesse pelo Brasil real. Oswald de Andrade publicou o **Manifesto Antropófago** em 1928, e a ideia de devorar influências estrangeiras virou uma das marcas do movimento.\n\nA **Academia Brasileira de Letras** foi fundada em 1897 com quarenta cadeiras, ocupadas pelos chamados imortais. Machado de Assis foi seu primeiro presidente. Cada cadeira tem patrono e fundador, e a banca costuma pedir a relação entre o autor e a cadeira que ocupou.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Escola pela época e pelo enredo',
        enunciado:
          'Um romance publicado em 1881 é narrado por um homem morto, que comenta a própria vida com ironia e distância. A que escola pertence a obra e quem é o autor?',
        resolucao:
          'Realismo, com Machado de Assis, em **Memórias póstumas de Brás Cubas**. O narrador defunto e a ironia são a pista. Quem escolhe o Romantismo se apega ao tom sentimental, que a obra não tem.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas que a banca repete: (a) **Iracema** é romance indianista do Romantismo, não do Realismo; (b) **Vidas secas** é de 1938 e pertence ao romance de 1930, uma fase posterior do Modernismo; (c) **Machado de Assis** começou no Romantismo e se consagrou no Realismo, então pode aparecer nas duas escolas, e a banca explora isso; (d) **Euclides da Cunha** é pré-modernista, mesmo sendo lido no século XX.',
      },
    ],
    fontes: [ABL, ITAU],
    atualizadoEm: HOJE,
  },

  /* ---------- cg-cultura-artes ---------- */
  {
    temaId: 'cg-cultura-artes',
    titulo: 'Cultura e artes: música, literatura e patrimônio',
    resumo:
      'A banca cobra o nome do movimento, do artista e da obra, além do registro de manifestações populares pelo IPHAN. Em música, as diferenças entre bossa nova, Jovem Guarda e Tropicália são o ponto de maior erro.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A cultura cobrada em concurso segue três eixos: o **movimento musical**, a **obra literária** e o **patrimônio**. Em música, a dupla mais testada é a **Jovem Guarda** e a **Tropicália**, ambas dos anos 1960 e com propostas bem diferentes. Em literatura, os romances contemporâneos premiados e de temática regional aparecem com frequência. Em patrimônio, a banca pergunta sobre o **IPHAN** e os livros de registro.\n\nO Brasil reúne **matrizes indígena, africana e europeia**, com contribuições asiáticas e de imigrantes. Esse encontro produz **sincretismo religioso** e festas populares, como o Congado e o maracatu, que misturam devoção católica com tradições africanas e indígenas.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Movimento ou obra', 'Período', 'Nomes-chave', 'Pegadinha'],
          linhas: [
            ['Bossa nova', 'Final dos anos 1950', 'João Gilberto, Tom Jobim e Vinicius de Moraes', 'Marco: “Chega de saudade” (1958), com João Gilberto'],
            ['Jovem Guarda', 'Anos 1960', 'Roberto Carlos, Erasmo Carlos e Wanderléa', 'Perfil pop e juvenil, sem a proposta de vanguarda da Tropicália'],
            ['Tropicália', '1967 e 1968', 'Caetano Veloso, Gilberto Gil, Gal Costa e Os Mutantes', 'Mistura guitarra elétrica, samba, bossa e vanguarda, com crítica ao regime militar'],
            ['Literatura contemporânea', '2019', 'Itamar Vieira Junior', '**Torto arado**: duas irmãs em uma fazenda do sertão baiano, em condições de trabalho análogas à escravidão'],
            ['Patrimônio imaterial', 'Registro em 2006', 'Feira de Caruaru e Mestre Vitalino', 'Caruaru foi registrada como lugar, e não como expressão de um artista'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          '**Patrimônio imaterial.** O IPHAN registra bens culturais de natureza imaterial em **quatro livros**: **saberes**, **celebrações**, **formas de expressão** e **lugares**. O registro protege a tradição viva e não se confunde com o **tombamento**, que atinge bens materiais, como edifícios e conjuntos urbanos. Festas entram no livro de celebrações; músicas e danças, no de formas de expressão; feiras e sítios, no de lugares.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Movimento pelo perfil',
        enunciado:
          'Um movimento da segunda metade dos anos 1960 mistura guitarra elétrica, bossa nova e vanguarda, e tem entre seus nomes Caetano Veloso e Gilberto Gil. Qual é?',
        resolucao:
          'Tropicália. A pista é a mistura de gêneros e a crítica cultural e política ao regime militar. A Jovem Guarda, da mesma década, tem perfil pop e juvenil, e a banca usa essa proximidade para trocar um movimento pelo outro.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **bossa nova** é do fim dos anos 1950, e não dos anos 1960; (b) **Jovem Guarda** e **Tropicália** são da mesma década e têm propostas diferentes; (c) **patrimônio imaterial** não é tombamento; (d) o registro de um lugar, como uma feira, não é o mesmo que o de uma expressão artística.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** o tema é bem cobrado, com 13 questões analisadas. A banca descreve a manifestação (festa, música, feira ou ritmo) e pede o nome da tradição ou do movimento. Aparecem muito o sincretismo religioso afro-brasileiro, a Jovem Guarda e a bossa nova, o IPHAN e a Feira de Caruaru, além de romances contemporâneos premiados, cobrados pelo título e pelo tema. Em questões sobre diversidade, a alternativa certa aponta enriquecimento cultural, e a errada aponta uniformização ou exclusão.',
      },
    ],
    fontes: [ITAU, IPHAN, DEC3551],
    atualizadoEm: HOJE,
  },

  /* ---------- cg-esportes ---------- */
  {
    temaId: 'cg-esportes',
    titulo: 'Esportes: competições, atletas e entidades',
    resumo:
      'A banca cobra o nome do atleta, a competição, a sede e a entidade que organiza cada evento. O erro mais comum é trocar a organizadora de um torneio, ou a sede pelo campeão.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Esporte cai em concurso como **campeonato, atleta, sede de evento e entidade organizadora**. A banca pede o nome de quem venceu, o ano e a organização responsável. Por isso, vale ligar cada competição à entidade que a dirige: **FIFA** (futebol mundial), **ATP** (tênis masculino), **COI** (Jogos Olímpicos) e **FIA** (Fórmula 1). Quem confunde a entidade erra a pergunta, mesmo sabendo o resultado.\n\nNo Brasil, as referências são o **Comitê Olímpico do Brasil** (COB) e a **Confederação Brasileira de Futebol** (CBF). Ginastas, tenistas e pilotos aparecem como nomes de destaque, e o esporte paralímpico entra junto nas questões sobre o desempenho brasileiro em grandes eventos.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Competição', 'Entidade', 'Fato-chave', 'Pegadinha'],
          linhas: [
            ['Copa do Mundo de futebol', 'FIFA', 'O Brasil tem cinco títulos: 1958, 1962, 1970, 1994 e 2002', 'Quem sedia não é quem vence: em 2022 o Catar sediou e a Argentina foi campeã'],
            ['Copa das Confederações', 'FIFA', 'Reúne os campeões continentais, o campeão mundial e o país-sede', 'É torneio preparatório, e não a Copa do Mundo'],
            ['Tênis masculino', 'ATP', 'Gustavo Kuerten (Guga), tricampeão de Roland Garros (1997, 2000 e 2001)', 'Foi o primeiro brasileiro a chegar ao número 1 do ranking da ATP, em dezembro de 2000'],
            ['Fórmula 1', 'FIA', 'Ayrton Senna foi tricampeão mundial (1988, 1990 e 1991)', 'Emerson Fittipaldi foi bicampeão (1972 e 1974); não confundir os dois'],
            ['Jogos Olímpicos', 'COI', 'O Rio de Janeiro sediou a edição de 2016', 'As Paralimpíadas são um evento separado, com organização própria'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          '**Desempenho olímpico recente.** A ginasta Rebeca Andrade conquistou medalhas nos Jogos de Tóquio (2020) e de Paris (2024) e virou uma das referências do esporte brasileiro. Em questões de desempenho, a banca costuma cobrar a modalidade e o ano, e não o total de medalhas, que muda a cada edição.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Sede × campeão',
        enunciado:
          'Julgue: “A Copa do Mundo de 2022 foi organizada pelo Catar, e o país campeão foi o Brasil.”',
        resolucao:
          'Errado. O Catar sediou a Copa, e isso é verdadeiro, mas a campeã foi a Argentina, que venceu a França na final. A banca junta um fato certo com um errado para testar se o candidato separa sede e título.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **sede** × **campeão**: quem organiza o torneio nem sempre vence; (b) **Copa das Confederações** não é a Copa do Mundo; (c) **Senna** tem três títulos mundiais e **Fittipaldi** tem dois; (d) **primeiro** e **único** são as palavras que a banca mais troca de lugar em frases sobre atletas.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas, o tema aparece pouco (5 questões). Quando aparece, a banca cobra o nome do atleta a partir de uma lacuna, a modalidade e a entidade que dirige a competição. Em futebol, também pergunta o cargo ocupado por dirigente da FIFA, e a sede e o ano de cada Copa do Mundo são o próximo alvo. Atenção às alternativas que trocam o nome da competição por outra da mesma entidade.',
      },
    ],
    fontes: [FIFA, ATP, COB, CBF],
    atualizadoEm: HOJE,
  },

  /* ---------- cg-financas-publicas ---------- */
  {
    temaId: 'cg-financas-publicas',
    titulo: 'Orçamento e finanças públicas (PPA, LDO, LOA e créditos)',
    resumo:
      'A banca cobra a cadeia PPA–LDO–LOA, os princípios orçamentários (com as exceções da exclusividade), os tipos de crédito adicional e a reforma do consumo. O erro típico é trocar prazo, competência ou exceção.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **ciclo orçamentário** é uma cadeia de três instrumentos, criada pelo art. 165 da Constituição: o **PPA**, plano de médio prazo; a **LDO**, que fixa metas e prioridades e orienta a elaboração do orçamento; e a **LOA**, o orçamento anual, com as receitas e as despesas do exercício. Os três são de iniciativa do Poder Executivo e aprovados pelo Congresso Nacional, e a banca cobra a integração entre eles.\n\nA **LOA** reúne três orçamentos: o **fiscal**, o da **seguridade social** e o de **investimento** das empresas estatais em que a União detém a maioria do capital com direito a voto. Cada um tem sua finalidade, e a banca costuma trocar qual orçamento cobre qual entidade.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Peça ou crédito', 'Prazo e alcance', 'Função', 'Pegadinha'],
          linhas: [
            ['PPA', 'Quatro anos: do segundo ano de um mandato ao primeiro ano do seguinte', 'Diretrizes, objetivos e metas de médio prazo', 'Não é anual: quem é anual é a LOA'],
            ['LDO', 'Um ano, para o exercício seguinte', 'Metas e prioridades; orienta a LOA', 'Não é a lei que fixa a despesa do ano'],
            ['LOA', 'Um ano (exercício financeiro)', 'Receitas e despesas, por órgão, programa e ação', 'Não pode conter matéria estranha ao orçamento (exclusividade)'],
            ['Crédito suplementar', 'Durante o exercício', 'Reforça uma dotação já existente', 'Não cria despesa nova; quem cria é o especial'],
            ['Crédito especial', 'Durante o exercício', 'Cria dotação para despesa não prevista na LOA', 'Não se confunde com o suplementar, que apenas reforça'],
            ['Crédito extraordinário', 'Durante o exercício', 'Atende a guerra, comoção interna ou calamidade pública', 'Só para situações imprevisíveis e urgentes'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Exclusividade** (CF, art. 165, § 8º): a LOA não pode conter matéria estranha à previsão de receita e à fixação de despesa. As exceções são a autorização para créditos suplementares e para a contratação de operações de crédito, inclusive por antecipação de receita.',
          '**Anualidade**: o orçamento vale por um exercício financeiro, que coincide com o ano civil.',
          '**Vedações** (CF, art. 167): iniciar programa sem dotação, realizar despesa que exceda o crédito e vincular receita de impostos, salvo as exceções constitucionais.',
          '**Duodécimo** (CF, art. 168): o Legislativo, o Judiciário, o Ministério Público e a Defensoria Pública recebem a parte que lhes cabe em parcelas mensais, até o dia 20 de cada mês.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Duodécimo',
        enunciado:
          'Um órgão do Poder Legislativo recebe, em parcelas mensais iguais e até o dia 20 de cada mês, o valor que o orçamento anual lhe destina. Como se chama esse repasse e qual é a sua base?',
        resolucao:
          'Duodécimo, previsto no art. 168 da CF. Cada parcela é um doze avos da dotação anual. O repasse dá previsibilidade ao órgão e não se confunde com o crédito suplementar, que altera o valor fixado na LOA.',
      },
      {
        tipo: 'formula',
        formula: 'Parcela mensal = dotação anual ÷ 12',
        legenda: 'Duodécimo, entregue até o dia 20 de cada mês (CF, art. 168)',
      },
      {
        tipo: 'texto',
        texto:
          '**Reforma do consumo.** A Emenda Constitucional 132/2023 criou o **IBS** (estadual e municipal) e a **CBS** (federal), que substituem de forma gradual o ICMS, o ISS, o PIS, a Cofins e, em parte, o IPI. A transição tem fases; confira o texto vigente antes de responder sobre prazos. Já a **Lei Kandir** (Lei Complementar 87/1996) isenta do ICMS as exportações, inclusive as de produtos primários e semielaborados, e a banca cobra essa isenção como exceção ao tributo estadual.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) PPA tem **quatro anos**; LOA é **anual**; (b) a LDO **orienta** a LOA, mas não fixa a despesa do ano; (c) crédito **suplementar** reforça, **especial** cria e **extraordinário** é só para situações urgentes; (d) a exclusividade tem **exceções**, e a banca cobra justamente a lista delas; (e) orçamento de investimento é das **estatais** em que a União tem a maioria do capital com voto.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas, o tema aparece pouco (6 questões), mas o padrão é claro. A banca cita um artigo da CF ou da Lei 4.320 e troca um elemento: o prazo, a competência, a exceção ou o nome da peça. Caem a exclusividade da LOA com suas exceções, a integração entre PPA, LDO e LOA e o duodécimo. Em tributos, a banca usa a reforma do consumo (IBS e CBS) e a isenção da Lei Kandir para testar a competência de cada ente.',
      },
    ],
    fontes: [CF, L4320, LRF, EC132, KANDIR],
    atualizadoEm: HOJE,
  },

  /* ---------- cg-historia-brasil ---------- */
  {
    temaId: 'cg-historia-brasil',
    titulo: 'História do Brasil: do Império à redemocratização',
    resumo:
      'A banca cobra a sequência de regimes e de constituições, com nomes de presidentes, acordos e leis. O erro típico é manter o nome do fato e trocar o período, a motivação ou a consequência.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A história cobrada em concurso é a **sequência de regimes e de constituições**. A banca pergunta quem governou, em que contexto e o que a lei ou o decreto fixou. Antes da República, o **Império** (1822 a 1889) teve a **Independência**, proclamada em 7 de setembro de 1822 por D. Pedro I, e a **Lei Áurea**, de 13 de maio de 1888, que aboliu a escravidão.\n\nDepois vêm quatro fases que concentram as questões: a **República Velha** (1889 a 1930), com o poder das oligarquias estaduais; a **Era Vargas** (1930 a 1945), com industrialização e legislação trabalhista; a **democracia de 1946 a 1964**, com o Plano de Metas de Juscelino Kubitschek; e o **regime militar** (1964 a 1985), seguido da **redemocratização** e da Constituição de 1988.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Fase', 'Marco', 'Personagem ou ponto-chave', 'Pegadinha'],
          linhas: [
            ['República Velha', 'Política dos Governadores (1898 a 1902)', 'Campos Sales; apoio federal às oligarquias em troca de apoio no Congresso', 'Não é acordo com trabalhadores; a alternância entre SP e MG é o “café com leite”'],
            ['Era Vargas', 'Revolução de 1930; Estado Novo (1937); CLT (1943)', 'Getúlio Vargas; industrialização e leis trabalhistas', 'Vargas deixou o poder em 1945 e voltou pelo voto em 1950'],
            ['Democracia de 1946', 'Plano de Metas, com o lema “50 anos em 5”', 'Juscelino Kubitschek; Brasília inaugurada em 1960', 'Não é o Plano Real, de 1994'],
            ['Regime militar', 'Golpe de 1964; AI-5 (13/12/1968); Lei da Anistia (1979)', 'Presidentes militares; censura e cassações', 'O AI-5 é de 1968, e não de 1964'],
            ['Redemocratização', 'Constituição promulgada em 5/10/1988', 'Ulysses Guimarães, a “Constituição Cidadã”', 'Foi promulgada pela Assembleia Constituinte, e não outorgada pelos militares'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          '**República Velha e Era Vargas.** A **Política dos Governadores**, de Campos Sales, garantia que o governo federal apoiasse os grupos que controlavam os estados, em troca de maioria governista no Congresso. Com Vargas, o Estado passou a regular a economia e as relações de trabalho. O **Estado Novo**, de 1937, instalou um regime autoritário com nova Constituição, e a CLT, instituída pelo Decreto-Lei de 1º de maio de 1943, consolidou as leis do trabalho.\n\nNa discussão sobre a formação da nação, a **mestiçagem** passou de problema a marca da identidade brasileira. Gilberto Freyre, em Casa-grande & senzala (1933), foi um dos principais responsáveis por essa virada.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Acordo federal',
        enunciado:
          'Na República Velha, o presidente apoiava os governos estaduais que controlavam seus territórios e recebia em troca maioria no Congresso. Como se chama esse arranjo?',
        resolucao:
          'Política dos Governadores, de Campos Sales (1898 a 1902). Ela não se confunde com a política do “café com leite”, que descreve a alternância na presidência entre paulistas e mineiros, nem com o coronelismo, que é a relação local entre o chefe político e o eleitor.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a Constituição de 1988 é a Constituição Cidadã; a de 1937 veio com o Estado Novo, e a de 1946 com a redemocratização; (b) o **AI-5** é de 13 de dezembro de 1968, enquanto o golpe é de 1964; (c) **Vargas** voltou ao poder pelo voto, em 1950, e não em 1945; (d) **Plano de Metas** (JK) e **Plano Real** (1994) têm nomes parecidos e décadas diferentes; (e) a **Lei Áurea** aboliu a escravidão, mas não criou políticas de inclusão social.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** o tema é recorrente, sobretudo em itens Certo/Errado sobre a República e a Era Vargas. O padrão é manter o nome do acordo, do governo ou do presidente e trocar o contexto: o período, a motivação ou a consequência. A banca atribui a um governo uma medida de outro e coloca o fim de um regime na data errada. Também cobra o ano de cada constituição e o nome do líder da Constituinte de 1988. Vale decorar a sequência de fases, porque ela ancora os demais itens.',
      },
    ],
    fontes: [CF, CPDOC, DL5452, L6683],
    atualizadoEm: HOJE,
  },

  /* ---------- cg-geografia-mundial ---------- */
  {
    temaId: 'cg-geografia-mundial',
    titulo: 'Geografia mundial: hemisférios, blocos e organizações',
    resumo:
      'A banca cobra a localização do Brasil e de outros países, a regra de cada bloco econômico e o poder de cada organização internacional. O erro típico é trocar uma união aduaneira por um mercado comum, ou um membro permanente por um rotativo.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Em conhecimentos gerais, a geografia mundial cai como **localização** (hemisférios, latitude e fusos), **blocos econômicos** e **organizações internacionais**. A banca pede o que cada bloco exige, onde fica cada país e quem tem poder de veto. Quem sabe a posição do território e a regra de cada organização responde à maioria dos itens.\n\nA **linha do Equador** (latitude 0°) separa os hemisférios Norte e Sul, e o **meridiano de Greenwich** separa Leste e Oeste. O Brasil fica quase todo no **hemisfério Sul** e no **hemisfério Ocidental**. Parte do norte do país, como Roraima e o Amapá, fica no hemisfério Norte, e por isso a banca usa a palavra “inteiramente” para testar a exceção.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Bloco ou organização', 'Criação e base', 'Membros-chave', 'Pegadinha'],
          linhas: [
            ['Mercosul', 'Tratado de Assunção, de 1991', 'Brasil, Argentina, Paraguai e Uruguai', 'É união aduaneira: tarifa externa comum, e não moeda comum'],
            ['União Europeia', 'Tratado de Maastricht, em vigor em 1993', '27 Estados-membros', 'Tem moeda única (o euro) só para parte dos membros'],
            ['T-MEC (ex-Nafta)', 'Em vigor a partir de 2020', 'Estados Unidos, Canadá e México', 'Substituiu o Nafta, e o Brasil não é membro'],
            ['BRICS', 'Grupo de cooperação entre países emergentes', 'Brasil, Rússia, Índia e China (origem); a África do Sul entrou depois', 'Não é bloco comercial; o grupo foi ampliado, então confira a lista atual'],
            ['ONU', 'Carta de 1945; sede em Nova York', 'Conselho de Segurança: cinco permanentes com veto', 'Não é agência de um só país; os dez rotativos não têm veto'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Hemisfério',
        enunciado: 'Afirmativa: “O Brasil está inteiramente no hemisfério Norte.” Certo ou errado?',
        resolucao:
          'Errado. Quase todo o território fica no hemisfério Sul. Roraima e parte do Amapá ficam no hemisfério Norte, o que torna a afirmativa falsa.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Bloco e tipo',
        enunciado:
          'Um bloco regional tem tarifa externa comum e livre circulação de mercadorias entre seus membros, mas não tem moeda única. Qual é?',
        resolucao:
          'Mercosul, que é uma união aduaneira. Uma zona de livre-comércio não tem tarifa externa comum; um mercado comum também prevê livre circulação de pessoas e de capitais. A banca troca esses conceitos para testar a diferença.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **Mercosul** é união aduaneira; a **União Europeia** tem moeda e cidadania comuns para seus membros; (b) o **Reino Unido** saiu da UE em 2020, no que se chama Brexit; (c) o **T-MEC** substituiu o Nafta, e a banca troca o nome antigo pelo novo; (d) no **Conselho de Segurança**, só os cinco permanentes têm veto.',
      },
    ],
    fontes: [MERCOSUL, UE, ONU, ITAMARATY, IBGE],
    atualizadoEm: HOJE,
  },

  /* ---------- cg-geografia-brasil ---------- */
  {
    temaId: 'cg-geografia-brasil',
    titulo: 'Geografia do Brasil: industrialização e urbanização',
    resumo:
      'A banca cobra a concentração industrial no Sudeste, a urbanização, o relevo, os extremos do território e os modais de transporte. O erro típico é trocar área por população, ou o motivo da concentração industrial pelo de outra região.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O espaço brasileiro cai como **território** (regiões, limites e relevo), **economia** (industrialização e transporte) e **urbanização**. O IBGE divide o país em **cinco regiões**: Norte, Nordeste, Centro-Oeste, Sudeste e Sul. O Brasil tem 26 estados e o Distrito Federal, e a banca costuma pedir o nome do estado, da capital ou da região em que um fato acontece.\n\nA **industrialização** brasileira se concentrou no **Sudeste**, sobretudo em São Paulo, a partir do dinheiro do café e da imigração. Essa concentração criou uma rede urbana densa no Centro-Sul e desigualdades regionais, que o Estado tentou reduzir com políticas como a **Zona Franca de Manaus**, criada em 1967 com incentivos fiscais para integrar a Amazônia.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Tema', 'Fato', 'Fonte', 'Pegadinha'],
          linhas: [
            ['Relevo', 'O Pico da Neblina, no Amazonas, é o ponto mais alto do país, com cerca de 3 mil metros', 'IBGE', 'Não é o Pico da Bandeira, que fica entre Espírito Santo e Minas Gerais'],
            ['Área', 'O Amazonas é o maior estado em área, e o Pará é o segundo', 'IBGE', 'Maior área não é maior população: a população maior é a de São Paulo'],
            ['Fronteiras', 'O Brasil faz fronteira com nove países sul-americanos e com a Guiana Francesa', 'IBGE e Itamaraty', 'Não faz fronteira com o Chile nem com o Equador'],
            ['Transporte de cargas', 'Cabotagem e hidrovias são indicadas para grandes volumes em longas distâncias', 'ANTAQ', 'O rodoviário não é o modal mais barato para grandes volumes em longas distâncias'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Fronteira',
        enunciado:
          'Item: “O Brasil faz fronteira com todos os países da América do Sul, exceto Chile e Equador.” Certo ou errado?',
        resolucao:
          'Certo. O Brasil faz fronteira com nove países sul-americanos e não tem fronteira com o Chile nem com o Equador. A banca muda o número de países ou troca um dos dois ausentes para testar a leitura do mapa.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Industrialização',
        enunciado:
          'Assinale a região em que se concentrou a industrialização brasileira até 1930, impulsionada pelo café e pela imigração.',
        resolucao:
          'Sudeste, sobretudo São Paulo. O ciclo do café financiou a indústria, e a imigração forneceu mão de obra. O Nordeste, com a economia açucareira, e o Norte, com o ciclo da borracha, não tiveram a mesma concentração.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **Pico da Neblina** × **Pico da Bandeira**: o primeiro é o mais alto; (b) **maior área** não é **maior população**: a área é do Amazonas, e a população maior é a de São Paulo; (c) a **Zona Franca de Manaus** é uma exceção de política regional, e a indústria segue concentrada no Sudeste.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a banca cobra a concentração industrial no Sudeste até 1930 e, depois, a urbanização acelerada a partir de meados do século XX, que criou centros urbanos de todos os portes. Em itens Certo/Errado, troca-se o motivo (café e imigração, ou outro fator) e o tipo de efeito, concentração ou dispersão. Em relevo, extremos e fronteiras, pede-se o nome do ponto mais alto, do maior estado e dos países vizinhos. Em transportes, pede-se o modal mais indicado para cada tipo de carga.',
      },
    ],
    fontes: [IBGE, ANTAQ, DL288],
    atualizadoEm: HOJE,
  },

  /* ---------- quim-geral ---------- */
  {
    temaId: 'quim-geral',
    titulo: 'Química: átomos, ligações e reações',
    resumo:
      'A banca cobra o número atômico e a massa, a classificação das ligações e dos produtos de reação, e o balanceamento de equações. A maior parte das questões se resolve com um conceito e uma conta simples.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Química em conhecimentos gerais é **estrutura do átomo, ligações e reações**. A banca usa itens Certo/Errado com uma fórmula ou uma equação, e pede número atômico, massa, tipo de ligação e soma dos coeficientes. O caminho é entender os conceitos, porque a maior parte das questões se resolve com uma conta simples ou uma classificação.\n\nO **número atômico (Z)** é o número de **prótons** e identifica o elemento; o carbono tem Z = 6. O **número de massa (A)** é a soma de prótons e **nêutrons**. Em um átomo neutro, o número de elétrons é igual ao de prótons. Os **isótopos** têm o mesmo Z e A diferente: o carbono-12 tem 6 prótons, 6 nêutrons e, no estado neutro, 6 elétrons.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Conceito', 'Regra', 'Exemplo', 'Pegadinha'],
          linhas: [
            ['Ligação iônica', 'Transferência de elétrons de um metal para um ametal', 'NaCl (cloreto de sódio)', 'Não há compartilhamento de elétrons'],
            ['Ligação covalente', 'Compartilhamento de elétrons entre ametais', 'H2O e CO2', 'Não há transferência de elétrons'],
            ['Neutralização', 'Ácido mais base resulta em sal mais água', 'HNO3 + KOH → KNO3 + H2O', 'O produto é um sal inorgânico; a reação é ácido-base'],
            ['Balanceamento', 'Mesmo número de átomos de cada elemento nos dois lados', 'H2 + O2 → H2O fica 2 H2 + O2 → 2 H2O', 'Mudam-se os coeficientes, nunca os índices'],
          ],
        },
      },
      {
        tipo: 'formula',
        formula: 'A = Z + n   (n = número de nêutrons)',
        legenda: 'Z = número de prótons; em um átomo neutro, o número de elétrons é igual a Z',
      },
      {
        tipo: 'texto',
        texto: '**Como balancear uma equação, em cinco passos:**',
      },
      {
        tipo: 'lista',
        ordenada: true,
        itens: [
          'Conte os átomos de cada elemento nos dois lados da equação.',
          'Comece pelo elemento que aparece em apenas uma substância de cada lado.',
          'Ajuste os coeficientes por tentativa, sem mexer nos índices das fórmulas.',
          'Confira o total de cada elemento e use os menores coeficientes inteiros possíveis.',
          'Se a banca pedir a soma, some os coeficientes depois de a equação estar balanceada.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Sal',
        enunciado:
          'Item: “O KNO3 é um sal inorgânico, formado pela neutralização entre o hidróxido de potássio e o ácido nítrico.” Certo ou errado?',
        resolucao:
          'Certo. O hidróxido de potássio (KOH) é a base e o ácido nítrico (HNO3) é o ácido; o produto é o sal KNO3, com água. A banca usa a palavra neutralização para separar a reação ácido-base de outras reações.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Soma dos coeficientes',
        enunciado:
          'Uma equação precisa dos menores coeficientes inteiros para ficar balanceada. Se a banca pede a soma desses coeficientes, o que o candidato deve fazer?',
        resolucao:
          'Balancear a equação antes de somar. Em H2 + O2 → H2O, os coeficientes corretos são 2, 1 e 2, e a soma é 5. Somar antes de balancear dá um resultado errado.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) o **isótopo** muda A, mas não Z; quem muda Z muda de elemento; (b) **iônico** e **molecular** dependem do tipo de ligação, e não apenas do número de átomos; (c) o **carbono** tem 4 elétrons na camada de valência, por isso faz quatro ligações covalentes; (d) em balanceamento, a resposta correta usa os menores coeficientes inteiros, e múltiplos deles estão errados.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas, o tema aparece pouco (4 questões), sempre em itens Certo/Errado com uma equação ou uma fórmula. O padrão tem três formas: (1) o número atômico de um elemento dado no enunciado, para deduzir prótons, nêutrons ou elétrons de um isótopo; (2) a soma dos coeficientes de uma equação; (3) a classificação do produto (sal, substância iônica ou molecular). A banca troca o tipo de ligação ou o número de elétrons para testar a conta, e não o conceito.',
      },
    ],
    fontes: [IUPAC, SBQ],
    atualizadoEm: HOJE,
  },

  /* ---------- fis-mecanica ---------- */
  {
    temaId: 'fis-mecanica',
    titulo: 'Física: mecânica (plano inclinado, atrito e energia)',
    resumo:
      'A banca cobra a decomposição das forças em plano inclinado, a aceleração a partir de um gráfico de velocidade e o comportamento da energia com atrito. O erro típico é imaginar que o atrito conserva a energia mecânica.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A mecânica cobrada em concurso aparece em **plano inclinado**, **movimento uniformemente variado** e **energia**. A banca dá uma figura ou um gráfico de velocidade e pede aceleração, força ou energia. A regra é sempre a mesma: decomponha as forças, aplique a **segunda lei de Newton** (F = m·a) e confira a unidade no fim da conta.\n\nNum plano inclinado de ângulo θ, o peso P = m·g se decompõe em duas componentes. A **componente paralela** ao plano, P·sen θ, puxa o corpo para baixo. A **componente perpendicular**, P·cos θ, é equilibrada pela **força normal** N. Com atrito, a força de atrito vale **f = μ·N** e se opõe ao movimento. O coeficiente μ depende das superfícies em contato, e não da área de contato.',
      },
      {
        tipo: 'formula',
        formula: 'a = g · (sen θ − μ · cos θ)',
        legenda: 'Corpo que desliza para baixo em plano inclinado com atrito cinético μ; a massa se cancela',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Grandeza', 'Expressão', 'Quando usar', 'Pegadinha'],
          linhas: [
            ['Peso', 'P = m · g', 'Sempre que houver força gravitacional', 'Massa e peso não são a mesma grandeza'],
            ['Normal no plano inclinado', 'N = m · g · cos θ', 'Para calcular o atrito', 'No plano horizontal sem outras forças, N = P'],
            ['Atrito cinético', 'f = μ · N', 'Quando o corpo desliza', 'Não depende da área de contato, no modelo básico'],
            ['Energia cinética', 'Ec = m · v² / 2', 'Energia do movimento', 'Cresce com o quadrado da velocidade'],
            ['Energia potencial gravitacional', 'Ep = m · g · h', 'Energia armazenada pela altura', 'h é medido a partir do nível de referência escolhido'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Gráfico de velocidade',
        enunciado:
          'Um bloco parte do repouso e desliza sobre um plano inclinado com atrito. O gráfico de velocidade × tempo é uma reta crescente. O que se conclui sobre a aceleração?',
        resolucao:
          'Que ela é constante e positiva. No gráfico v × t, a inclinação da reta é a aceleração: reta significa aceleração constante, e reta crescente significa aceleração positiva. Se a banca trocar “reta” por “curva”, a aceleração deixa de ser constante.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Segunda lei',
        enunciado:
          'Um bloco de 2 kg, em repouso sobre um plano horizontal sem atrito, recebe uma força horizontal constante de 10 N. Qual é a aceleração?',
        resolucao:
          '5 m/s². Pela segunda lei, a = F / m = 10 / 2 = 5 m/s². A conta é simples; o erro costuma ser esquecer a massa ou trocar F por P.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) com atrito, a **energia mecânica não se conserva**: a parte dissipada vira calor, e o trabalho do atrito é negativo; (b) sem atrito, a aceleração no plano é g·sen θ; com atrito, ela diminui; (c) em um plano de 30°, sen 30° = 1/2 e cos 30° = √3/2; (d) a massa se cancela na aceleração do plano com atrito, então a resposta não depende de m.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** nas provas analisadas, o tema aparece pouco (3 questões), sempre com a figura de um plano inclinado e um gráfico de velocidade. O padrão é pedir a aceleração a partir do gráfico, verificar se o atrito reduz a aceleração e checar se a energia se conserva. Em itens Certo/Errado, a banca troca o ângulo e a conclusão, como afirmar que o atrito aumenta a aceleração ou que a energia mecânica se conserva com atrito. Quem entende a decomposição do peso responde a quase tudo.',
      },
    ],
    fontes: [SBF],
    atualizadoEm: HOJE,
  },

  /* ---------- cg-etica-filosofia ---------- */
  {
    temaId: 'cg-etica-filosofia',
    titulo: 'Ética, moral e filosofia (conhecimentos gerais)',
    resumo:
      'A banca cobra a distinção entre ética e moral, as teorias de Aristóteles, Kant, do utilitarismo e de Weber, e a moralidade no serviço público. A maioria dos erros vem da troca de um termo central por outro parecido.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Em conhecimentos gerais, a ética é cobrada como **distinção conceitual** e como **teoria**. A **ética** é a reflexão filosófica sobre o comportamento humano: ela investiga e justifica princípios e valores. A **moral** é o conjunto de costumes, normas e valores que uma sociedade pratica. A ética pensa a moral, e não o contrário.\n\nA origem das palavras explica a confusão que a banca explora. **Ética** vem do grego “ethos”, que significa costume ou caráter; **moral** vem do latim “mos” (no plural, “mores”), também com o sentido de costume. As duas palavras parecem iguais na origem, mas o uso técnico separa a teoria (ética) da prática (moral).',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Autor ou teoria', 'Ideia central', 'Como a banca cobra', 'Pegadinha'],
          linhas: [
            ['Aristóteles (eudemonismo)', 'A ação ética busca a felicidade (eudaimonia), alcançada pelas virtudes', 'Pede a classificação da ética como eudemonista', 'Virtudes éticas e dianoéticas são complementares, não excludentes'],
            ['Kant (deontologia)', 'Agir por dever; o imperativo categórico vale como lei universal', 'Itens sobre universalidade, dever e autonomia', 'Não funda a moral no desejo nem nas consequências'],
            ['Utilitarismo (Bentham e Mill)', 'A ação correta maximiza o bem-estar do maior número', 'Dilemas com grupos afetados e recursos limitados', 'É consequencialista: o resultado é o critério'],
            ['Max Weber', 'Ética da convicção (princípios) × ética da responsabilidade (consequências previsíveis)', 'Afirmativas V ou F sobre as duas éticas', 'A responsabilidade não abandona princípios; ela pesa as consequências'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Ética** é teoria; **moral** é prática. Um item que inverta as duas está errado.',
          '**Virtudes éticas** (morais) se formam pelo hábito, como a coragem; **virtudes dianoéticas** (intelectuais) se formam pelo ensino, como a sabedoria.',
          '**Deontológica** olha para o dever; **consequencialista** olha para o resultado.',
          '**Autonomia** é agir pela lei que a própria razão dá; **heteronomia** é agir pelo desejo ou por imposição externa (Kant).',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'Na administração pública, a ética aparece como **moralidade administrativa**, princípio do art. 37 da CF/88 ao lado da legalidade, da impessoalidade, da publicidade e da eficiência. O Código de Ética do servidor federal (Decreto 1.171/1994) põe a dignidade, o decoro, o zelo, a eficácia e a consciência dos princípios morais como primados do servidor, no exercício do cargo ou fora dele.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Kant',
        enunciado:
          'Julgue: “Para Kant, a moral se fundamenta na satisfação dos desejos, e a liberdade é apenas consequência disso.”',
        resolucao:
          'Errado. Kant opõe a autonomia, que é agir pela razão e pelo dever, à heteronomia, que é agir pelo desejo. A moral se funda na razão, e a liberdade é condição da ação moral, não consequência dos desejos.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Dilema',
        enunciado:
          'Um gestor deve distribuir recursos de emergência entre dois grupos afetados por uma enchente e escolhe a opção que beneficia o maior número de pessoas. Qual teoria orienta essa escolha?',
        resolucao:
          'Utilitarismo. A ação correta é a que maximiza o bem-estar agregado. A banca troca essa teoria pela deontologia, que olha para o dever e não para o resultado, para testar a leitura do enunciado.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **ética** × **moral**: a ética é teoria e a moral é prática; (b) **Aristóteles** é eudemonista, ou seja, busca a felicidade, e não o prazer; (c) **Kant** não se apoia nas consequências nem na tradição: o imperativo categórico vale para todos, de forma universal; (d) **Weber**: a ética da convicção age por princípios sem pesar as consequências, e a da responsabilidade responde por elas, sem abandonar os princípios.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** é um dos temas mais cobrados do banco, em itens Certo/Errado e em afirmativas V ou F. A banca testa a distinção entre ética e moral, as teorias de Aristóteles, Kant, do utilitarismo e de Weber, e a moralidade no serviço público. O erro mais comum é trocar um termo central: felicidade por prazer, dever por consequência, convicção por responsabilidade, ou inverter ética e moral. Em questões de dilema, a resposta é a teoria que responde à pergunta do enunciado: o resultado (utilitarismo) ou o dever (Kant).',
      },
    ],
    fontes: [CF, D1171, SEP],
    atualizadoEm: HOJE,
  },
];
