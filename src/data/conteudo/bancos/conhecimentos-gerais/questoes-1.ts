import type { QuestaoTreino } from '../../../types';

/**
 * Questões autorais de conhecimentos gerais sobre fatos estáveis (não são atualidades).
 * Criadas para equilibrar a letra do gabarito, que as questões reais deixaram concentrada na "D".
 */
export const QUESTOES_1: QuestaoTreino[] = [
  {
    id: 'cg-meio-ambiente-q01',
    temaId: 'cg-meio-ambiente',
    formato: 'multipla',
    estilo: 'fundatec',
    dificuldade: 1,
    enunciado: 'Qual é o maior bioma brasileiro em área, ocupando cerca de metade do território nacional?',
    alternativas: ['Caatinga.', 'Cerrado.', 'Amazônia.', 'Mata Atlântica.', 'Pampa.'],
    correta: 2,
    comentario:
      'A Amazônia é o maior bioma do país, com área de cerca de metade do território nacional, e ocupa parte dos estados do Norte e do Centro-Oeste. A Caatinga é exclusiva do Nordeste semiárido, o Cerrado é o segundo maior, e a Mata Atlântica e o Pampa têm área bem menor.',
  },
  {
    id: 'cg-mundo-q02',
    temaId: 'cg-mundo',
    formato: 'multipla',
    estilo: 'fundatec',
    dificuldade: 1,
    enunciado: 'Em qual cidade fica a sede das Nações Unidas (ONU)?',
    alternativas: ['Genebra.', 'Nova York.', 'Paris.', 'Bruxelas.', 'Londres.'],
    correta: 1,
    comentario:
      'A sede principal da ONU fica em Nova York, nos Estados Unidos. Genebra abriga o escritório europeu da organização, e não a sede. Paris, Bruxelas e Londres não sediam a ONU.',
  },
  {
    id: 'cg-politica-q03',
    temaId: 'cg-politica',
    formato: 'multipla',
    estilo: 'fundatec',
    dificuldade: 1,
    enunciado: 'Quantos são os Poderes da União, segundo a Constituição Federal de 1988?',
    alternativas: ['Três.', 'Dois.', 'Quatro.', 'Cinco.', 'Seis.'],
    correta: 0,
    comentario:
      'A Constituição organiza a União em três Poderes independentes e harmônicos entre si: Legislativo, Executivo e Judiciário (art. 2º). Os erros comuns são somar o Ministério Público ou o Tribunal de Contas, que são órgãos autônomos e não Poderes.',
    fundamento: 'CF/88, art. 2º',
  },
  {
    id: 'cg-economia-sociedade-q04',
    temaId: 'cg-economia-sociedade',
    formato: 'multipla',
    estilo: 'fundatec',
    dificuldade: 1,
    enunciado: 'Qual é a moeda oficial do Brasil?',
    alternativas: ['Peso.', 'Real.', 'Dólar.', 'Euro.', 'Sol.'],
    correta: 1,
    comentario:
      'A moeda oficial do Brasil é o real, instituído pela Lei 9.069/1995 no Plano Real. Peso, sol e euro são moedas de outros países, e o dólar é a moeda dos Estados Unidos.',
    fundamento: 'Lei 9.069/1995, art. 1º',
  },
  {
    id: 'cg-tecnologia-q05',
    temaId: 'cg-tecnologia',
    formato: 'multipla',
    estilo: 'fundatec',
    dificuldade: 1,
    enunciado: 'Qual é a unidade do Sistema Internacional de Medidas para frequência?',
    alternativas: ['Watt.', 'Joule.', 'Hertz.', 'Newton.', 'Pascal.'],
    correta: 2,
    comentario:
      'A frequência é medida em hertz (Hz), que equivale a um ciclo por segundo. Watt é unidade de potência, joule de energia, newton de força e pascal de pressão.',
  },
];
