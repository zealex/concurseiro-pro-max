import type { ResumoTema } from '../../../types';
import { CF } from './fontes';

/** Resumos das provas reais (matéria geral): temas novos e bloco "Como cai nas provas". */
export const RESUMOS_PROVA: ResumoTema[] = [
  /* ---------- dc-ordem-social ---------- */
  {
    temaId: 'dc-ordem-social',
    titulo: 'Ordem social na Constituição (seguridade, educação, meio ambiente, família e idoso)',
    resumo:
      'A banca cobra a ordem social como um mapa de regras: quem financia a seguridade, qual o regime de cada prestação (contributivo ou não), quanto da receita de impostos vai para a educação e quais os deveres sobre meio ambiente, família, criança e idoso. As pegadinhas trocam o regime, o percentual e o titular do dever.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A ordem social tem como **base o primado do trabalho** e como **objetivo o bem-estar e a justiça sociais** (art. 193). O título reúne a **seguridade social** (saúde, previdência e assistência social), a educação, a cultura, o desporto, a ciência e tecnologia, a comunicação social, o meio ambiente, a família, a criança, o adolescente, o jovem, o idoso e os índios.\n\nA **seguridade social** compreende **saúde, previdência e assistência social** (art. 194). Ela é financiada por toda a sociedade, de forma direta e indireta, com recursos dos orçamentos da União, dos Estados, do Distrito Federal e dos Municípios e de contribuições sociais (art. 195). Pelo **§ 5º do art. 195**, nenhum benefício ou serviço da seguridade pode ser criado, majorado ou estendido sem a **correspondente fonte de custeio total**. É a chamada **preexistência de custeio**.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Área', 'Base', 'Regra', 'Pegadinha'],
          linhas: [
            [
              'Saúde',
              'Arts. 196 a 200',
              'Direito de todos e dever do Estado, garantido por políticas sociais e econômicas; acesso universal e igualitário; SUS descentralizado, com participação da comunidade (art. 198)',
              'Não é contributiva. A iniciativa privada participa do SUS de forma **complementar**, por contrato de direito público ou convênio (art. 199, § 1º)',
            ],
            [
              'Previdência',
              'Arts. 201 e 202',
              'Regime geral de **caráter contributivo** e **filiação obrigatória**; benefício que substitua o salário não pode ser inferior ao salário mínimo (art. 201, § 2º)',
              'É a única das três áreas que exige contribuição',
            ],
            [
              'Assistência social',
              'Arts. 203 e 204',
              'Prestada a quem dela necessitar, **independentemente de contribuição**; proteção à família, à maternidade, à infância, à adolescência e à velhice',
              'Não exige contribuição, mas exige necessidade; não se confunde com previdência',
            ],
            [
              'Educação',
              'Arts. 205 a 214',
              'Direito de todos e dever do Estado e da família; ensino fundamental obrigatório e gratuito (art. 208, I); a União aplica no mínimo **18%** e Estados, DF e Municípios **25%** da receita de impostos, incluída a proveniente de transferências (art. 212)',
              'Os percentuais incidem sobre a receita de impostos, e não sobre o orçamento total; o de 18% vale só para a União',
            ],
            [
              'Meio ambiente',
              'Art. 225',
              'Direito de todos a meio ambiente ecologicamente equilibrado, bem de uso comum do povo; dever do Poder Público e da coletividade de defendê-lo e preservá-lo',
              'Floresta Amazônica, Mata Atlântica, Serra do Mar, Pantanal e Zona Costeira são patrimônio nacional, com uso que assegure a preservação (art. 225, § 4º)',
            ],
            [
              'Família, criança, jovem e idoso',
              'Arts. 226 a 230',
              'Família é a base da sociedade, com especial proteção do Estado; prioridade **absoluta** à criança, ao adolescente e ao jovem (art. 227); amparo ao idoso, **preferencialmente em seus lares** (art. 230, § 1º)',
              'A prioridade absoluta é para criança, adolescente e jovem; para o idoso, a regra é o amparo no lar',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'Os três pilares do art. 194 são **saúde, previdência e assistência**. Só a previdência é contributiva e de filiação obrigatória.',
          'Gratuidade no transporte coletivo urbano para pessoas com mais de **65 anos** (art. 230, § 2º).',
          'A união estável é entidade familiar, e a lei deve facilitar sua conversão em casamento (art. 226, § 3º). Família monoparental é a formada por qualquer dos pais e seus descendentes (art. 226, § 4º).',
          'Menores de 18 anos são penalmente inimputáveis, sujeitos à legislação especial (art. 228).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Regime e percentual',
        enunciado:
          'Julgue os itens: (1) a previdência social é de caráter contributivo e de filiação obrigatória; (2) a assistência social exige contribuição do beneficiário; (3) os Municípios devem aplicar no mínimo 25% da receita de impostos na manutenção e desenvolvimento do ensino.',
        resolucao:
          '(1) Certo: o art. 201 organiza a previdência como regime geral de caráter contributivo e de filiação obrigatória. (2) Errado: a assistência social é prestada independentemente de contribuição (art. 203). (3) Certo: o art. 212 fixa 25% para Estados, DF e Municípios.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas que a banca repete: (a) **assistência não é contributiva**, e previdência é; (b) o percentual de **18%** é só da União; Estados, DF e Municípios aplicam **25%**; (c) o SUS admite a iniciativa privada só de forma **complementar**; (d) a preexistência de custeio (art. 195, § 5º) vale para benefícios **e** serviços; (e) a ordem social tem base no **primado do trabalho**, e a ordem econômica (art. 170) na **valorização do trabalho humano e na livre iniciativa**. Não misture as duas.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a amostra tem 19 questões, quase todas Cebraspe. O meio ambiente (art. 225) e o idoso (art. 230) são os temas mais cobrados, com itens que tratam o meio ambiente como direito de terceira geração e o amparo ao idoso com preferência pelo lar. A banca também pergunta sobre a indissociabilidade entre ensino, pesquisa e extensão nas universidades (art. 207) e sobre a legitimidade de associações para representar judicialmente seus filiados, que depende de autorização expressa (art. 5º, XXI). Em provas estaduais, a Constituição do Estado repete o tema com outras palavras. A seguridade social cai mais por classificação, contributivo ou não, do que por números.',
      },
    ],
    fontes: [CF],
    atualizadoEm: '2026-12-11',
  },

  /* ---------- dc-seguranca-publica ---------- */
  {
    temaId: 'dc-seguranca-publica',
    titulo: 'Defesa do Estado e segurança pública (art. 144)',
    resumo:
      'A banca cobra quem faz o quê no art. 144: a Polícia Federal tem exclusividade na polícia judiciária da União, a PRF cuida das rodovias, ferrovias e hidrovias federais, as polícias civis investigam sob comando de delegado de carreira e as PMs fazem o policiamento ostensivo. A pegadinha troca a polícia judiciária pela ostensiva e a União pelos Estados.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A segurança pública é **dever do Estado, direito e responsabilidade de todos**, exercida para a **preservação da ordem pública e da incolumidade das pessoas e do patrimônio** (art. 144, caput). A Constituição separa duas funções: a **polícia judiciária**, que apura infrações penais e cumpre ordens da Justiça, e a **polícia ostensiva**, uniformizada e visível, que atua para prevenir delitos e preservar a ordem.\n\nOs órgãos previstos no art. 144 são a **polícia federal**, a **polícia rodoviária federal**, as **polícias civis**, as **polícias militares** e os **corpos de bombeiros militares** e as **polícias penais** (federal, estaduais e distritais) e, desde a EC 142/2026, as **polícias municipais** (inciso VII). A polícia ferroviária federal foi **revogada** (inciso III e § 3º, pela EC 142/2026). Os Municípios podem constituir **guardas municipais** para proteger seus bens, serviços e instalações (§ 8º).',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Órgão', 'Função', 'Pegadinha'],
          linhas: [
            [
              'Polícia federal',
              'Apura infrações de repercussão interestadual ou internacional e exerce, com **exclusividade**, a polícia judiciária da União (§ 1º)',
              'A exclusividade é da polícia judiciária da União; os Estados não a exercem',
            ],
            [
              'Polícia rodoviária federal',
              'Policiamento **ostensivo** das rodovias, ferrovias e hidrovias federais (§ 2º, redação da EC 142/2026)',
              'O critério é a via federal, e não a competência da União sobre o crime',
            ],
            [
              'Polícias civis',
              'Polícia judiciária e apuração de infrações penais, ressalvada a competência da União (§ 4º); dirigidas por **delegado de carreira**',
              'Não fazem policiamento ostensivo; subordinam-se aos governadores (§ 6º)',
            ],
            [
              'Polícias militares',
              'Policiamento **ostensivo** e preservação da ordem pública (§ 5º)',
              'Não exercem polícia judiciária',
            ],
            [
              'Corpos de bombeiros militares',
              'Atividades de **defesa civil** (§ 5º)',
              'Não são polícia judiciária',
            ],
            [
              'Polícias penais',
              'Custódia, ordem, disciplina e segurança dos estabelecimentos penais (art. 144, VI e § 5º-A)',
              'Não se confundem com a polícia militar',
            ],
            [
              'Polícias municipais',
              'Policiamento **ostensivo** e comunitário, em município que cumpra os requisitos do § 8º-A (inciso VII, incluído pela EC 142/2026)',
              'Criação sujeita a padronização nacional, requisitos financeiros e acreditação; controle externo do Ministério Público (§ 8º-B)',
            ],
            [
              'Guardas municipais',
              'Proteção de bens, serviços e instalações do Município (§ 8º)',
              'Não estão no rol de órgãos dos incisos I a VII, e não se confundem com as polícias municipais',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'Subordinação: as polícias militares, os corpos de bombeiros militares, as polícias civis, as polícias penais e os órgãos socioeducativos subordinam-se aos **governadores** dos Estados, do DF e dos Territórios (§ 6º).',
          'A segurança viária, com educação, engenharia e fiscalização de trânsito, também integra a segurança pública (§ 10).',
          'A PF apura infrações de repercussão interestadual ou internacional que exijam repressão uniforme, na forma da lei (§ 1º, I).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Quem faz o quê?',
        enunciado:
          'Um roubo ocorre numa rodovia federal que atravessa um município. Não há repercussão interestadual ou internacional. Quem faz o policiamento ostensivo no trecho e quem apura o crime?',
        resolucao:
          'O policiamento ostensivo na rodovia federal cabe à **Polícia Rodoviária Federal** (art. 144, II e § 2º). A apuração do crime cabe à **polícia civil** do Estado, como polícia judiciária (§ 4º). A Polícia Federal só entra se a infração tiver repercussão interestadual ou internacional, ou afetar bens e interesses da União.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas repetidas: (a) a **polícia judiciária** é das polícias civis (e, na União, da PF com exclusividade); a PM faz **policiamento ostensivo** e não apura crimes; (b) a **polícia ferroviária federal** não está mais no art. 144 (inciso III e § 3º revogados pela EC 142/2026); (c) a polícia civil é dirigida por **delegado de carreira**, e não por qualquer bacharel; (d) guardas municipais não integram o rol de órgãos dos incisos I a VII; sua função é proteger os bens do Município.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a amostra é pequena (6 questões), então o padrão é indicativo. Os itens cobram a exclusividade da Polícia Federal na polícia judiciária da União, o papel das polícias civis e a subordinação das polícias aos governadores (§ 6º). Uma questão trocou a PF pela polícia rodoviária em rodovias federais, e outra tratou da apuração de infrações penais pela polícia federal e pelas polícias civis. Nas provas, o tema costuma sair como verdadeiro ou falso sobre quem tem qual função. Antes de marcar, identifique a função (judiciária ou ostensiva) e só depois o órgão.',
      },
    ],
    fontes: [CF],
    atualizadoEm: '2026-12-11',
  },

  /* ---------- dc-poder-constituinte ---------- */
  {
    temaId: 'dc-poder-constituinte',
    titulo: 'Poder constituinte e rigidez da Constituição',
    resumo:
      'A banca cobra as espécies de poder constituinte e o procedimento de emenda do art. 60: quem propõe, o quórum, a votação, a promulgação e os limites. A troca preferida é a do quórum de três quintos por maioria simples, e a de emenda permitida em intervenção federal.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **poder constituinte** é a energia que cria ou transforma a Constituição. O **originário** instaura uma nova ordem jurídica: é inicial e, na visão dominante da doutrina, **juridicamente ilimitado**, pois não se submete às normas anteriores (apenas a limites de direito natural e internacional). A Constituição de 1988 é fruto de um poder constituinte originário.\n\nO **derivado** existe dentro da ordem já criada e é sempre **limitado** pela Constituição. Ele se divide em **reformador**, que faz as emendas (art. 60), e **decorrente**, exercido pelos Estados-membros, que se organizam por constituição própria, observados os princípios da Constituição Federal (art. 25, caput).',
      },
      {
        tipo: 'texto',
        texto:
          'O art. 60 estabelece o **procedimento** de emenda. A proposta pode partir de **um terço, no mínimo, dos membros da Câmara ou do Senado**, do **Presidente da República** ou de **mais da metade das Assembleias Legislativas**, cada uma pela maioria relativa de seus membros. Ela é discutida e votada em **dois turnos**, em cada Casa, com quórum de **três quintos** dos membros (art. 60, § 2º), e promulgada pelas **Mesas da Câmara e do Senado**, com o número de ordem (§ 3º). Por isso a Constituição de 1988 é **rígida**.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Limite', 'Previsão', 'Consequência e pegadinha'],
          linhas: [
            [
              'Circunstancial',
              'Não pode haver emenda na vigência de **intervenção federal**, de **estado de defesa** ou de **estado de sítio** (art. 60, § 1º)',
              'Estado de calamidade pública não está na lista: a emenda é possível nele',
            ],
            [
              'Formal (procedimental)',
              'Iniciativa qualificada, dois turnos, três quintos em cada Casa, promulgação pelas Mesas (art. 60, I a III e §§ 2º e 3º)',
              'O quórum é de três quintos, e não de maioria simples',
            ],
            [
              'Temporal',
              'A Constituição de 1988 não fixa prazo para emendas',
              'A revisão do art. 3º do ADCT, já realizada, não é emenda',
            ],
            [
              'Material (cláusulas pétreas)',
              'Forma federativa de Estado; voto direto, secreto, universal e periódico; separação dos Poderes; direitos e garantias individuais (art. 60, § 4º)',
              'Protegem o núcleo, e não a Constituição inteira; a proposta tendente a aboli-las é inadmissível',
            ],
            [
              'Rejeição ou prejudicada',
              'Matéria rejeitada ou havida por prejudicada não pode ser reapresentada na mesma sessão legislativa (art. 60, § 5º)',
              'O impedimento vale só para a mesma sessão legislativa',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Emenda em intervenção',
        enunciado:
          'Durante uma intervenção federal num Estado, um grupo de deputados quer emendar a Constituição. Pode? E o que muda quando a intervenção terminar?',
        resolucao:
          'Não pode. O art. 60, § 1º, proíbe emendar a Constituição na vigência de intervenção federal, de estado de defesa ou de estado de sítio. Terminada a intervenção, a restrição deixa de existir, e a emenda pode ser proposta e votada pelo procedimento do art. 60.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas que a banca repete: (a) o quórum de votação é de **três quintos** em cada Casa, em dois turnos, e não maioria simples; (b) a proposta pode partir de um terço dos membros de **uma** Casa, do Presidente ou de mais da metade das Assembleias, mas **não** do Poder Judiciário nem por iniciativa popular; (c) **emenda não é lei**: a lei ordinária segue outro procedimento; (d) **rígida** não quer dizer **imutável**: a CF/88 pode ser emendada, pelo procedimento do art. 60.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a amostra tem 3 questões, então o tema aparece pouco e o padrão é indicativo. Uma questão trabalha a classificação da CF como rígida, e outra cobra quem pode propor emenda, com a regra de um terço dos membros de uma Casa. A banca também testa a diferença entre emenda e lei ordinária e o alcance das cláusulas pétreas. Este tema acerta-se com um roteiro único do art. 60: quem propõe, como vota, quem promulga e o que não pode mudar.',
      },
    ],
    fontes: [CF],
    atualizadoEm: '2026-12-11',
  },

  /* ---------- dc-eficacia-normas ---------- */
  {
    temaId: 'dc-eficacia-normas',
    titulo: 'Eficácia e aplicabilidade das normas constitucionais',
    resumo:
      'A banca cobra a classificação de José Afonso da Silva (plena, contida e limitada) e a diferença entre aplicabilidade imediata e eficácia jurídica. Os itens mais comuns dizem que norma contida é irrevogável, ou que norma que depende de lei não produz efeito algum.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Toda norma constitucional **produz algum efeito jurídico**, mesmo quando não pode ser aplicada de imediato. A classificação clássica, de **José Afonso da Silva**, separa as normas em **eficácia plena**, **eficácia contida** e **eficácia limitada**, esta última dividida em **institutiva** e **programática**.\n\nA distinção que a prova mais cobra é entre **aplicabilidade imediata** (a norma pode ser aplicada logo, sem lei) e **eficácia jurídica** (a norma vincula, gera efeitos e serve de parâmetro para invalidar atos contrários). A norma de eficácia limitada não tem aplicabilidade imediata, mas tem eficácia jurídica. Segundo a doutrina de Maria Helena Diniz, toda norma constitucional tem, no mínimo, **eficácia negativa**, isto é, proíbe a edição de normas contrárias.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Classe', 'Aplicabilidade imediata?', 'Pode ser restringida por lei?', 'Exemplo'],
          linhas: [
            ['Eficácia plena', 'Sim', 'Não', 'Art. 2º (independência e harmonia entre os Poderes)'],
            [
              'Eficácia contida',
              'Sim',
              'Sim, nos termos da lei',
              'Art. 5º, XIII (liberdade de profissão, “atendidas as qualificações profissionais que a lei estabelecer”)',
            ],
            [
              'Limitada institutiva',
              'Não; depende de lei que institua o órgão ou a situação',
              'Depende de lei',
              'Art. 18, § 4º (criação de Município por lei estadual, no período fixado em lei complementar federal, com plebiscito)',
            ],
            [
              'Limitada programática',
              'Não; depende de políticas públicas',
              'Depende de políticas',
              'Art. 196 (saúde, garantida mediante políticas sociais e econômicas)',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'Normas de eficácia **plena** são aplicáveis desde a promulgação e não admitem restrição infraconstitucional.',
          'Normas de eficácia **contida** são aplicáveis desde logo, mas a lei pode restringir seu alcance, sem esvaziar o núcleo do direito.',
          'Normas de eficácia **limitada** dependem de lei ou de políticas. Contra a omissão do legislador cabe o **mandado de injunção** (art. 5º, LXXI).',
          'O § 1º do art. 5º manda que as normas definidoras dos **direitos e garantias fundamentais** tenham aplicação imediata.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Normas programáticas e contidas',
        enunciado:
          'Julgue os itens: (1) a norma que garante o direito à saúde, mediante políticas sociais e econômicas, não tem eficácia jurídica, porque depende de decisões políticas futuras; (2) a liberdade de profissão, atendidas as qualificações que a lei estabelecer, é norma de eficácia contida.',
        resolucao:
          '(1) Errado. A norma de eficácia limitada programática não tem aplicabilidade imediata, mas tem eficácia jurídica: vincula o Estado, orienta a interpretação e pode invalidar leis contrárias. (2) Certo. O art. 5º, XIII, é aplicável desde logo, mas admite restrição por lei, o que caracteriza a eficácia contida.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) norma de eficácia **contida** pode ser restringida por lei, e não é imune a isso; (b) “sem aplicabilidade imediata” não é o mesmo que “sem eficácia”: a norma limitada tem eficácia jurídica; (c) o § 1º do art. 5º vale para as normas de **direitos e garantias fundamentais**, e não para toda a Constituição; (d) a classificação é **doutrinária**, e não consta do texto: a banca a usa como referência, e o raciocínio é sempre o mesmo, aplicabilidade e restringibilidade.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a amostra tem 3 questões, todas Cebraspe, e o tema aparece pouco. O padrão é de itens verdadeiro ou falso sobre a classe da norma: a banca afirma que a norma limitada não produz efeito algum, ou que a norma contida é imune à restrição por lei. Em uma questão, a afirmação de que toda norma tem ao menos eficácia negativa foi apresentada como correta. Ao ler o item, pergunte duas coisas: a norma pode ser aplicada sem lei? A lei pode restringi-la? A resposta às duas define a classe.',
      },
    ],
    fontes: [CF],
    atualizadoEm: '2026-12-11',
  },

  /* ---------- dc-classificacao-constituicoes ---------- */
  {
    temaId: 'dc-classificacao-constituicoes',
    titulo: 'Classificação das constituições (rígida, flexível, escrita, dogmática)',
    resumo:
      'A banca cobra as classificações das constituições, sobretudo quanto à estabilidade (rígida, flexível, semirrígida), à origem (promulgada ou outorgada), à forma (escrita ou não escrita), ao conteúdo (material ou formal) e à finalidade (dirigente ou garantia). Os itens típicos trocam o nome da classe ou atribuem à CF/88 uma classe que não lhe cabe.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Constituições se classificam por critérios diferentes, e o erro mais comum é misturar os critérios. **Quanto à forma**, a constituição é **escrita**, codificada em documento, ou **não escrita**, formada por costumes, como a inglesa. **Quanto à origem**, é **promulgada**, elaborada por representantes do povo e aprovada por eles, ou **outorgada**, imposta por quem detém o poder. **Quanto à elaboração**, é **dogmática**, sistematizada por uma assembleia constituinte, ou **histórica**, formada ao longo do tempo pelo costume.',
      },
      {
        tipo: 'texto',
        texto:
          'Quanto à **estabilidade**, a constituição é **rígida** quando exige procedimento de alteração mais difícil que o das leis ordinárias; **flexível**, quando é alterada pelo mesmo processo das leis; e **semirrígida**, quando parte do texto é rígida e parte é flexível. A **Constituição de 1988 é rígida**, pois o art. 60 exige procedimento qualificado, com quórum de três quintos em dois turnos. **Quanto ao conteúdo**, a constituição é **material**, quando contém matéria de natureza constitucional, ou **formal**, quando é constitucional pelo procedimento especial de elaboração e alteração, qualquer que seja o conteúdo. **Quanto à finalidade**, é **dirigente** quando traça programas, metas e diretrizes para a atuação estatal, e **garantia** quando se limita a proteger direitos e a conter o poder.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Critério', 'Classes', 'Aplicação à CF/88', 'Pegadinha'],
          linhas: [
            [
              'Forma',
              'Escrita × não escrita',
              'Escrita',
              'Escrita não quer dizer codificada em um único documento',
            ],
            [
              'Origem',
              'Promulgada × outorgada',
              'Promulgada, pela Assembleia Nacional Constituinte, em 1988',
              'Promulgada não é o mesmo que emendada',
            ],
            [
              'Estabilidade',
              'Rígida, flexível, semirrígida',
              'Rígida (art. 60)',
              'Não é semirrígida, mesmo com cláusulas pétreas',
            ],
            [
              'Conteúdo',
              'Material × formal',
              'Formal e material, para a maioria da doutrina',
              'Material se define pelo conteúdo; formal, pelo processo',
            ],
            [
              'Finalidade',
              'Dirigente × garantia',
              'Dirigente (objetivos e programas do art. 3º, por exemplo)',
              'Ser dirigente não é o mesmo que ser analítica (texto extenso), que é outro critério',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Rígida ou semirrígida?',
        enunciado:
          'Julgue: “Quanto à estabilidade, a Constituição de 1988 é semirrígida, porque o procedimento para sua modificação é mais complexo que o das leis ordinárias.”',
        resolucao:
          'Errado. A CF/88 é **rígida**: o procedimento de emenda do art. 60 é mais difícil que o da lei ordinária. Semirrígida é a constituição que combina partes rígidas e partes flexíveis. Ter procedimento mais complexo que o da lei é a própria definição de rigidez; a banca troca os nomes para testar o conceito.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) **outorgada** é imposta pelo detentor do poder, e **promulgada** é aprovada pelos representantes do povo; (b) **material** se define pelo conteúdo, e **formal**, pelo processo de elaboração; (c) ser **dirigente** (programas e metas) não é o mesmo que ser **analítica** (texto extenso), embora a CF/88 seja as duas coisas; (d) **rígida** não significa **imutável**: a CF/88 pode ser emendada, pelo procedimento do art. 60.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a amostra tem 4 questões, e o tema aparece pouco. Nas provas analisadas, a banca cobra a classe da constituição em casos concretos: uma questão descreve um regime que impõe nova constituição e pede a classificação ontológica de Loewenstein (normativa, nominal ou semântica); outras trabalham a estabilidade da CF/88 (rígida, e não semirrígida) e o conteúdo material. Os erros mais comuns trocam rígida por semirrígida e outorgada por promulgada. Identifique o critério antes de escolher a classe.',
      },
    ],
    fontes: [CF],
    atualizadoEm: '2026-12-11',
  },
];
