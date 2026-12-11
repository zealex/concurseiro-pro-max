import type { Flashcard } from '../../../types';

/** Flashcards complementares do que caiu nas provas reais (matéria geral). */
export const FLASHCARDS_PROVA: Flashcard[] = [
  {
    id: 'inf-banco-dados-f01',
    temaId: 'inf-banco-dados',
    frente: 'O que é uma chave primária?',
    verso: 'A coluna (ou conjunto de colunas) que identifica de forma única cada linha de uma tabela. Não aceita valores duplicados.',
    fonte: 'Microsoft Support, Database design basics',
  },
  {
    id: 'inf-banco-dados-f02',
    temaId: 'inf-banco-dados',
    frente: 'O que é uma chave estrangeira?',
    verso: 'Coluna de uma tabela que referencia a chave primária de outra tabela.',
    fonte: 'Microsoft Support, Database design basics',
  },
  {
    id: 'inf-banco-dados-f03',
    temaId: 'inf-banco-dados',
    frente: 'Em um relacionamento um para muitos, para onde vai a chave primária do lado “um”?',
    verso: 'É copiada para a tabela do lado “muitos”, onde passa a ser chave estrangeira.',
    fonte: 'Microsoft Support, Database design basics',
  },
  {
    id: 'inf-banco-dados-f04',
    temaId: 'inf-banco-dados',
    frente: 'Como se modela um relacionamento muitos para muitos?',
    verso: 'Com uma terceira tabela, chamada de tabela de junção, que o divide em dois relacionamentos um para muitos.',
    fonte: 'Microsoft Support, Database design basics',
  },
  {
    id: 'inf-banco-dados-f05',
    temaId: 'inf-banco-dados',
    frente: 'Por que evitar dados duplicados em um banco de dados?',
    verso: 'Porque desperdiçam espaço e aumentam a probabilidade de erros e inconsistências.',
    fonte: 'Microsoft Support, Database design basics',
  },
  {
    id: 'inf-banco-dados-f06',
    temaId: 'inf-banco-dados',
    frente: 'Como se organiza um assunto (por exemplo, pedidos) em um banco de dados?',
    verso: 'Em uma tabela própria, com linhas (registros) e colunas (campos). Cada assunto costuma ter sua tabela.',
    fonte: 'Microsoft Support, Database design basics',
  },
];
