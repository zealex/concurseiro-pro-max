import type { QuestaoTreino } from '../../../types';

/** Questões reais de provas de concurso (gabarito definitivo). Gerado por scripts/provas-medicina/emitir.ts — edite a transcrição, não este arquivo. */
export const QUESTOES_PROVA_01: QuestaoTreino[] = [
  {
    id: 'rl-equivalencias-qprova-0001',
    temaId: 'rl-equivalencias',
    formato: 'multipla',
    estilo: 'furb',
    dificuldade: 1,
    enunciado: 'Considere a seguinte afirmação: “Maria vai ao parque ou Maria vai ao cinema”. A negação dessa afirmação indica que:',
    alternativas: [
      'Maria não vai ao parque ou Maria não vai ao cinema.',
      'Maria vai ao parque e não vai ao cinema.',
      'Maria não vai ao parque e vai ao cinema.',
      'Maria ou vai no parque ou vai ao cinema.',
      'Maria não vai ao parque e Maria não vai ao cinema.',
    ],
    correta: 4,
    comentario: 'Pela lei de De Morgan, ~(p ∨ q) ≡ ~p ∧ ~q: nega-se cada parte e troca-se o "ou" pelo "e". Fica "Maria não vai ao parque e Maria não vai ao cinema". A alternativa A nega as partes mas mantém o "ou", que é o erro clássico.',
    origem: { banca: 'FURB', orgao: 'Prefeitura de Gaspar/SC', cargo: 'Médico do Trabalho', ano: 2020, numero: 19 },
  },
  {
    id: 'rl-equivalencias-qprova-0002',
    temaId: 'rl-equivalencias',
    formato: 'multipla',
    estilo: 'fgv',
    dificuldade: 2,
    enunciado: 'Considere a proposição P dada por:\n“Pelo menos um livro da minha biblioteca é sobre Matemática e nenhum dos discos da minha discoteca é importado.”\nAssinale a opção que contém a negação de P.',
    alternativas: [
      'Pelo menos um livro da minha biblioteca não é sobre Matemática e algum disco da minha discoteca é importado.',
      'Pelo menos um livro da minha biblioteca não é sobre Matemática ou algum disco da minha discoteca é importado.',
      'Pelo menos um livro da minha biblioteca não é sobre Matemática e todos os discos da minha discoteca são importados.',
      'Nenhum livro da minha biblioteca é sobre Matemática ou algum disco da minha discoteca é importado.',
      'Nenhum livro da minha biblioteca é sobre Matemática e algum disco da minha discoteca é importado.',
    ],
    correta: 3,
    comentario: 'P é uma conjunção, e pela lei de De Morgan ~(p ∧ q) ≡ ~p ∨ ~q. A negação de "pelo menos um livro é sobre Matemática" é "nenhum livro é sobre Matemática"; a de "nenhum disco é importado" é "algum disco é importado". Juntando com "ou", fica a D. A e B negam mal o primeiro quantificador, C troca "algum" por "todos" e E mantém o "e".',
    origem: { banca: 'FGV', orgao: 'Ministério Público do Estado do Espírito Santo', cargo: 'Agente Especializado – Médico do Trabalho', ano: 2026, numero: 15 },
  },
];
