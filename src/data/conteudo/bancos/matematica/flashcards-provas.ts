import type { Flashcard } from '../../../types';

/** Flashcards complementares do que caiu nas provas reais (matéria geral). */
export const FLASHCARDS_PROVA: Flashcard[] = [
  /* ---------- mat-operacoes ---------- */
  {
    id: 'mat-operacoes-f08',
    temaId: 'mat-operacoes',
    frente: 'Em 8 + 2 × 3², qual operação vem primeiro?',
    verso: 'A potência: 3² = 9; depois 2 × 9 = 18; por fim 8 + 18 = 26.',
  },
  {
    id: 'mat-operacoes-f09',
    temaId: 'mat-operacoes',
    frente: 'Como dividir frações?',
    verso: 'Multiplique a primeira pelo inverso da segunda. Ex.: (2/3) ÷ (4/5) = (2/3) × (5/4) = 10/12 = 5/6.',
  },
  {
    id: 'mat-operacoes-f10',
    temaId: 'mat-operacoes',
    frente: 'Critério de divisibilidade por 4',
    verso: 'Os dois últimos algarismos formam número divisível por 4. Ex.: 1.316 é divisível por 4, pois 16 é.',
  },
  /* ---------- mat-regra-tres ---------- */
  {
    id: 'mat-regra-tres-f06',
    temaId: 'mat-regra-tres',
    frente: 'Três trabalhadores fazem um serviço em 12 dias. Em quantos dias 6 fazem o mesmo serviço, no mesmo ritmo?',
    verso: 'Grandezas inversas: 3 × 12 = 36 = 6 × x, logo x = 6 dias.',
  },
  /* ---------- mat-porcentagem ---------- */
  {
    id: 'mat-porcentagem-f07',
    temaId: 'mat-porcentagem',
    frente: 'Descontos sucessivos de 15% e 5%: qual o fator multiplicativo total?',
    verso: '0,85 × 0,95 = 0,8075, ou seja, 80,75% do preço original. O desconto total é de 19,25%, não 20%.',
  },
  {
    id: 'mat-porcentagem-f08',
    temaId: 'mat-porcentagem',
    frente: 'Quanto é 35% de 480?',
    verso: '168. Atalho: 10% = 48; 30% = 144; 5% = 24; 144 + 24 = 168.',
  },
  {
    id: 'mat-porcentagem-f09',
    temaId: 'mat-porcentagem',
    frente: 'Um valor de R$ 250,00 sofre aumento de 8%. Qual o novo valor?',
    verso: 'R$ 270,00, pois 250 × 1,08 = 270.',
  },
  {
    id: 'mat-porcentagem-f10',
    temaId: 'mat-porcentagem',
    frente: 'Em uma diluição, o que permanece constante?',
    verso: 'A quantidade de soluto. Ex.: 1.000 mL a 30% têm 300 mL de álcool. Para 20%, o total vira 1.500 mL: adicione 500 mL de água.',
  },
  /* ---------- mat-equacoes ---------- */
  {
    id: 'mat-equacoes-f06',
    temaId: 'mat-equacoes',
    frente: 'Idades "daqui a X anos": quanto a soma das idades cresce?',
    verso: 'X para cada pessoa. Com duas pessoas, a soma aumenta 2X; com três, 3X.',
  },
  {
    id: 'mat-equacoes-f07',
    temaId: 'mat-equacoes',
    frente: 'Sistema x + y = 10 e x − y = 4: qual o primeiro passo e o resultado?',
    verso: 'Somar as equações elimina y: 2x = 14, x = 7. Substituindo, y = 3.',
  },
  {
    id: 'mat-equacoes-f08',
    temaId: 'mat-equacoes',
    frente: 'Lúcia tem L e dá a Patrícia um quarto do que a própria Lúcia tem. Com quanto Lúcia fica?',
    verso: 'L − L/4 = 3L/4. Patrícia recebe L/4 e fica com o que já tinha mais L/4.',
  },
  {
    id: 'mat-equacoes-f09',
    temaId: 'mat-equacoes',
    frente: 'Equação do 1º grau com denominadores: qual o primeiro passo?',
    verso: 'Multiplicar todos os termos pelo MMC dos denominadores, para eliminar as frações.',
  },
  {
    id: 'mat-equacoes-f10',
    temaId: 'mat-equacoes',
    frente: 'Resolva 3x + 4 = x + 10.',
    verso: 'Passe x para a esquerda e 4 para a direita: 2x = 6, x = 3.',
  },
  /* ---------- mat-funcoes ---------- */
  {
    id: 'mat-funcoes-f06',
    temaId: 'mat-funcoes',
    frente: 'O que é o logaritmo de N na base b?',
    verso: 'O expoente ao qual se eleva b para obter N: log_b N = x ⇔ bˣ = N. Ex.: log₂ 32 = 5, pois 2⁵ = 32.',
  },
  /* ---------- mat-geometria ---------- */
  {
    id: 'mat-geometria-f07',
    temaId: 'mat-geometria',
    frente: 'Volume do prisma reto: fórmula e exemplo',
    verso: 'V = área da base × altura. Ex.: caixa de 0,5 m × 0,4 m × 1,2 m tem V = 0,2 × 1,2 = 0,24 m³.',
  },
  {
    id: 'mat-geometria-f08',
    temaId: 'mat-geometria',
    frente: 'Distância entre dois pontos A(x₁, y₁) e B(x₂, y₂)',
    verso: 'd = √[(x₂ − x₁)² + (y₂ − y₁)²]. Ex.: A(1, 2) e B(4, 6) → d = √(9 + 16) = 5.',
  },
  {
    id: 'mat-geometria-f09',
    temaId: 'mat-geometria',
    frente: 'Ponto médio do segmento AB',
    verso: 'M = ((x₁ + x₂)/2, (y₁ + y₂)/2). Ex.: A(1, −2) e B(3, 4) → M(2, 1).',
  },
  {
    id: 'mat-geometria-f10',
    temaId: 'mat-geometria',
    frente: 'Ângulo entre os ponteiros do relógio: como calcular?',
    verso: 'Ponteiro das horas: 30° × h + 0,5° × min. Ponteiro dos minutos: 6° × min. Ex.: 14h28 → 434° ≡ 74° e 168°; diferença de 94°.',
  },
  /* ---------- mat-sequencias ---------- */
  {
    id: 'mat-sequencias-f06',
    temaId: 'mat-sequencias',
    frente: 'Em uma PA, quanto vale a soma de termos equidistantes dos extremos?',
    verso: 'A soma dos extremos, a₁ + aₙ, que é constante. Ex.: na PA 6, 10, ..., 34, cada par soma 40.',
  },
  /* ---------- mat-estatistica ---------- */
  {
    id: 'mat-estatistica-f06',
    temaId: 'mat-estatistica',
    frente: 'Como achar a mediana de um conjunto com número par de dados?',
    verso: 'Ordene os dados e tire a média dos dois valores centrais. Ex.: 2, 4, 6, 8 → mediana 5.',
  },
  {
    id: 'mat-estatistica-f07',
    temaId: 'mat-estatistica',
    frente: 'Se um dado é trocado por outro, a média muda? Quanto?',
    verso: 'Sim. A soma muda pela diferença entre os valores, e a média muda essa diferença dividida pelo número de dados. Ex.: 12 caixotes, um de 41 kg trocado por 17 kg: a média cai 24 ÷ 12 = 2.',
  },
  {
    id: 'mat-estatistica-f08',
    temaId: 'mat-estatistica',
    frente: 'O que é a moda de um conjunto de dados?',
    verso: 'O valor de maior frequência. Um conjunto pode não ter moda, ter uma ou ter mais de uma.',
  },
  {
    id: 'mat-estatistica-f09',
    temaId: 'mat-estatistica',
    frente: 'Como calcular a média de dados dados em tabela de frequência?',
    verso: 'Multiplique cada valor pela sua frequência, some esses produtos e divida pelo total de observações (soma das frequências).',
  },
  {
    id: 'mat-estatistica-f10',
    temaId: 'mat-estatistica',
    frente: 'Média ou mediana: qual é mais sensível a valores extremos?',
    verso: 'A média. Um valor muito alto ou muito baixo puxa a média, mas quase não altera a mediana.',
  },
  /* ---------- mat-contagem-probabilidade ---------- */
  {
    id: 'mat-contagem-probabilidade-f06',
    temaId: 'mat-contagem-probabilidade',
    frente: 'Quantas maneiras há de ordenar n objetos distintos?',
    verso: 'n! (permutação simples). Ex.: 5 pessoas em fila: 5! = 120.',
  },
  {
    id: 'mat-contagem-probabilidade-f07',
    temaId: 'mat-contagem-probabilidade',
    frente: 'Quantas disposições distintas há para n pessoas em mesa circular?',
    verso: '(n − 1)!: fixe uma pessoa e permute as demais. Ex.: 5 pessoas → 4! = 24.',
  },
  {
    id: 'mat-contagem-probabilidade-f08',
    temaId: 'mat-contagem-probabilidade',
    frente: 'Sem reposição: a probabilidade da segunda retirada depende de quê?',
    verso: 'Da primeira. O total cai uma unidade e o número de favoráveis pode cair também. Ex.: urna com 4 brancas e 2 pretas, duas brancas seguidas: (4/6)(3/5) = 2/5.',
  },
  {
    id: 'mat-contagem-probabilidade-f09',
    temaId: 'mat-contagem-probabilidade',
    frente: 'Como contar arranjos em que duas letras não podem ficar juntas?',
    verso: 'Total − casos em que ficam juntas. Juntas: trate o par como bloco e multiplique por 2 (a ordem interna do par). Ex.: ALEAM, com L e M juntos: 24 casos; 60 − 24 = 36.',
  },
  {
    id: 'mat-contagem-probabilidade-f10',
    temaId: 'mat-contagem-probabilidade',
    frente: 'Fórmula do arranjo simples de n elementos tomados p a p',
    verso: 'A(n, p) = n! / (n − p)!. Ex.: 3 cargos distintos entre 10 candidatos: A(10, 3) = 10 · 9 · 8 = 720.',
  },
  /* ---------- mat-matrizes ---------- */
  {
    id: 'mat-matrizes-f01',
    temaId: 'mat-matrizes',
    frente: 'Quando duas matrizes são iguais?',
    verso: 'Quando têm a mesma ordem e os termos de mesma posição são iguais. Isso gera equações para resolver x e y.',
  },
  {
    id: 'mat-matrizes-f02',
    temaId: 'mat-matrizes',
    frente: 'Quando existe o produto A · B, e qual a ordem do resultado?',
    verso: 'Quando o número de colunas de A é igual ao número de linhas de B. O resultado tem as linhas de A e as colunas de B. Ex.: (2×3) · (3×4) = (2×4).',
  },
  {
    id: 'mat-matrizes-f03',
    temaId: 'mat-matrizes',
    frente: 'A · B é igual a B · A?',
    verso: 'Em geral, não. A multiplicação de matrizes não é comutativa.',
  },
  {
    id: 'mat-matrizes-f04',
    temaId: 'mat-matrizes',
    frente: 'Determinante de uma matriz 2×2: fórmula?',
    verso: 'det [[a, b], [c, d]] = a·d − b·c. Ex.: det [[3, 2], [1, 4]] = 12 − 2 = 10.',
  },
  {
    id: 'mat-matrizes-f05',
    temaId: 'mat-matrizes',
    frente: 'Se uma matriz 2×2 é multiplicada por 3, por quanto fica multiplicado o determinante?',
    verso: 'Por 9 (3²). Em matriz de ordem n, o determinante fica multiplicado por kⁿ.',
  },
  {
    id: 'mat-matrizes-f06',
    temaId: 'mat-matrizes',
    frente: 'Regra de Cramer: quando se aplica?',
    verso: 'Em sistemas cujo determinante D dos coeficientes é diferente de zero: x = Dₓ/D e y = D_y/D. Se D = 0, a regra não serve.',
  },
  /* ---------- mat-polinomios ---------- */
  {
    id: 'mat-polinomios-f01',
    temaId: 'mat-polinomios',
    frente: 'Pelo teorema do resto, quanto vale o resto da divisão de P(x) por (x − a)?',
    verso: 'P(a). Ex.: P(x) = x³ − 2x + 5 dividido por (x − 1) deixa resto P(1) = 4.',
  },
  {
    id: 'mat-polinomios-f02',
    temaId: 'mat-polinomios',
    frente: 'Quando P(x) é divisível por (x − a)?',
    verso: 'Quando P(a) = 0. Ex.: x² − 5x + 6 é divisível por x − 2, pois 4 − 10 + 6 = 0.',
  },
  {
    id: 'mat-polinomios-f03',
    temaId: 'mat-polinomios',
    frente: 'Qual o resto da divisão de P(x) por (x + a)?',
    verso: 'P(−a), pois x + a = x − (−a).',
  },
  {
    id: 'mat-polinomios-f04',
    temaId: 'mat-polinomios',
    frente: 'Fatoração da diferença de cubos',
    verso: 'a³ − b³ = (a − b)(a² + ab + b²). Ex.: x³ − 27 = (x − 3)(x² + 3x + 9).',
  },
  {
    id: 'mat-polinomios-f05',
    temaId: 'mat-polinomios',
    frente: 'Fatoração da soma de cubos',
    verso: 'a³ + b³ = (a + b)(a² − ab + b²). Ex.: x³ + 8 = (x + 2)(x² − 2x + 4).',
  },
  {
    id: 'mat-polinomios-f06',
    temaId: 'mat-polinomios',
    frente: 'Desenvolva (a + b)³',
    verso: 'a³ + 3a²b + 3ab² + b³. Não é a³ + b³. Ex.: o termo independente de (x + 2)³ é 2³ = 8.',
  },
];
