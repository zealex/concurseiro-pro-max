import type { ResumoTema } from '../../../types';

const IEZZI_MATRIZES = 'IEZZI, G.; HAZZAN, S. Fundamentos de Matemática Elementar, v. 4: sequências, matrizes, determinantes, sistemas. 8. ed. São Paulo: Atual, 2013.';
const IEZZI_POLINOMIOS = 'IEZZI, G. et al. Fundamentos de Matemática Elementar, v. 6: complexos, polinômios e equações. São Paulo: Atual — referência geral.';
const ATUALIZADO = '2026-12-11';

/** Resumos das provas reais (matéria geral): temas novos e bloco "Como cai nas provas". */
export const RESUMOS_PROVA: ResumoTema[] = [
  {
    temaId: 'mat-matrizes',
    titulo: 'Matrizes: operações, determinante e sistemas lineares',
    resumo:
      'A banca cobra a igualdade de matrizes para montar equações, a lei de formação dos termos, o determinante de matriz 2×2 e a classificação de sistemas lineares.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Uma **matriz** é uma tabela de números com **m linhas** e **n colunas**, dita de ordem m × n. Cada termo é indicado por **aᵢⱼ**, em que i é a linha e j é a coluna: a₁₂ é o termo da 1ª linha com a 2ª coluna. Quando o enunciado dá a **lei de formação** (por exemplo, aᵢⱼ = i³ + 3j), basta substituir i e j em cada posição.\n\nDuas matrizes são **iguais** quando têm a mesma ordem e os termos de mesma posição são iguais. Essa regra é a mais cobrada: montar termo a termo uma equação com as incógnitas e resolver o sistema que sai dali. Matrizes de ordens diferentes nunca são iguais.\n\nNas operações, a **soma** e a **subtração** exigem a mesma ordem e são feitas termo a termo. A **multiplicação por um número** multiplica todos os termos. O **produto** de matrizes só existe quando o número de colunas da primeira é igual ao número de linhas da segunda, e o resultado tem as linhas da primeira e as colunas da segunda. Em geral, **A · B é diferente de B · A**.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Regra', 'Exemplo', 'Pegadinha'],
          linhas: [
            ['A = B exige mesma ordem e termos iguais', '[[3, x + y]] = [[3, 7]] → x + y = 7', 'Não basta um termo igual: todos precisam bater'],
            ['Soma só com a mesma ordem', '(2×2) + (2×2) é possível', '(2×2) + (2×3) não existe'],
            ['Escalar multiplica todos os termos', '2 · [[1, 3]] = [[2, 6]]', 'Multiplicar só um termo não vale'],
            ['Produto: (m×n) · (n×p) = (m×p)', '(2×3) · (3×1) = (2×1)', 'AB é diferente de BA em geral'],
            ['Determinante 2×2: ad − bc', 'det [[3, 2], [1, 4]] = 12 − 2 = 10', 'O segundo produto entra com sinal negativo'],
            ['Transposta troca linhas por colunas', 'A = [[1, 2]] → Aᵀ = [[1], [2]]', 'Trocar linhas por colunas não muda o determinante'],
          ],
        },
      },
      {
        tipo: 'formula',
        formula: 'det [[a, b], [c, d]] = a·d − b·c',
        legenda: 'Só existe para matriz quadrada. Matriz com determinante zero não tem inversa.',
      },
      {
        tipo: 'texto',
        texto:
          'Para **sistemas lineares**, a regra de Cramer resolve sistemas 2×2 quando o determinante **D** da matriz dos coeficientes é diferente de zero. Se D ≠ 0, o sistema tem **uma única solução** (SPD). Se D = 0, o sistema pode ter infinitas soluções (SPI) ou nenhuma (SI), e então é preciso escalonar, isto é, somar e subtrair equações até ver qual dos casos ocorre.',
      },
      {
        tipo: 'formula',
        formula: 'x = Dₓ / D,  y = D_y / D  (com D ≠ 0)',
        legenda: 'Dₓ é o determinante obtido trocando a coluna de x pelos termos independentes. D_y segue a mesma ideia com a coluna de y.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Igualdade de matrizes',
        enunciado:
          'Para que as matrizes A = [[3, x + y], [2, 5]] e B = [[3, 7], [x − y, 5]] sejam iguais, quais são os valores de x e y?',
        resolucao:
          'Termos de mesma posição devem ser iguais: x + y = 7 (linha 1, coluna 2) e x − y = 2 (linha 2, coluna 1). Somando as equações, 2x = 9, então x = 4,5. Substituindo, y = 2,5. Os demais termos já são iguais.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Determinante com lei de formação',
        enunciado: 'Qual é o determinante da matriz A = [aᵢⱼ], de ordem 2, tal que aᵢⱼ = i² + j?',
        resolucao:
          'a₁₁ = 1 + 1 = 2; a₁₂ = 1 + 2 = 3; a₂₁ = 4 + 1 = 5; a₂₂ = 4 + 2 = 6. Logo det A = 2 · 6 − 3 · 5 = 12 − 15 = −3.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Sistema com infinitas soluções',
        enunciado:
          'Considere o sistema: x + y + z = 5; 2x − 2y + 3z = 10; x − 3y + 2z = 5. Qual é a natureza das soluções?',
        resolucao:
          'Trocando a segunda equação por ela mesma menos duas vezes a primeira, obtém-se −4y + z = 0, ou seja, z = 4y. A terceira equação menos a primeira dá a mesma relação, −4y + z = 0. Com z = 4y, a primeira equação fica x = 5 − 5y. O sistema tem uma variável livre, portanto infinitas soluções (SPI).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: em **aᵢⱼ**, o primeiro índice é a linha; trocar os índices muda a resposta. Multiplicar uma matriz 2×2 por k multiplica o determinante por **k²**, não por k. Determinante da soma não é soma de determinantes: det(A + B) ≠ det A + det B. Determinante zero não significa que a matriz é nula.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** o tema aparece quase sempre em duas formas. A primeira é a **igualdade de matrizes**, em que a banca dá duas matrizes com incógnitas e pede os valores de x e y. Monta-se um sistema com os termos de mesma posição e resolve-se, sem fazer nenhuma operação com as matrizes. A segunda é o **determinante de matriz 2×2 com lei de formação**, aij dada por uma expressão em i e j. Aqui a pegadinha é trocar a linha pela coluna ao substituir os índices. Sistemas 3×3 aparecem na forma de classificação: a banca pergunta se o sistema é possível e determinado, possível e indeterminado ou impossível, sem pedir a solução. Nas provas analisadas, o tema aparece pouco, com quatro questões na amostra.',
      },
    ],
    fontes: [IEZZI_MATRIZES],
    atualizadoEm: ATUALIZADO,
  },
  {
    temaId: 'mat-polinomios',
    titulo: 'Polinômios: operações, raízes e teorema do resto',
    resumo:
      'A banca cobra o valor de k que torna um polinômio divisível por (x − a), o resto da divisão sem fazer a divisão toda e os produtos notáveis de cubos usados para simplificar frações algébricas.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Um **polinômio** P(x) é uma soma de termos aₙxⁿ + … + a₁x + a₀. O **grau** é o maior expoente com coeficiente diferente de zero. O **valor numérico** de P para x = a é obtido substituindo x por a.\n\nO **teorema do resto** é a ferramenta central do tema. Quando P(x) é dividido por (x − a), o **resto** é o número P(a), sem que seja preciso fazer a divisão completa. Daí sai a regra de **divisibilidade**: P(x) é divisível por (x − a) quando **P(a) = 0**.\n\nNos produtos notáveis, a banca usa muito a **diferença de cubos** e o **cubo da soma**, para fatorar expressões e simplificar frações algébricas.',
      },
      {
        tipo: 'formula',
        formula: 'P(x) = (x − a) · Q(x) + R  ⇒  R = P(a)',
        legenda: 'Teorema do resto. Divisível por (x − a) ⇔ P(a) = 0.',
      },
      {
        tipo: 'formula',
        formula: 'a³ − b³ = (a − b)(a² + ab + b²)     (a + b)³ = a³ + 3a²b + 3ab² + b³',
        legenda: 'Na soma de cubos, a³ + b³ = (a + b)(a² − ab + b²). Não confunda com (a + b)³.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Caso', 'Como resolver', 'Pegadinha'],
          linhas: [
            ['Resto da divisão por (x − a)', 'Calcule P(a)', 'Não é o quociente: o teorema dá só o resto'],
            ['Resto da divisão por (x + a)', 'Calcule P(−a), pois x + a = x − (−a)', 'Trocar o sinal de a é o erro mais comum'],
            ['k para divisibilidade por (x − a)', 'Faça P(a) = 0 e isole k', 'Use x = a, não x = −a'],
            ['Diferença de cubos', 'x³ − 27 = (x − 3)(x² + 3x + 9)', 'Não confunda com a soma: a³ + b³ = (a + b)(a² − ab + b²)'],
            ['Cubo da soma', '(x + 2)³ tem termo independente 2³ = 8', '(a + b)³ ≠ a³ + b³'],
            ['Fração algébrica', '(x³ − 27)/(x − 3) = x² + 3x + 9', 'Só se cancela fator, nunca termo somado'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Divisibilidade e valor de k',
        enunciado: 'Qual deve ser o valor de k para que P(x) = 2x³ − x² + 4x + k seja divisível por x − 3?',
        resolucao:
          'Divisível por (x − 3) exige P(3) = 0. P(3) = 2 · 27 − 9 + 12 + k = 54 − 9 + 12 + k = 57 + k. Logo k = −57.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Resto com divisor de grau 1',
        enunciado: 'Qual é o resto da divisão de P(x) = x⁴ − 3x² + 2x − 1 por x + 2?',
        resolucao:
          'O divisor x + 2 equivale a x − (−2). Logo R = P(−2) = 16 − 12 − 4 − 1 = −1.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Simplificação',
        enunciado: 'Simplifique (x³ − 27) / (x − 3), para x ≠ 3.',
        resolucao:
          'Pela diferença de cubos, x³ − 27 = (x − 3)(x² + 3x + 9). Cancelando o fator (x − 3), o resultado é x² + 3x + 9.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: o teorema do resto dá o **resto**, não o quociente. Ao usar o divisor (x + a), use **−a** no lugar de x. Em (a + b)², o termo do meio é 2ab, e em (a + b)³ aparecem 3a²b e 3ab², não apenas a³ + b³. Não se cancela termo que está somado no numerador ou no denominador.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a banca cobra polinômios de forma muito direta. O padrão mais comum é o **valor de k** para que P(x) seja divisível por (x − a): basta fazer P(a) = 0 e isolar k. Também cai o **resto** da divisão por um divisor de grau 1, em que a questão pede P(a) sem fazer a divisão. Por fim, aparecem **fatorações e simplificações** de expressões algébricas, usando diferença de cubos e o quadrado ou o cubo de uma soma. Na amostra analisada, o erro mais frequente é o sinal: com divisor (x − 2) usa-se x = 2, e com divisor (x + 2) usa-se x = −2. Nas provas analisadas, o tema tem cinco questões, então a amostra é pequena.',
      },
    ],
    fontes: [IEZZI_POLINOMIOS],
    atualizadoEm: ATUALIZADO,
  },
];
