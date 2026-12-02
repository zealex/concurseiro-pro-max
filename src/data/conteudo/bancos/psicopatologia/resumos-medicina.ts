import type { ResumoTema } from '../../../types';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- imputabilidade ---------- */
  {
    temaId: 'imputabilidade',
    titulo: 'Imputabilidade penal (CP, arts. 26 a 28)',
    resumo:
      'A banca cobra a distinção entre inimputabilidade (art. 26, caput), semi-imputabilidade (art. 26, parágrafo único), menoridade (art. 27), emoção, paixão e embriaguez (art. 28) e o critério que o perito precisa responder com clareza: a capacidade de entender e de se autodeterminar no momento da ação ou da omissão.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Imputabilidade** é a capacidade de entender o caráter ilícito do fato e de se determinar de acordo com esse entendimento. Ela é pressuposto da **culpabilidade**: sem ela, não há juízo de reprovação penal.\n\nO Código Penal adota o **critério biopsicológico**. Não basta a doença mental, nem o simples diagnóstico: é preciso que a alteração tenha produzido, **ao tempo da ação ou da omissão**, a incapacidade de entender ou de se determinar. Por isso o perito responde a duas perguntas: havia transtorno ou desenvolvimento mental alterado? E, se havia, ele comprometeu a capacidade naquele momento específico?\n\nO **art. 26, caput**, isenta de pena quem, por doença mental ou desenvolvimento mental incompleto ou retardado, era **inteiramente incapaz** de entender o caráter ilícito do fato ou de se determinar de acordo com esse entendimento. A consequência não é a absolvição simples, mas a **absolvição imprópria**: o agente é absolvido e recebe **medida de segurança** (art. 97). O **parágrafo único** trata da **semi-imputabilidade**: a perturbação de saúde mental, ou o desenvolvimento incompleto ou retardado, deixou o agente **não inteiramente capaz** de entender ou de se determinar. Nesse caso, a pena pode ser reduzida de um a dois terços. Se o condenado precisar de especial tratamento curativo, a pena privativa de liberdade pode ser substituída por internação ou tratamento ambulatorial, pelo prazo mínimo de um a três anos (art. 98).\n\nO **art. 27** declara inimputáveis os **menores de 18 anos**, sujeitos à legislação especial. Aqui o critério é **cronológico**: não se faz perícia para saber se o menor entendia o caráter ilícito do fato. Já o **art. 28** lista fatores que **não excluem** a imputabilidade: a **emoção** e a **paixão** (inciso I) e a **embriaguez voluntária ou culposa**, pelo álcool ou substância de efeitos análogos (inciso II).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Critérios de imputabilidade no Código Penal',
          colunas: ['Situação', 'Base legal', 'Consequência', 'Pegadinha'],
          linhas: [
            ['Doença mental com incapacidade total, ao tempo do fato', 'CP, art. 26, caput', 'Absolvição imprópria, com medida de segurança (art. 97)', 'A doença, sozinha, não basta: é preciso o efeito sobre a capacidade no momento do fato'],
            ['Perturbação de saúde mental com capacidade apenas reduzida', 'CP, art. 26, parágrafo único', 'Redução de um a dois terços, ou substituição por medida de segurança (art. 98)', '“Semi-imputável” é termo doutrinário; a lei fala em capacidade não inteiramente plena'],
            ['Menor de 18 anos', 'CP, art. 27', 'Inimputável; legislação especial', 'O critério é só cronológico: não há perícia para afastar a menoridade'],
            ['Emoção ou paixão', 'CP, art. 28, I', 'Não exclui a imputabilidade', 'A violenta emoção só privilegia o homicídio (art. 121, § 1º), e isso é outra coisa'],
            ['Embriaguez voluntária ou culposa', 'CP, art. 28, II', 'Não exclui a imputabilidade', 'Vale também quando o agente se embriagou para cometer o crime (actio libera in causa)'],
            ['Embriaguez completa, por caso fortuito ou força maior', 'CP, art. 28, § 1º', 'Isenção de pena', 'Exige as duas condições ao mesmo tempo: completa e fortuita'],
            ['Embriaguez incompleta, por caso fortuito ou força maior', 'CP, art. 28, § 2º', 'Redução de um a dois terços', 'É redução, e não isenção'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'O diagnóstico não decide sozinho',
        enunciado:
          'Um homem com esquizofrenia, em tratamento e sem delírio ativo, mata a esposa após uma discussão e não consegue explicar por que agiu. O laudo mostra que, ao tempo do fato, ele entendia perfeitamente que matar era errado e que podia controlar sua conduta. Qual é a conclusão pericial e qual a consequência penal?',
        resolucao:
          'O diagnóstico, por si, não resolve o caso. A perícia deve responder ao caso concreto: o transtorno existia, mas não houve comprometimento da capacidade de entender o caráter ilícito do fato nem de se determinar naquele momento. O agente é **imputável**, responde pelo crime e não há absolvição imprópria. O quadro clínico pode ser levado em conta no processo, por exemplo na fixação da pena, mas não gera isenção. Em prova, a resposta correta é a que separa **diagnóstico** de **capacidade no momento do fato**.',
      },
      {
        tipo: 'atencao',
        texto:
          'A pegadinha mais repetida: **perturbação da saúde mental** (parágrafo único) não é o mesmo que **doença mental** (caput). No caput, a capacidade está **inteiramente** abolida e há isenção com medida de segurança. No parágrafo único, ela está apenas **reduzida** e há redução da pena. Além disso, emoção e paixão não excluem a imputabilidade, mas podem configurar privilégio no homicídio.',
      },
      {
        tipo: 'atencao',
        texto:
          'A embriaguez voluntária ou culposa **não exclui** a imputabilidade, qualquer que seja o grau. Só a embriaguez **completa** e **proveniente de caso fortuito ou força maior** isenta (art. 28, § 1º). O perito descreve o estado do periciado ao tempo do fato; a conclusão jurídica sobre a imputabilidade cabe ao juiz.',
      },
    ],
    fontes: [
      'BRASIL. Decreto-Lei nº 2.848, de 7 de dezembro de 1940 (Código Penal), arts. 26 a 28, 97, 98 e 121, § 1º, texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
      'Critério biopsicológico de imputabilidade e actio libera in causa: doutrina de Direito Penal (Parte Geral).',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- transtornos-mentais-forense ---------- */
  {
    temaId: 'transtornos-mentais-forense',
    titulo: 'Transtornos mentais e capacidade civil',
    resumo:
      'A banca cobra a capacidade civil depois da Lei 13.146/2015 (Estatuto da Pessoa com Deficiência): quem é absolutamente incapaz (só os menores de 16 anos), quem é relativamente incapaz (ébrios habituais, viciados em tóxico e quem não pode exprimir a vontade), a curatela, a tomada de decisão apoiada e o papel do perito na curatela.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Capacidade civil** é a aptidão para exercer, por si, os atos da vida civil. Ela se divide em **capacidade de direito** (aptidão para ser titular de direitos, que toda pessoa tem) e **capacidade de fato** ou **de exercício** (aptidão para praticar pessoalmente os atos). A incapacidade atinge a capacidade de fato, e não a de direito.\n\nUm marco importante é a **Lei 13.146/2015** (Estatuto da Pessoa com Deficiência). Ela alterou o Código Civil e afastou a deficiência, por si, como causa de incapacidade. Pelo art. 6º, “a deficiência não afeta a plena capacidade civil da pessoa”, inclusive para casar, exercer a sexualidade, decidir quantos filhos ter, viver em família e exercer guarda, tutela, curatela e adoção. Por isso, questões que tratam a deficiência como incapacidade automática estão, em geral, desatualizadas.\n\nHoje, o **art. 3º** do Código Civil considera **absolutamente incapazes** apenas os **menores de 16 anos**. O **art. 4º** traz os **relativamente incapazes**: os maiores de 16 e menores de 18 anos; os **ébrios habituais e os viciados em tóxico**; os que, **por causa transitória ou permanente, não puderem exprimir sua vontade**; e os pródigos. Para o perito, o ponto central é o inciso III: a incapacidade decorre da **impossibilidade de exprimir a vontade**, e não do nome do diagnóstico. Um transtorno estabilizado não torna a pessoa incapaz de modo automático. A perícia deve dizer se, naquele momento e para aquele ato, a vontade não pode ser exprimida.\n\nA **curatela** (CC, art. 1.767) protege quem não pode exprimir sua vontade por causa transitória ou permanente, e também os ébrios habituais e viciados em tóxico. A orientação atual é restringi-la aos atos que o caso realmente exige. Como alternativa menos restritiva, a **tomada de decisão apoiada** (CC, art. 1.783-A) permite que a pessoa com deficiência eleja pelo menos **duas pessoas idôneas** para apoiá-la nas decisões, sem perder a capacidade civil.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Capacidade civil após a Lei 13.146/2015',
          colunas: ['Situação', 'Regra atual', 'Base legal', 'Pegadinha'],
          linhas: [
            ['Menor de 16 anos', 'Absolutamente incapaz: não exerce atos pessoalmente', 'CC, art. 3º', 'A redação anterior tratava como absolutamente incapazes também os que, por enfermidade ou deficiência mental, não tinham discernimento'],
            ['Maior de 16 e menor de 18 anos', 'Relativamente incapaz', 'CC, art. 4º, I', 'Continua relativa, e não absoluta'],
            ['Ébrio habitual ou viciado em tóxico', 'Relativamente incapaz; pode ser curatelado', 'CC, art. 4º, II; art. 1.767, III', 'O vício não é causa de incapacidade absoluta'],
            ['Pessoa que não pode exprimir a vontade, por causa transitória ou permanente', 'Relativamente incapaz; pode ser curatelada', 'CC, art. 4º, III; art. 1.767, I', 'O critério é a impossibilidade de exprimir a vontade, e não o diagnóstico'],
            ['Pessoa com deficiência, por si só', 'Plena capacidade civil', 'Lei 13.146/2015, art. 6º', 'Deficiência não gera incapacidade automática'],
            ['Pessoa que quer apoio sem perder a capacidade', 'Tomada de decisão apoiada, com pelo menos duas pessoas', 'CC, art. 1.783-A', 'O apoio não é curatela: a pessoa conserva a capacidade'],
            ['Pródigo', 'Relativamente incapaz', 'CC, art. 4º, IV', 'Continua sendo capacidade civil, e não inimputabilidade penal'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Interdição total ou apoio?',
        enunciado:
          'Um homem de 40 anos, com deficiência intelectual leve, administra sozinho o próprio salário e quer contratar um empréstimo consignado. A família pede a interdição total dele. Qual é a orientação atual e qual o papel do perito?',
        resolucao:
          'A deficiência, por si, não gera incapacidade (Lei 13.146/2015, art. 6º). A interdição total deixou de ser a regra: se a curatela for necessária, deve ficar restrita aos atos para os quais a perícia constate impossibilidade de exprimir a vontade. O perito não opina sobre a interdição em abstrato: responde ao juízo sobre o caso concreto, indica a extensão do comprometimento e os atos em que a pessoa precisa de apoio. Se ela quer apoio sem perder a capacidade, a alternativa é a tomada de decisão apoiada (CC, art. 1.783-A).',
      },
      {
        tipo: 'atencao',
        texto:
          'A pegadinha clássica: o art. 4º, III, e o art. 1.767, I, falam em **impossibilidade de exprimir a vontade**, e não em doença. Não confunda **incapacidade civil** com **inimputabilidade penal**. São campos diferentes, com critérios próprios: uma pessoa pode ser plenamente capaz no civil e inimputável no penal, e vice-versa.',
      },
      {
        tipo: 'atencao',
        texto:
          'Cuidado com as bancas que citam a redação original do Código Civil de 2002. Ela foi substituída pela Lei 13.146/2015, e a menção a “deficiência mental” como causa automática de incapacidade não corresponde mais ao texto vigente. Ao responder, confira sempre a redação atual no Planalto.',
      },
    ],
    fontes: [
      'BRASIL. Lei nº 10.406, de 10 de janeiro de 2002 (Código Civil), arts. 3º, 4º, 1.767 e 1.783-A, texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm',
      'BRASIL. Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência), arts. 6º e 114. Planalto: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- embriaguez ---------- */
  {
    temaId: 'embriaguez',
    titulo: 'Embriaguez e drogas de abuso',
    resumo:
      'A banca cobra a regra do art. 28 do Código Penal para o álcool (a voluntária não exclui a imputabilidade; a completa e fortuita isenta), a diferença entre isenção e redução, a regra da Lei de Drogas (art. 45 para a dependência, art. 46 para a redução e art. 28 para o porte de uso pessoal) e a pegadinha do encaminhamento para tratamento.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **embriaguez** é a intoxicação aguda por álcool ou por substância de efeitos análogos. Para o Direito Penal, o que importa é o **efeito sobre a capacidade** de entender e de se determinar, e não a quantidade bebida. Como regra, a embriaguez **não exclui** a imputabilidade. A razão é de política criminal: quem se embriaga assume o risco de agir sem freios. A doutrina explica esse ponto pela **actio libera in causa** (ação livre na causa): se o agente se põe em embriaguez para cometer o crime, responde pelo fato, porque a decisão livre de se embriagar é o ato que lhe é imputado.\n\nO **art. 28, II**, do Código Penal fala em embriaguez **voluntária ou culposa**, pelo álcool ou substância de efeitos análogos. As exceções estão nos parágrafos. Se a embriaguez for **completa** e **proveniente de caso fortuito ou força maior** (por exemplo, bebida adulterada sem conhecimento do agente, ou medicamento de efeito inesperado), há **isenção** de pena (§ 1º). Se for **incompleta** nas mesmas circunstâncias, há **redução** de um a dois terços (§ 2º). Note que a lei usa o termo **completa** como ponto de corte, e por isso o perito precisa informar em que grau o agente estava ao tempo do fato.\n\nPara **drogas**, a Lei 11.343/2006 traz regra própria. O **art. 45** isenta de pena quem, **em razão da dependência**, ou sob efeito de droga proveniente de caso fortuito ou força maior, era **inteiramente incapaz** de entender o caráter ilícito do fato ou de se determinar de acordo com esse entendimento. No parágrafo único, o juiz pode determinar, na própria sentença, o encaminhamento do réu a tratamento médico adequado. O **art. 46** prevê redução de um terço a dois terços quando a capacidade não era plena. Já o **art. 28** trata do **porte para consumo pessoal** e não prevê pena privativa de liberdade: as medidas são advertência sobre os efeitos das drogas, prestação de serviços à comunidade e medida educativa de comparecimento a programa ou curso. O § 7º manda o juiz determinar ao Poder Público que ofereça, gratuitamente, estabelecimento de saúde, de preferência ambulatorial.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Embriaguez e drogas: o que isenta, o que reduz e o que não muda',
          colunas: ['Situação', 'Base legal', 'Efeito', 'Pegadinha'],
          linhas: [
            ['Embriaguez voluntária ou culposa, pelo álcool', 'CP, art. 28, II', 'Não exclui a imputabilidade', 'Vale também para a embriaguez preordenada, pela actio libera in causa'],
            ['Embriaguez completa, por caso fortuito ou força maior', 'CP, art. 28, § 1º', 'Isenção de pena', 'Sem o fortuito, a embriaguez completa não isenta'],
            ['Embriaguez incompleta, por caso fortuito ou força maior', 'CP, art. 28, § 2º', 'Redução de um a dois terços', 'É redução, e não isenção'],
            ['Dependência, ou droga por caso fortuito, com incapacidade total', 'Lei 11.343/2006, art. 45', 'Isenção de pena; encaminhamento a tratamento pode ser determinado na sentença', 'O texto não fala em medida de segurança: fala em encaminhamento a tratamento médico'],
            ['Dependência, com capacidade não plena', 'Lei 11.343/2006, art. 46', 'Redução de um terço a dois terços', 'Redução, e não isenção'],
            ['Porte para consumo pessoal', 'Lei 11.343/2006, art. 28', 'Advertência, prestação de serviços ou medida educativa', 'Sem pena privativa de liberdade'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Álcool voluntário e lesão',
        enunciado:
          'Um homem decide beber antes de uma festa e, já embriagado, agride um vizinho com uma garrafa, causando lesão grave. A perícia confirma embriaguez completa. Ele alega inimputabilidade pela embriaguez. Qual é a resposta mais provável?',
        resolucao:
          'A embriaguez foi **voluntária**: o agente escolheu beber. Pelo art. 28, II, do Código Penal, ela **não exclui** a imputabilidade. O grau de embriaguez só importa quando é **proveniente de caso fortuito ou força maior** (§ 1º). Como não há fortuito, o agente responde pelo crime, sem isenção nem redução. O perito descreve o grau de embriaguez, mas a conclusão jurídica é do juiz: o fato é imputável.',
      },
      {
        tipo: 'atencao',
        texto:
          'A pegadinha mais repetida: **embriaguez completa não isenta sozinha**. A isenção do art. 28, § 1º, exige ao mesmo tempo que a embriaguez seja **completa** e **proveniente de caso fortuito ou força maior**. Sem o fortuito, a voluntária não exclui a imputabilidade, qualquer que seja o grau.',
      },
      {
        tipo: 'atencao',
        texto:
          'Na Lei de Drogas, a dependência **não isenta automaticamente**. O art. 45 exige que, ao tempo do fato, o agente estivesse inteiramente incapaz de entender o ilícito ou de se determinar, o que a perícia precisa comprovar. Quando a capacidade é apenas parcial, a regra é a redução do art. 46. Também é tema em aberto no STF a discussão sobre a natureza do porte para uso pessoal (RE 635.659); confira o estado atual antes de responder.',
      },
    ],
    fontes: [
      'BRASIL. Decreto-Lei nº 2.848/1940 (Código Penal), arts. 28 e 121, § 1º, texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
      'BRASIL. Lei nº 11.343, de 23 de agosto de 2006 (Lei de Drogas), arts. 28, 45 e 46, texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm',
      'Actio libera in causa e embriaguez preordenada: doutrina de Direito Penal (Parte Geral).',
    ],
    atualizadoEm: '2026-12-02',
  },
];
