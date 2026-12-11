import type { Flashcard } from '../../../types';

/** Flashcards complementares do que caiu nas provas reais (matéria geral). */
export const FLASHCARDS_PROVA: Flashcard[] = [
  /* ---------- rl-proposicoes ---------- */
  {
    id: 'rl-proposicoes-f09',
    temaId: 'rl-proposicoes',
    frente: 'Qual é o valor lógico de ~p quando p é verdadeira?',
    verso: 'Falso. A negação inverte o valor lógico da proposição.',
  },
  {
    id: 'rl-proposicoes-f10',
    temaId: 'rl-proposicoes',
    frente: 'Como se lê a fórmula "não p ou q"?',
    verso: '~p ∨ q. A negação incide só sobre p, antes do conectivo "ou".',
  },
  /* ---------- rl-equivalencias ---------- */
  {
    id: 'rl-equivalencias-f08',
    temaId: 'rl-equivalencias',
    frente: 'Qual é a recíproca de p → q?',
    verso: 'q → p. Ela não é equivalente a p → q.',
  },
  {
    id: 'rl-equivalencias-f09',
    temaId: 'rl-equivalencias',
    frente: 'Qual é a inversa de p → q?',
    verso: '~p → ~q. Também não é equivalente a p → q.',
  },
  {
    id: 'rl-equivalencias-f10',
    temaId: 'rl-equivalencias',
    frente: 'p ↔ q é equivalente a qual conjunção de condicionais?',
    verso: '(p → q) ∧ (q → p). Também equivale a (p ∧ q) ∨ (~p ∧ ~q).',
  },
  /* ---------- rl-argumentos ---------- */
  {
    id: 'rl-argumentos-f10',
    temaId: 'rl-argumentos',
    frente: 'O que é a falácia do apelo à consequência?',
    verso: 'Aceitar uma afirmação porque sua consequência seria ruim ("se não acreditar, será punido"). Isso não prova que a afirmação é verdadeira.',
  },
  /* ---------- rl-conjuntos ---------- */
  {
    id: 'rl-conjuntos-f07',
    temaId: 'rl-conjuntos',
    frente: 'Em um universo U, quanto vale n(Aᶜ), o complementar de A?',
    verso: 'n(U) − n(A). Ex.: U com 200 elementos e A com 120 → n(Aᶜ) = 80.',
  },
  {
    id: 'rl-conjuntos-f08',
    temaId: 'rl-conjuntos',
    frente: 'Como calcular "exatamente um" de dois conjuntos (só A ou só B)?',
    verso: 'n(A) + n(B) − 2 · n(A ∩ B). "Pelo menos um" é a união, n(A) + n(B) − n(A ∩ B).',
  },
  {
    id: 'rl-conjuntos-f09',
    temaId: 'rl-conjuntos',
    frente: 'O conjunto vazio é subconjunto de qualquer conjunto?',
    verso: 'Sim. O vazio tem zero elementos e é subconjunto de qualquer conjunto.',
  },
  {
    id: 'rl-conjuntos-f10',
    temaId: 'rl-conjuntos',
    frente: 'Quantos pares ordenados tem o produto cartesiano A × B, com 3 e 4 elementos?',
    verso: '3 × 4 = 12 pares ordenados (a, b), com a em A e b em B.',
  },
];
