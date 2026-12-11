import type { ResumoTema } from '../../../types';

const PESTANA_C04 = 'PESTANA, Fernando. A Gramática para Concursos Públicos. 5. ed. Rio de Janeiro: Método, 2023 (cap. 4).';
const PESTANA_C32 = 'PESTANA, Fernando. A Gramática para Concursos Públicos. 5. ed. Rio de Janeiro: Método, 2023 (cap. 32).';
const PESTANA_33 = 'PESTANA, Fernando. A Gramática para Concursos Públicos. 5. ed. Rio de Janeiro: Método, 2023 (cap. 33).';
const HOJE = '2026-12-11';

/** Resumos das provas reais (matéria geral): temas novos e bloco "Como cai nas provas". */
export const RESUMOS_PROVA: ResumoTema[] = [
  {
    temaId: 'lp-vicios-linguagem',
    titulo: 'Vícios de linguagem',
    resumo:
      'A banca cobra o nome do vício, o nível da língua em que ele ocorre e a correção da frase que o apresenta. Vício vem de descuido ou desconhecimento; figura de linguagem é escolha intencional.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Vícios de linguagem** são desvios em relação à norma culta que acontecem por **descuido** ou por **desconhecimento**. Não se confundem com as **figuras de linguagem**, que são escolhas deliberadas do autor para produzir efeito. Quando alguém escreve “subir para cima” sem perceber a repetição, há vício; quando um poeta repete uma ideia para dar ênfase, há recurso estilístico.\n\nA classificação costuma seguir o **nível da língua** em que o desvio ocorre. No nível **fonético** estão a cacofonia (som desagradável ou cômico na junção de sílabas) e o hiato (encontro de vogais iguais em palavras vizinhas). No **morfológico**, o barbarismo, que desvia a forma de uma palavra isolada. No **sintático**, o solecismo, que erra na construção da frase: concordância, regência ou colocação pronominal. No **semântico**, a ambiguidade, o pleonasmo e o preciosismo, que afetam o sentido.\n\nEm prova, a pergunta típica é “qual vício está presente” ou “qual frase está isenta de vício”. Saber o nome exato faz diferença, porque a banca separa barbarismo (palavra errada) de solecismo (construção errada) e de ambiguidade (sentido duplo).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Principais vícios, com exemplo e correção',
          colunas: ['Vício', 'O que é', 'Exemplo e correção'],
          linhas: [
            ['Barbarismo', 'Desvio em uma palavra isolada: grafia, pronúncia, flexão ou formação', '“Eu fazi a prova.” Correção: “Eu fiz a prova.”'],
            ['Solecismo', 'Erro na construção da frase: concordância, regência ou colocação', '“Haviam muitos candidatos.” Correção: “Havia muitos candidatos.”'],
            ['Ambiguidade (anfibologia)', 'Duplo sentido não intencional, por construção ou referente pouco claro', '“O professor avisou o aluno que ele seria reprovado.” Correção: “O professor avisou o aluno de que este seria reprovado.”'],
            ['Pleonasmo vicioso', 'Repetição de ideia já expressa, sem função expressiva', '“Subir para cima.” Correção: “Subir.”'],
            ['Preciosismo', 'Vocabulário rebuscado que atrapalha a clareza', '“O cidadão evadiu-se do recinto.” Correção: “A pessoa saiu do local.”'],
            ['Plebeísmo', 'Gíria ou expressão popular em contexto formal', '“Deu ruim a negociação.” Correção: “A negociação fracassou.”'],
            ['Arcaísmo', 'Palavra ou construção fora de uso na norma atual', '“Destarte, concluo o relatório.” Correção: “Assim, concluo o relatório.”'],
            ['Estrangeirismo', 'Palavra estrangeira quando já existe equivalente em português', '“Ele deletou o arquivo.” Correção: “Ele excluiu o arquivo.”'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Resolvido — vício de concordância ou de palavra?',
        enunciado:
          'Analise a frase: “Haviam muitas dúvidas sobre o contrato, e o advogado as esclareceu a todos.” Qual vício ela apresenta?',
        resolucao:
          'O vício é um **solecismo de concordância**, e não um barbarismo: a palavra “haviam” está bem formada, mas a construção está errada. Como “haver”, no sentido de existir, é impessoal, fica sempre na terceira pessoa do singular: “Havia muitas dúvidas”. A frase não tem ambiguidade nem pleonasmo, e a correção é apenas a troca do verbo.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Resolvido — o pronome que gera ambiguidade',
        enunciado:
          'Na frase “Maria encontrou a irmã dela, que chorou muito”, não se sabe quem chorou. Qual vício justifica a dúvida, e como corrigir?',
        resolucao:
          'O vício é a **ambiguidade**: “que” pode retomar “irmã” ou “Maria”, e “dela” pode indicar outra pessoa. A correção deixa explícito o referente, como em “Maria encontrou a própria irmã, que chorou muito”, ou separa as ideias em duas frases. Trocar a palavra por um sinônimo não elimina a ambiguidade; a correção precisa esclarecer quem é o referente.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Vício não é figura.** O pleonasmo usado para ênfase, como em “vi com os meus próprios olhos”, é recurso estilístico e não erro. A redundância sem função expressiva é vício. Na prova, o enunciado costuma pedir a classificação pelo nome do vício, e não pelo efeito que ele produz no texto.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Barbarismo e solecismo se confundem.** Se a palavra está escrita ou flexionada de forma errada, é barbarismo; se as palavras estão certas, mas a construção da frase viola a regência, a concordância ou a colocação pronominal, é solecismo. Analise primeiro a palavra isolada e depois a frase.',
      },
    ],
    fontes: [PESTANA_C04, PESTANA_C32],
    atualizadoEm: HOJE,
  },
  {
    temaId: 'lp-funcoes-linguagem',
    titulo: 'Funções da linguagem',
    resumo:
      'A banca cobra a função predominante de um texto, identificada pelo elemento da comunicação que o texto mais destaca, e as seis funções de Jakobson, que aparecem em anúncios, canções, discursos e textos de divulgação.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Todo ato de comunicação tem seis elementos: **emissor** (quem fala), **receptor** (quem recebe), **mensagem** (o que é dito), **código** (a língua usada), **canal** (o meio, como papel, tela ou voz) e **referente** (o assunto de que se fala). Cada função da linguagem corresponde ao elemento que o texto mais destaca. Por isso a função não é uma propriedade de palavras isoladas: ela depende da intenção e do foco do texto.\n\nUm mesmo texto costuma ter várias funções, mas uma delas domina. Para descobri-la, pergunte: a quem o texto se dirige? De quem ele fala? Quer informar, persuadir, expressar emoção, explicar a própria língua ou chamar a atenção para a forma? As respostas apontam para a função predominante.\n\nA função **fática** serve para manter ou testar o contato, como em “Alô, você está me ouvindo?”. Ela aparece sobretudo em diálogos e em mensagens de saudação.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'As seis funções, seu elemento e suas marcas',
          colunas: ['Função', 'Elemento em destaque', 'Marca típica', 'Exemplo novo'],
          linhas: [
            ['Referencial (denotativa)', 'Referente', 'Terceira pessoa, frases declarativas, linguagem objetiva', '“A reunião começa às 9h, na sala 3.”'],
            ['Emotiva (expressiva)', 'Emissor', 'Primeira pessoa, interjeições, exclamações, subjetividade', '“Que alegria rever você!”'],
            ['Conativa (apelativa)', 'Receptor', 'Segunda pessoa, imperativo, vocativo, tentativa de convencer ou orientar', '“Escove os dentes antes de dormir.”'],
            ['Metalinguística', 'Código', 'O texto explica a própria língua ou um termo dela', '“Ditongo é a união de vogal e semivogal na mesma sílaba.”'],
            ['Poética', 'Mensagem', 'Forma em destaque: rima, ritmo, figuras, plurissignificação', '“Cantarolo a tarde inteira, sem pressa de chegar.”'],
            ['Fática', 'Canal', 'Verificação ou manutenção do contato', '“Alô, está me ouvindo?”'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Resolvido — função predominante num anúncio',
        enunciado:
          'Texto: “Não deixe a dengue entrar na sua casa: elimine a água parada e informe os vizinhos.” Qual função da linguagem predomina?',
        resolucao:
          'A **conativa**. O elemento em destaque é o **receptor**, o leitor a quem o texto se dirige: os verbos estão no imperativo (“elimine”, “informe”) e o texto busca orientar um comportamento. Embora o texto trate de um fato, a informação serve para convencer o leitor a agir, e não para apenas descrever a situação, o que afastaria a função referencial.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Presença não é predominância.** Um texto pode ter uma frase em primeira pessoa ou um termo técnico sem que essas marcas definam a função. A banca pede a predominante, e para identificá-la é preciso olhar o conjunto e o propósito do texto, não um elemento isolado.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a amostra é pequena (seis questões), mas o padrão é consistente. A banca apresenta um texto, um anúncio, uma canção ou um trecho de discurso e pergunta qual função predomina, ou analisa afirmações sobre a função e sobre a relação entre elas. A pista está no elemento em destaque: o emissor (emotiva), o receptor (conativa, quando o texto tenta convencer ou orientar), a própria mensagem (poética, em canções e poemas) e o código (metalinguística, quando o texto explica uma palavra ou a língua). Um texto costuma ter várias funções; a questão pede a predominante. Não escolha a função só porque ela aparece no texto.',
      },
    ],
    fontes: [PESTANA_33],
    atualizadoEm: HOJE,
  },
];
