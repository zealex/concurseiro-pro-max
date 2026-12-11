import type { Flashcard } from '../../../types';

/** Flashcards complementares do que caiu nas provas reais (matéria geral). */
export const FLASHCARDS_PROVA: Flashcard[] = [
  /* ---------- Interpretação ---------- */
  {
    id: 'lp-interpretacao-f07',
    temaId: 'lp-interpretacao',
    frente: 'O que é generalização indevida num item de interpretação?',
    verso: 'Transformar o que o texto diz sobre alguns casos, ou sobre um caso, em afirmação sobre todos. Palavras como “todos”, “sempre” e “nenhum” costumam denunciar o erro.',
  },
  {
    id: 'lp-interpretacao-f08',
    temaId: 'lp-interpretacao',
    frente: 'O que é inversão de causa e consequência?',
    verso: 'Trocar a causa pelo efeito, ou o contrário. Os termos continuam os do texto, mas a relação lógica muda, e o item fica errado.',
  },
  {
    id: 'lp-interpretacao-f09',
    temaId: 'lp-interpretacao',
    frente: 'Um fato verdadeiro fora do texto torna o item correto?',
    verso: 'Não. A resposta precisa estar no texto ou ser inferência direta dele. Conhecimento de mundo não basta para validar a alternativa.',
  },
  {
    id: 'lp-interpretacao-f10',
    temaId: 'lp-interpretacao',
    frente: 'Por que uma paráfrase fiel costuma estar certa?',
    verso: 'Porque reproduz a informação do texto com outras palavras, sem acrescentar nem reduzir. Compare o sentido, não a semelhança das palavras.',
  },

  /* ---------- Tipologia ---------- */
  {
    id: 'lp-tipologia-f07',
    temaId: 'lp-tipologia',
    frente: 'Qual é o tipo predominante de um texto que mistura narração e descrição?',
    verso: 'O que aparece com mais frequência e define a finalidade do trecho. Os demais tipos são secundários, e não invalidam a predominância.',
  },
  {
    id: 'lp-tipologia-f08',
    temaId: 'lp-tipologia',
    frente: 'Por que “exclusivamente descritivo” costuma ser item errado?',
    verso: 'Porque quase todo texto combina tipos. A banca usa “predominante” para aceitar a mistura; a exclusividade raramente se sustenta.',
  },
  {
    id: 'lp-tipologia-f09',
    temaId: 'lp-tipologia',
    frente: 'Quais são as marcas do texto narrativo?',
    verso: 'Sequência de ações, personagens, tempo e espaço, com verbos de ação no pretérito. Ex.: “Chegou, sentou e pediu um café.”',
  },
  {
    id: 'lp-tipologia-f10',
    temaId: 'lp-tipologia',
    frente: 'Como o tempo verbal ajuda a identificar o tipo textual?',
    verso: 'Pretérito e sucessão de ações sugerem narração; presente atemporal e verbos de estado sugerem exposição ou descrição; imperativo e infinitivo sugerem injunção.',
  },

  /* ---------- Coesão ---------- */
  {
    id: 'lp-coesao-f09',
    temaId: 'lp-coesao',
    frente: '“No entanto” e “todavia”: qual é o valor?',
    verso: 'Oposição, como o “mas”. Trocar por um conector de adição (“e”) ou de conclusão altera a relação entre as ideias.',
  },
  {
    id: 'lp-coesao-f10',
    temaId: 'lp-coesao',
    frente: 'Trocar um conector por outro de sentido diferente mantém a coerência?',
    verso: 'Em geral, não. Se o novo conector muda a relação (oposição por causa, conclusão por explicação), o texto perde coerência, mesmo que a frase seja gramatical.',
  },

  /* ---------- Registros ---------- */
  {
    id: 'lp-registros-f09',
    temaId: 'lp-registros',
    frente: '“Pra”, “né” e “a gente” são erros de português?',
    verso: 'Não necessariamente. São marcas da linguagem informal ou coloquial. Há erro quando a marca contraria a norma exigida pelo contexto, como num texto oficial.',
  },
  {
    id: 'lp-registros-f10',
    temaId: 'lp-registros',
    frente: 'Trocar uma expressão coloquial por uma forma padrão aumenta a formalidade?',
    verso: 'Sim, desde que o sentido e a concordância se mantenham. A troca só é correta se preservar a informação e a construção do trecho.',
  },

  /* ---------- Classes e formação ---------- */
  {
    id: 'lp-classes-f09',
    temaId: 'lp-classes',
    frente: 'Quando “muito” é advérbio?',
    verso: 'Quando modifica verbo, adjetivo ou outro advérbio (“estudou muito”, “muito cansado”). Quando acompanha um substantivo (“muito trabalho”), é pronome indefinido.',
  },
  {
    id: 'lp-classes-f10',
    temaId: 'lp-classes',
    frente: 'O que é derivação regressiva?',
    verso: 'Formação de palavra pela retirada da terminação de outra, como “pesquisa” a partir de “pesquisar”. A palavra nova é o radical do verbo, sem a terminação.',
  },

  /* ---------- Pronomes ---------- */
  {
    id: 'lp-pronome-f10',
    temaId: 'lp-pronome',
    frente: 'Com quem concordam “seu” e “sua”?',
    verso: 'Com a coisa possuída, e não com o possuidor: “sua casa”, “seus livros”. Por isso a forma, sozinha, não indica quem é o possuidor; o referente vem do contexto.',
  },

  /* ---------- Termos da oração ---------- */
  {
    id: 'lp-termos-oracao-f08',
    temaId: 'lp-termos-oracao',
    frente: 'Como diferenciar sujeito oculto de sujeito indeterminado?',
    verso: 'O oculto existe e pode ser recuperado do contexto (“Chegamos cedo”: o sujeito, “nós”, está subentendido). No indeterminado, não há sujeito identificável, e o verbo fica na terceira pessoa do plural ou com “se”.',
  },
  {
    id: 'lp-termos-oracao-f09',
    temaId: 'lp-termos-oracao',
    frente: 'O que é objeto indireto?',
    verso: 'Complemento de verbo transitivo indireto, ligado por preposição, que responde a quem ou a quê: “Obedeço às regras”, “Gostei do filme”.',
  },
  {
    id: 'lp-termos-oracao-f10',
    temaId: 'lp-termos-oracao',
    frente: 'Quando um termo é predicativo do sujeito?',
    verso: 'Quando caracteriza o sujeito ou expressa seu estado, por verbo de ligação (“O dia está frio”) ou por verbo de ação com termo que caracteriza o sujeito (“Ele chegou cansado”).',
  },

  /* ---------- Período composto ---------- */
  {
    id: 'lp-periodo-composto-f09',
    temaId: 'lp-periodo-composto',
    frente: 'O “e” é sempre aditivo?',
    verso: 'Não. Pode ter valor adversativo (“Estudou muito e não passou”) ou causal. O valor depende do sentido do período, não só da forma da conjunção.',
  },
  {
    id: 'lp-periodo-composto-f10',
    temaId: 'lp-periodo-composto',
    frente: 'Oração reduzida de gerúndio: qual valor costuma ter?',
    verso: 'Conforme o contexto, pode indicar tempo, causa, condição ou modo (“Saindo cedo, chegou a tempo”). A banca cobra a oração desenvolvida equivalente, que deve manter o sentido.',
  },

  /* ---------- Colocação pronominal ---------- */
  {
    id: 'lp-colocacao-f09',
    temaId: 'lp-colocacao',
    frente: 'O que é ênclise?',
    verso: 'Colocação do pronome oblíquo depois do verbo, ligado a ele por hífen: “Vejo-o”, “Dê-me”. Ocorre quando não há palavra atrativa antes do verbo.',
  },
  {
    id: 'lp-colocacao-f10',
    temaId: 'lp-colocacao',
    frente: 'O que é próclise?',
    verso: 'Colocação do pronome oblíquo antes do verbo: “Não me disseram”, “Espero que ele se explique”. Ocorre com palavras atrativas, como negações, pronomes relativos e conjunções subordinativas.',
  },

  /* ---------- Que, se, como ---------- */
  {
    id: 'lp-que-se-como-f10',
    temaId: 'lp-que-se-como',
    frente: 'Quando o “se” é pronome reflexivo?',
    verso: 'Quando o sujeito pratica e sofre a ação (“Ele se barbeia”) ou quando o verbo é pronominal (“Eles se queixam”). O pronome funciona como complemento do verbo.',
  },

  /* ---------- Reescrita ---------- */
  {
    id: 'lp-reescrita-f07',
    temaId: 'lp-reescrita',
    frente: 'Ao reescrever, a posição de um advérbio pode mudar o sentido?',
    verso: 'Sim. “Só ele viu o erro” e “Ele viu só o erro” têm sentidos diferentes. Antes de aceitar a reescrita, compare a informação, não apenas a gramática.',
  },
  {
    id: 'lp-reescrita-f08',
    temaId: 'lp-reescrita',
    frente: 'Antecipar um termo exige algum ajuste?',
    verso: 'Em geral sim: o termo deslocado costuma pedir pronome e vírgula. Ex.: “Os empregados, eu os despedi ontem”, em que o pronome oblíquo retoma o termo deslocado.',
  },
  {
    id: 'lp-reescrita-f09',
    temaId: 'lp-reescrita',
    frente: 'Um sinônimo preserva a reescrita quando?',
    verso: 'Quando mantém o valor da relação lógica e da construção. Trocar uma conjunção por outra de sentido diferente (causal por concessiva, por exemplo) altera o texto, mesmo sendo gramatical.',
  },
  {
    id: 'lp-reescrita-f10',
    temaId: 'lp-reescrita',
    frente: 'Por que manter a pontuação importa na reescrita?',
    verso: 'Porque vírgulas e travessões isolam termos e definem a leitura. Tirar uma vírgula pode separar sujeito e verbo ou transformar uma oração explicativa em restritiva.',
  },

  /* ---------- Vícios de linguagem ---------- */
  {
    id: 'lp-vicios-linguagem-f01',
    temaId: 'lp-vicios-linguagem',
    frente: 'O que é barbarismo?',
    verso: 'Desvio de uma palavra isolada: grafia, pronúncia, flexão ou formação. Ex.: “eu fazi a prova” (correto: “fiz”).',
  },
  {
    id: 'lp-vicios-linguagem-f02',
    temaId: 'lp-vicios-linguagem',
    frente: 'O que é solecismo?',
    verso: 'Erro na construção da frase: concordância, regência ou colocação pronominal. Ex.: “haviam muitos alunos” (correto: “havia”).',
  },
  {
    id: 'lp-vicios-linguagem-f03',
    temaId: 'lp-vicios-linguagem',
    frente: 'O que é pleonasmo vicioso?',
    verso: 'Repetição de ideia já expressa, sem efeito expressivo. Ex.: “subir para cima” (correto: “subir”). Usado para ênfase, é recurso estilístico, não vício.',
  },
  {
    id: 'lp-vicios-linguagem-f04',
    temaId: 'lp-vicios-linguagem',
    frente: 'O que é cacofonia?',
    verso: 'Som desagradável ou cômico pela junção de sílabas de palavras vizinhas. Corrige-se reordenando a frase ou trocando uma das palavras.',
  },
  {
    id: 'lp-vicios-linguagem-f05',
    temaId: 'lp-vicios-linguagem',
    frente: 'O que é ambiguidade?',
    verso: 'Duplo sentido não intencional, por construção ou referente pouco claro. A correção deixa explícito quem ou o que é retomado: “Maria encontrou a própria irmã”.',
  },
  {
    id: 'lp-vicios-linguagem-f06',
    temaId: 'lp-vicios-linguagem',
    frente: 'O que é preciosismo?',
    verso: 'Vocabulário rebuscado que atrapalha a clareza. Ex.: “evadiu-se do recinto” (melhor: “saiu do local”). Mesmo correto, prejudica a comunicação.',
  },

  /* ---------- Funções da linguagem ---------- */
  {
    id: 'lp-funcoes-linguagem-f01',
    temaId: 'lp-funcoes-linguagem',
    frente: 'Quais são as seis funções da linguagem de Jakobson?',
    verso: 'Referencial, emotiva, conativa, fática, metalinguística e poética. Cada uma destaca um elemento: referente, emissor, receptor, canal, código e mensagem.',
  },
  {
    id: 'lp-funcoes-linguagem-f02',
    temaId: 'lp-funcoes-linguagem',
    frente: 'Qual é o elemento em destaque na função emotiva?',
    verso: 'O emissor. Marcas: primeira pessoa, interjeições, exclamações e expressão de sentimento.',
  },
  {
    id: 'lp-funcoes-linguagem-f03',
    temaId: 'lp-funcoes-linguagem',
    frente: 'Qual é o elemento em destaque na função conativa?',
    verso: 'O receptor. Marcas: segunda pessoa, imperativo, vocativo e tentativa de convencer ou orientar, como em campanhas de consumo consciente.',
  },
  {
    id: 'lp-funcoes-linguagem-f04',
    temaId: 'lp-funcoes-linguagem',
    frente: 'Quando a função é metalinguística?',
    verso: 'Quando o código fala de si mesmo: o texto explica a língua, um termo ou um gênero, como numa definição de dicionário ou numa gramática.',
  },
  {
    id: 'lp-funcoes-linguagem-f05',
    temaId: 'lp-funcoes-linguagem',
    frente: 'Qual é o elemento em destaque na função poética?',
    verso: 'A própria mensagem, na sua forma: rima, ritmo, figuras e plurissignificação. Predomina em poemas e canções, mas também aparece em publicidade.',
  },
  {
    id: 'lp-funcoes-linguagem-f06',
    temaId: 'lp-funcoes-linguagem',
    frente: 'O que caracteriza a função fática?',
    verso: 'O canal: manter ou testar o contato com o interlocutor. Ex.: “Alô, você está me ouvindo?” ou “Tudo bem por aí?”.',
  },
];
