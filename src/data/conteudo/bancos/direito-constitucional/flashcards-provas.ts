import type { Flashcard } from '../../../types';

/** Flashcards complementares do que caiu nas provas reais (matéria geral). */
export const FLASHCARDS_PROVA: Flashcard[] = [
  /* ---------- dc-ordem-social ---------- */
  {
    id: 'dc-ordem-social-f01',
    temaId: 'dc-ordem-social',
    frente: 'Qual é a base e qual é o objetivo da ordem social?',
    verso: 'Base: o primado do trabalho. Objetivo: o bem-estar e a justiça sociais.',
    fonte: 'CF/88, art. 193',
  },
  {
    id: 'dc-ordem-social-f02',
    temaId: 'dc-ordem-social',
    frente: 'Quais são as três áreas da seguridade social?',
    verso: 'Saúde, previdência social e assistência social.',
    fonte: 'CF/88, art. 194',
  },
  {
    id: 'dc-ordem-social-f03',
    temaId: 'dc-ordem-social',
    frente: 'A previdência social é contributiva? E a assistência social?',
    verso:
      'Previdência: regime contributivo e de filiação obrigatória. Assistência: prestada a quem dela necessitar, independentemente de contribuição.',
    fonte: 'CF/88, arts. 201 e 203',
  },
  {
    id: 'dc-ordem-social-f04',
    temaId: 'dc-ordem-social',
    frente: 'O que é a preexistência de custeio?',
    verso:
      'Nenhum benefício ou serviço da seguridade pode ser criado, majorado ou estendido sem a correspondente fonte de custeio total.',
    fonte: 'CF/88, art. 195, § 5º',
  },
  {
    id: 'dc-ordem-social-f05',
    temaId: 'dc-ordem-social',
    frente: 'Qual percentual da receita de impostos a União aplica em educação? E Estados, DF e Municípios?',
    verso:
      'União: 18%. Estados, DF e Municípios: 25%. A base inclui a receita proveniente de transferências.',
    fonte: 'CF/88, art. 212',
  },
  {
    id: 'dc-ordem-social-f06',
    temaId: 'dc-ordem-social',
    frente: 'A partir de que idade a CF garante gratuidade no transporte coletivo urbano ao idoso?',
    verso: 'Pessoas com mais de 65 anos.',
    fonte: 'CF/88, art. 230, § 2º',
  },
  {
    id: 'dc-ordem-social-f07',
    temaId: 'dc-ordem-social',
    frente: 'Quais biomas o art. 225 § 4º declara patrimônio nacional?',
    verso:
      'Floresta Amazônica brasileira, Mata Atlântica, Serra do Mar, Pantanal Mato-grossense e Zona Costeira. A utilização deve assegurar a preservação do meio ambiente.',
    fonte: 'CF/88, art. 225, § 4º',
  },

  /* ---------- dc-seguranca-publica ---------- */
  {
    id: 'dc-seguranca-publica-f01',
    temaId: 'dc-seguranca-publica',
    frente: 'Quais são os órgãos de segurança pública do art. 144?',
    verso:
      'Polícia federal, polícia rodoviária federal, polícias civis, polícias militares e corpos de bombeiros militares, e polícias penais. Desde a EC 142/2026, também polícias municipais (inciso VII). A polícia ferroviária federal foi revogada (inciso III).',
    fonte: 'CF/88, art. 144, I a VII',
  },
  {
    id: 'dc-seguranca-publica-f02',
    temaId: 'dc-seguranca-publica',
    frente: 'Qual função a Polícia Federal exerce com exclusividade?',
    verso: 'A polícia judiciária da União.',
    fonte: 'CF/88, art. 144, § 1º',
  },
  {
    id: 'dc-seguranca-publica-f03',
    temaId: 'dc-seguranca-publica',
    frente: 'Quem dirige as polícias civis e qual é a função principal delas?',
    verso:
      'Delegado de polícia de carreira. Exercem a polícia judiciária e a apuração de infrações penais, ressalvada a competência da União.',
    fonte: 'CF/88, art. 144, § 4º',
  },
  {
    id: 'dc-seguranca-publica-f04',
    temaId: 'dc-seguranca-publica',
    frente: 'Quem faz o policiamento ostensivo e a preservação da ordem pública?',
    verso: 'As polícias militares. Os corpos de bombeiros militares atuam na defesa civil.',
    fonte: 'CF/88, art. 144, § 5º',
  },
  {
    id: 'dc-seguranca-publica-f05',
    temaId: 'dc-seguranca-publica',
    frente: 'A quem se subordinam as polícias militares, os corpos de bombeiros e as polícias civis?',
    verso: 'Aos governadores dos Estados, do Distrito Federal e dos Territórios.',
    fonte: 'CF/88, art. 144, § 6º',
  },
  {
    id: 'dc-seguranca-publica-f06',
    temaId: 'dc-seguranca-publica',
    frente: 'Qual é a finalidade das guardas municipais?',
    verso:
      'Proteger bens, serviços e instalações do Município. Não estão no rol de órgãos dos incisos I a VII do art. 144.',
    fonte: 'CF/88, art. 144, § 8º',
  },

  /* ---------- dc-poder-constituinte ---------- */
  {
    id: 'dc-poder-constituinte-f01',
    temaId: 'dc-poder-constituinte',
    frente: 'Quais são as espécies de poder constituinte?',
    verso:
      'Originário (cria a nova ordem), derivado reformador (emendas, art. 60) e derivado decorrente (constituições estaduais, art. 25).',
    fonte: 'CF/88, arts. 25 e 60',
  },
  {
    id: 'dc-poder-constituinte-f02',
    temaId: 'dc-poder-constituinte',
    frente: 'Quem pode propor emenda à Constituição?',
    verso:
      'Um terço, no mínimo, dos membros da Câmara ou do Senado; o Presidente da República; ou mais da metade das Assembleias Legislativas, cada uma pela maioria relativa de seus membros.',
    fonte: 'CF/88, art. 60, I a III',
  },
  {
    id: 'dc-poder-constituinte-f03',
    temaId: 'dc-poder-constituinte',
    frente: 'Qual é o quórum de votação de emenda em cada Casa?',
    verso: 'Três quintos dos membros, em dois turnos.',
    fonte: 'CF/88, art. 60, § 2º',
  },
  {
    id: 'dc-poder-constituinte-f04',
    temaId: 'dc-poder-constituinte',
    frente: 'Quem promulga a emenda constitucional?',
    verso: 'As Mesas da Câmara dos Deputados e do Senado Federal, com o número de ordem.',
    fonte: 'CF/88, art. 60, § 3º',
  },
  {
    id: 'dc-poder-constituinte-f05',
    temaId: 'dc-poder-constituinte',
    frente: 'Em quais situações a Constituição não pode ser emendada?',
    verso:
      'Na vigência de intervenção federal, de estado de defesa ou de estado de sítio. O estado de calamidade pública não está nessa lista.',
    fonte: 'CF/88, art. 60, § 1º',
  },
  {
    id: 'dc-poder-constituinte-f06',
    temaId: 'dc-poder-constituinte',
    frente: 'Quais são as cláusulas pétreas?',
    verso:
      'Forma federativa de Estado; voto direto, secreto, universal e periódico; separação dos Poderes; direitos e garantias individuais.',
    fonte: 'CF/88, art. 60, § 4º',
  },

  /* ---------- dc-eficacia-normas ---------- */
  {
    id: 'dc-eficacia-normas-f01',
    temaId: 'dc-eficacia-normas',
    frente: 'Quais são as classes de eficácia das normas constitucionais, segundo José Afonso da Silva?',
    verso: 'Plena, contida e limitada. A limitada se divide em institutiva e programática.',
    fonte: 'Doutrina: José Afonso da Silva',
  },
  {
    id: 'dc-eficacia-normas-f02',
    temaId: 'dc-eficacia-normas',
    frente: 'Norma de eficácia contida tem aplicabilidade imediata? Pode ser restringida por lei?',
    verso:
      'Tem aplicabilidade imediata, e a lei pode restringir seu alcance. Exemplo: art. 5º, XIII (liberdade de profissão).',
    fonte: 'CF/88, art. 5º, XIII',
  },
  {
    id: 'dc-eficacia-normas-f03',
    temaId: 'dc-eficacia-normas',
    frente: 'Norma de eficácia limitada tem aplicabilidade imediata?',
    verso:
      'Não. Depende de lei (institutiva) ou de políticas públicas (programática). Exemplo de programática: art. 196 (saúde).',
    fonte: 'CF/88, art. 196',
  },
  {
    id: 'dc-eficacia-normas-f04',
    temaId: 'dc-eficacia-normas',
    frente: 'Norma programática, sem aplicabilidade imediata, tem eficácia jurídica?',
    verso:
      'Sim. Ela vincula o Estado, orienta a interpretação e pode servir de parâmetro para invalidar leis contrárias.',
  },
  {
    id: 'dc-eficacia-normas-f05',
    temaId: 'dc-eficacia-normas',
    frente: 'Quais normas têm aplicação imediata por determinação expressa da Constituição?',
    verso: 'As normas definidoras dos direitos e garantias fundamentais.',
    fonte: 'CF/88, art. 5º, § 1º',
  },
  {
    id: 'dc-eficacia-normas-f06',
    temaId: 'dc-eficacia-normas',
    frente: 'Para que serve o mandado de injunção?',
    verso:
      'Para suprir a falta de norma regulamentadora que torne inviável o exercício de direito ou liberdade constitucional.',
    fonte: 'CF/88, art. 5º, LXXI',
  },

  /* ---------- dc-classificacao-constituicoes ---------- */
  {
    id: 'dc-classificacao-constituicoes-f01',
    temaId: 'dc-classificacao-constituicoes',
    frente: 'Constituição escrita × não escrita: qual é o critério?',
    verso:
      'Forma. Escrita é codificada em documento; não escrita é formada por costumes, como a inglesa.',
  },
  {
    id: 'dc-classificacao-constituicoes-f02',
    temaId: 'dc-classificacao-constituicoes',
    frente: 'Constituição promulgada × outorgada: qual é a diferença?',
    verso:
      'Promulgada é elaborada por representantes do povo e aprovada por eles. Outorgada é imposta por quem detém o poder.',
  },
  {
    id: 'dc-classificacao-constituicoes-f03',
    temaId: 'dc-classificacao-constituicoes',
    frente: 'Constituição rígida, flexível e semirrígida: como se distinguem?',
    verso:
      'Rígida: alteração por procedimento mais difícil que o das leis. Flexível: mesmo procedimento das leis. Semirrígida: parte rígida e parte flexível.',
  },
  {
    id: 'dc-classificacao-constituicoes-f04',
    temaId: 'dc-classificacao-constituicoes',
    frente: 'Qual é a classificação da CF/88 quanto à estabilidade?',
    verso: 'Rígida. O art. 60 exige procedimento mais complexo que o da lei ordinária. Não é semirrígida.',
    fonte: 'CF/88, art. 60',
  },
  {
    id: 'dc-classificacao-constituicoes-f05',
    temaId: 'dc-classificacao-constituicoes',
    frente: 'Constituição material × formal: o que muda?',
    verso:
      'Material: contém matéria de natureza constitucional. Formal: é constitucional pelo procedimento especial de elaboração e alteração, qualquer que seja o conteúdo.',
  },
  {
    id: 'dc-classificacao-constituicoes-f06',
    temaId: 'dc-classificacao-constituicoes',
    frente: 'O que é uma constituição dirigente?',
    verso:
      'É a que traça programas, metas e diretrizes para a atuação estatal. A CF/88 é lembrada como dirigente, por seus objetivos e programas.',
    fonte: 'CF/88, art. 3º',
  },
];
