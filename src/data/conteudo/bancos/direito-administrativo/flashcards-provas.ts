import type { Flashcard } from '../../../types';

/** Flashcards complementares do que caiu nas provas reais (matéria geral). */
export const FLASHCARDS_PROVA: Flashcard[] = [
  /* ---------- da-atos ---------- */
  {
    id: 'da-atos-f09',
    temaId: 'da-atos',
    frente: 'A presunção de legitimidade do ato administrativo é absoluta?',
    verso: 'Não. É relativa: admite prova em contrário, e quem a contesta deve demonstrar o vício.',
    fonte: 'Doutrina clássica de direito administrativo (atributos do ato)',
  },
  {
    id: 'da-atos-f10',
    temaId: 'da-atos',
    frente: 'Autorização e licença: qual é, em regra, a natureza de cada uma?',
    verso: 'Autorização: em regra, ato discricionário (a administração avalia a conveniência). Licença: ato vinculado, quando o administrado cumpre os requisitos legais.',
  },

  /* ---------- da-improbidade ---------- */
  {
    id: 'da-improbidade-f09',
    temaId: 'da-improbidade',
    frente: 'Herdeiros e sucessores do agente condenado por improbidade respondem até qual limite?',
    verso: 'Até o valor da herança ou do patrimônio recebido. Respondem apenas pela reparação do dano, e não pelas demais sanções.',
    fonte: 'Lei 8.429/1992, art. 8º, caput (redação da Lei 14.230/2021)',
  },
  {
    id: 'da-improbidade-f10',
    temaId: 'da-improbidade',
    frente: 'Negar publicidade a atos oficiais é improbidade de qual tipo?',
    verso: 'Violação de princípios (art. 11, IV). Não exige prejuízo ao erário e, como os demais atos do art. 11, depende de lesividade relevante (§ 4º).',
    fonte: 'Lei 8.429/1992, art. 11, IV e § 4º (redação da Lei 14.230/2021)',
  },

  /* ---------- da-processo ---------- */
  {
    id: 'da-processo-f09',
    temaId: 'da-processo',
    frente: 'Os prazos do processo administrativo federal são contados só em dias úteis?',
    verso: 'Não. O prazo começa na ciência, excluído o dia do começo, e só se prorroga para o primeiro dia útil quando o vencimento cair em dia sem expediente.',
    fonte: 'Lei 9.784/1999, art. 66, caput e § 1º',
  },
  {
    id: 'da-processo-f10',
    temaId: 'da-processo',
    frente: 'Os atos do processo administrativo exigem forma determinada?',
    verso: 'Em regra, não. Só dependem de forma quando a lei a exigir expressamente.',
    fonte: 'Lei 9.784/1999, art. 22, caput',
  },

  /* ---------- da-licitacoes ---------- */
  {
    id: 'da-licitacoes-f09',
    temaId: 'da-licitacoes',
    frente: 'Qual modalidade é usada para objetos com inovação tecnológica ou técnica, com diálogo com licitantes pré-selecionados?',
    verso: 'Diálogo competitivo: cabe para objetos com inovação tecnológica ou técnica, ou quando a administração não consegue definir, com precisão, as especificações técnicas.',
    fonte: 'Lei 14.133/2021, art. 32',
  },
  {
    id: 'da-licitacoes-f10',
    temaId: 'da-licitacoes',
    frente: 'A licitação é sigilosa como regra na Lei 14.133/2021?',
    verso: 'Não. A publicidade é a regra. As propostas ficam fechadas apenas até a abertura, e o sigilo é exceção prevista na lei.',
    fonte: 'Lei 14.133/2021 (publicidade dos atos da licitação)',
  },

  /* ---------- da-anticorrupcao ---------- */
  {
    id: 'da-anticorrupcao-f01',
    temaId: 'da-anticorrupcao',
    frente: 'Qual a natureza da responsabilidade da pessoa jurídica pela Lei 12.846/2013, nas esferas administrativa e civil?',
    verso: 'Objetiva: independe de dolo ou culpa. Basta o ato lesivo praticado em seu interesse ou benefício, exclusivo ou não.',
    fonte: 'Lei 12.846/2013, art. 2º',
  },
  {
    id: 'da-anticorrupcao-f02',
    temaId: 'da-anticorrupcao',
    frente: 'A responsabilização da empresa exclui a responsabilidade individual dos dirigentes?',
    verso: 'Não. A responsabilização da pessoa jurídica não exclui a de dirigentes, administradores ou de qualquer autor, coautor ou partícipe.',
    fonte: 'Lei 12.846/2013, art. 3º',
  },
  {
    id: 'da-anticorrupcao-f03',
    temaId: 'da-anticorrupcao',
    frente: 'Qual a faixa da multa administrativa aplicada à pessoa jurídica pela Lei 12.846/2013?',
    verso: 'De 0,1% a 20% do faturamento bruto do último exercício anterior ao processo, excluídos os tributos, e nunca inferior à vantagem auferida, quando estimável.',
    fonte: 'Lei 12.846/2013, art. 6º, I',
  },
  {
    id: 'da-anticorrupcao-f04',
    temaId: 'da-anticorrupcao',
    frente: 'Qual o prazo para concluir o processo administrativo de responsabilização da pessoa jurídica?',
    verso: '180 dias, prorrogáveis por ato fundamentado da autoridade instauradora.',
    fonte: 'Lei 12.846/2013, art. 10, §§ 3º e 4º',
  },
  {
    id: 'da-anticorrupcao-f05',
    temaId: 'da-anticorrupcao',
    frente: 'Qual o benefício máximo do acordo de leniência na multa da Lei 12.846/2013?',
    verso: 'Redução de até dois terços (2/3) do valor da multa. Exige ser a primeira a se manifestar, cessar o envolvimento e admitir a participação.',
    fonte: 'Lei 12.846/2013, art. 16, §§ 1º e 2º',
  },
  {
    id: 'da-anticorrupcao-f06',
    temaId: 'da-anticorrupcao',
    frente: 'Em quanto tempo prescrevem as infrações da Lei 12.846/2013?',
    verso: 'Em cinco anos, contados da ciência da infração ou, na infração permanente ou continuada, do dia em que cessou a prática.',
    fonte: 'Lei 12.846/2013, art. 25',
  },

  /* ---------- da-convenios ---------- */
  {
    id: 'da-convenios-f01',
    temaId: 'da-convenios',
    frente: 'Qual a base do regime das parcerias com organizações da sociedade civil sem fins lucrativos?',
    verso: 'Lei 13.019/2014 (MROSC), com a redação da Lei 13.204/2015: termo de colaboração, termo de fomento e acordo de cooperação.',
    fonte: 'Lei 13.019/2014, art. 2º',
  },
  {
    id: 'da-convenios-f02',
    temaId: 'da-convenios',
    frente: 'Termo de colaboração e termo de fomento: quem propõe cada um?',
    verso: 'Colaboração: proposto pela administração pública. Fomento: proposto pela organização da sociedade civil. Ambos envolvem transferência de recursos.',
    fonte: 'Lei 13.019/2014, art. 2º, VII e VIII',
  },
  {
    id: 'da-convenios-f03',
    temaId: 'da-convenios',
    frente: 'O acordo de cooperação envolve transferência de recursos financeiros?',
    verso: 'Não. É o instrumento de parceria sem transferência de recursos financeiros.',
    fonte: 'Lei 13.019/2014, art. 2º, VIII-A',
  },
  {
    id: 'da-convenios-f04',
    temaId: 'da-convenios',
    frente: 'O que é convênio, segundo o Decreto 11.531/2023?',
    verso: 'Instrumento que, na ausência de legislação específica, trata da transferência de recursos financeiros da União para programas, projetos e atividades de interesse recíproco.',
    fonte: 'Decreto 11.531/2023, art. 2º, I',
  },
  {
    id: 'da-convenios-f05',
    temaId: 'da-convenios',
    frente: 'Qual a diferença entre convênio e contrato de repasse?',
    verso: 'No convênio, a própria União transfere os recursos. No contrato de repasse, a transferência é feita por agente financeiro oficial federal, como mandatário da União.',
    fonte: 'Decreto 11.531/2023, art. 2º, I e II',
  },
  {
    id: 'da-convenios-f06',
    temaId: 'da-convenios',
    frente: 'Entidades privadas sem fins lucrativos podem receber convênio federal em regra?',
    verso: 'Em regra, não: o decreto veda essas entidades, salvo serviços sociais autônomos e transferências do Ministério da Saúde ao SUS.',
    fonte: 'Decreto 11.531/2023, art. 5º, V',
  },
];
