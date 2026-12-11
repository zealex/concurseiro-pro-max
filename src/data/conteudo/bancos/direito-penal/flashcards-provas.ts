import type { Flashcard } from '../../../types';

/** Flashcards complementares do que caiu nas provas reais (matéria geral). */
export const FLASHCARDS_PROVA: Flashcard[] = [
  /* ---------- dp-crimes-pessoa ---------- */
  {
    id: 'dp-crimes-pessoa-f01',
    temaId: 'dp-crimes-pessoa',
    frente: 'Lesão corporal leve: qual a pena do caput e qual a ação penal?',
    verso:
      'Detenção de 3 meses a 1 ano. Lesão leve depende de representação (Lei 9.099/1995, art. 88); a violência doméstica tem tratamento próprio.',
    fonte: 'CP, art. 129, caput; Lei 9.099/1995, art. 88',
  },
  {
    id: 'dp-crimes-pessoa-f02',
    temaId: 'dp-crimes-pessoa',
    frente: 'Lesão seguida de morte: qual é o elemento subjetivo?',
    verso:
      'Preterdolo: dolo na lesão e culpa no resultado morte, que o agente não quis nem assumiu o risco de produzir. Reclusão de 4 a 12 anos.',
    fonte: 'CP, art. 129, § 3º',
  },
  {
    id: 'dp-crimes-pessoa-f03',
    temaId: 'dp-crimes-pessoa',
    frente: 'Homicídio simples: qual a pena?',
    verso: 'Reclusão de 6 a 20 anos.',
    fonte: 'CP, art. 121, caput',
  },
  {
    id: 'dp-crimes-pessoa-f04',
    temaId: 'dp-crimes-pessoa',
    frente: 'Homicídio privilegiado: o que é e qual o efeito na pena?',
    verso:
      'Ocorre por relevante valor social ou moral, ou sob domínio de violenta emoção logo após injusta provocação da vítima. É causa de diminuição de 1/6 a 1/3, sem mudar a faixa da pena.',
    fonte: 'CP, art. 121, § 1º',
  },
  {
    id: 'dp-crimes-pessoa-f05',
    temaId: 'dp-crimes-pessoa',
    frente: 'Homicídio qualificado: qual a pena e quais são exemplos de qualificadoras?',
    verso:
      'Reclusão de 12 a 30 anos. Exemplos: paga ou promessa de recompensa, motivo torpe ou fútil, emboscada, dissimulação, meio insidioso ou cruel e feminicídio.',
    fonte: 'CP, art. 121, § 2º',
  },
  {
    id: 'dp-crimes-pessoa-f06',
    temaId: 'dp-crimes-pessoa',
    frente: 'Homicídio culposo: qual a pena e admite tentativa?',
    verso:
      'Detenção de 1 a 3 anos; aumento de 1/3 em caso de inobservância de regra técnica, omissão de socorro, não procurar diminuir as consequências do ato ou fuga para evitar prisão em flagrante. Não admite tentativa.',
    fonte: 'CP, art. 121, §§ 3º e 4º',
  },

  /* ---------- dp-criminologia ---------- */
  {
    id: 'dp-criminologia-f01',
    temaId: 'dp-criminologia',
    frente: 'Qual escola defende o livre-arbítrio como fundamento do crime?',
    verso: 'A Escola Clássica, de Beccaria: os homens são iguais e racionais, e o crime é escolha.',
  },
  {
    id: 'dp-criminologia-f02',
    temaId: 'dp-criminologia',
    frente: 'Qual é a ideia central da Escola Positiva?',
    verso:
      'O determinismo: o crime é fato natural, explicado por fatores antropológicos, físicos e sociais (Lombroso, Ferri e Garofalo).',
  },
  {
    id: 'dp-criminologia-f03',
    temaId: 'dp-criminologia',
    frente: 'O que é anomia na teoria de Merton?',
    verso:
      'Tensão entre as metas culturais, como o sucesso econômico, e os meios institucionais, desigualmente disponíveis.',
  },
  {
    id: 'dp-criminologia-f04',
    temaId: 'dp-criminologia',
    frente: 'O que afirma a teoria do etiquetamento (labeling approach)?',
    verso:
      'O crime é resultado do rótulo aplicado pelas instâncias de controle, e não uma qualidade intrínseca da conduta (Becker).',
  },
  {
    id: 'dp-criminologia-f05',
    temaId: 'dp-criminologia',
    frente: 'O que defende a teoria das janelas quebradas?',
    verso:
      'A desordem não reprimida incentiva crimes mais graves; por isso se reprime também a pequena infração (Wilson e Kelling).',
  },
  {
    id: 'dp-criminologia-f06',
    temaId: 'dp-criminologia',
    frente: 'Quais são os níveis de prevenção criminal?',
    verso:
      'Primária (causas sociais e educacionais, antes do crime), secundária (situações de risco identificadas) e terciária (após o crime: punição e ressocialização).',
  },

  /* ---------- dp-patrimonio ---------- */
  {
    id: 'dp-patrimonio-f01',
    temaId: 'dp-patrimonio',
    frente: 'Roubo × furto: qual é o divisor?',
    verso:
      'No roubo há violência, grave ameaça ou meio que reduza a vítima à impossibilidade de resistência (art. 157). No furto há subtração sem violência (art. 155).',
    fonte: 'CP, arts. 155 e 157',
  },
  {
    id: 'dp-patrimonio-f02',
    temaId: 'dp-patrimonio',
    frente: 'Furto mediante fraude × estelionato: qual é a diferença?',
    verso:
      'No furto, a fraude burla a vigilância e o agente subtrai a coisa. No estelionato, a vítima é induzida a erro e entrega o bem.',
    fonte: 'CP, arts. 155, § 4º, II, e 171',
  },
  {
    id: 'dp-patrimonio-f03',
    temaId: 'dp-patrimonio',
    frente: 'Qual a pena do furto simples e qual o efeito do furto noturno?',
    verso:
      'Reclusão de 1 a 4 anos e multa. O furto praticado durante o repouso noturno tem aumento de um terço.',
    fonte: 'CP, art. 155, caput e § 1º',
  },
  {
    id: 'dp-patrimonio-f04',
    temaId: 'dp-patrimonio',
    frente: 'Furto privilegiado: quais os requisitos e o que o juiz pode fazer?',
    verso:
      'Agente primário e coisa de pequeno valor. O juiz pode reduzir a pena de um terço a dois terços ou aplicar só multa.',
    fonte: 'CP, art. 155, § 2º',
  },
  {
    id: 'dp-patrimonio-f05',
    temaId: 'dp-patrimonio',
    frente: 'Qual é a pena do roubo simples?',
    verso: 'Reclusão de 4 a 10 anos e multa.',
    fonte: 'CP, art. 157, caput',
  },
  {
    id: 'dp-patrimonio-f06',
    temaId: 'dp-patrimonio',
    frente: 'Apropriação indébita × furto: qual é a diferença?',
    verso:
      'Na apropriação, a posse da coisa já era legítima e o agente passa a agir como dono. No furto, a coisa é subtraída de quem a possui.',
    fonte: 'CP, arts. 155 e 168',
  },

  /* ---------- dp-fe-publica ---------- */
  {
    id: 'dp-fe-publica-f01',
    temaId: 'dp-fe-publica',
    frente: 'Falsificação de documento público: qual a pena?',
    verso:
      'Reclusão de 2 a 6 anos e multa. Documento particular: reclusão de 1 a 5 anos e multa (art. 298).',
    fonte: 'CP, arts. 297 e 298',
  },
  {
    id: 'dp-fe-publica-f02',
    temaId: 'dp-fe-publica',
    frente: 'Falsidade ideológica: o que é?',
    verso:
      'Inserir ou omitir declaração falsa ou diversa da que devia constar, com o fim de prejudicar direito, criar obrigação ou alterar fato juridicamente relevante. A forma do documento é verdadeira.',
    fonte: 'CP, art. 299',
  },
  {
    id: 'dp-fe-publica-f03',
    temaId: 'dp-fe-publica',
    frente: 'Falsidade ideológica: qual a pena?',
    verso:
      'Reclusão de 1 a 5 anos e multa, se o documento é público; reclusão de 1 a 3 anos e multa, se é particular.',
    fonte: 'CP, art. 299',
  },
  {
    id: 'dp-fe-publica-f04',
    temaId: 'dp-fe-publica',
    frente: 'Uso de documento falso: qual a pena?',
    verso: 'A mesma da falsificação ou da falsidade, inclusive para quem não falsificou.',
    fonte: 'CP, art. 304',
  },
  {
    id: 'dp-fe-publica-f05',
    temaId: 'dp-fe-publica',
    frente: 'Moeda falsa: qual a pena?',
    verso: 'Reclusão de 3 a 12 anos e multa, para quem fabrica, emite ou introduz em circulação moeda falsa.',
    fonte: 'CP, art. 289',
  },
  {
    id: 'dp-fe-publica-f06',
    temaId: 'dp-fe-publica',
    frente: 'Usar indevidamente sigla ou símbolo de órgão público é crime contra a fé pública?',
    verso:
      'Sim. O art. 296, § 1º, III, pune quem usa indevidamente marcas, logotipos, siglas ou símbolos identificadores de órgãos da administração pública.',
    fonte: 'CP, art. 296, § 1º, III',
  },

  /* ---------- dpp-juri ---------- */
  {
    id: 'dpp-juri-f01',
    temaId: 'dpp-juri',
    frente: 'Quais crimes vão ao Tribunal do Júri?',
    verso:
      'Os dolosos contra a vida, consumados ou tentados: homicídio, induzimento, instigação ou auxílio ao suicídio, infanticídio e aborto.',
    fonte: 'CF/88, art. 5º, XXXVIII, d; CPP, art. 74, § 1º',
  },
  {
    id: 'dpp-juri-f02',
    temaId: 'dpp-juri',
    frente: 'Quantos jurados formam o Conselho de Sentença?',
    verso: 'Sete, sorteados entre os alistados.',
    fonte: 'CPP, art. 447',
  },
  {
    id: 'dpp-juri-f03',
    temaId: 'dpp-juri',
    frente: 'O que é pronúncia?',
    verso:
      'Decisão que leva o réu a júri, quando há prova da materialidade e indícios suficientes de autoria. Não é condenação.',
    fonte: 'CPP, art. 413',
  },
  {
    id: 'dpp-juri-f04',
    temaId: 'dpp-juri',
    frente: 'Impronúncia e absolvição sumária: qual é a diferença?',
    verso:
      'Impronúncia: falta prova da materialidade ou indício de autoria, e não há julgamento do mérito. Absolvição sumária: prova da inexistência do fato, da não autoria, de fato atípico ou de causa de isenção ou exclusão do crime.',
    fonte: 'CPP, arts. 414 e 415',
  },
  {
    id: 'dpp-juri-f05',
    temaId: 'dpp-juri',
    frente: 'Quando o crime não é doloso contra a vida, quem julga?',
    verso: 'O juiz togado, em caso de desclassificação. O júri não julga o crime desclassificado.',
    fonte: 'CPP, art. 419',
  },
  {
    id: 'dpp-juri-f06',
    temaId: 'dpp-juri',
    frente: 'Quem pode ser jurado e quantos votos decidem?',
    verso:
      'Cidadão maior de 18 anos de notória idoneidade. A decisão se toma por maioria de votos dos jurados.',
    fonte: 'CPP, arts. 436 e 489',
  },
];
