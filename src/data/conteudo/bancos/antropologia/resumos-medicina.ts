import type { ResumoTema } from '../../../types';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- identificacao ---------- */
  {
    temaId: 'identificacao',
    titulo: 'Identidade e identificação',
    resumo:
      'A banca cobra a diferença entre identificação civil e criminal (CF/88, art. 5º, LVIII; Lei 12.037/2009), a Identificação Civil Nacional (Lei 13.444/2017) e os métodos de identificação humana, com ênfase no perfil biológico (sexo, idade e estatura) e no que cada método prova ou não prova.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **identificação** é o processo de atribuir a uma pessoa, viva ou morta, um conjunto de características que a torne singular. Em Antropologia Forense, ela aparece em duas dimensões. A **identificação civil** diz quem a pessoa é perante o Estado, por meio de registro e documentos. A **identificação criminal** vincula uma pessoa a um fato investigado e envolve processos como o datiloscópico e o fotográfico.\n\nA distinção tem base constitucional. Pelo art. 5º, LVIII, da Constituição Federal, “o civilmente identificado não será submetido a identificação criminal, salvo nas hipóteses previstas em lei”. A **Lei 12.037/2009** regulamenta essas hipóteses. Ela admite a identificação criminal, mesmo com documento apresentado, quando o documento tem rasura ou indício de falsificação, quando é insuficiente para identificar a pessoa de modo completo, quando há documentos de identidade distintos com informações conflitantes, quando a identificação é essencial às investigações por decisão judicial, entre outras hipóteses (art. 3º). A identificação criminal inclui o **processo datiloscópico** e o **fotográfico**, juntados aos autos (art. 5º). A coleta de material biológico para o **perfil genético** só ocorre nas hipóteses em que a lei a prevê (art. 5º, parágrafo único e §§ 1º e 2º).\n\nA **Identificação Civil Nacional** (ICN) foi criada pela **Lei 13.444/2017** para identificar o brasileiro nas relações com órgãos públicos e privados. Ela se apoia na base biométrica da Justiça Eleitoral, nos dados do registro civil (Sirc) e em outras informações de institutos de identificação. A lei cria o **Documento Nacional de Identidade** (DNI), com fé pública e validade em todo o território nacional (art. 8º). Nos novos documentos, adota o **CPF** como número único (art. 8º, § 6º). Esse número é um identificador administrativo: a prova de identidade continua dependendo dos dados biométricos e do registro civil.\n\nNa prática pericial, o problema é outro: identificar **restos humanos** sem nome. O perito parte do **perfil biológico**, que reúne sexo, idade, estatura e, com muita cautela, ancestralidade. O **sexo** é estimado sobretudo pela pelve (arco subpúbico, sulco pré-auricular) e, em menor grau, pelo crânio. A **idade** é estimada pelo grau de fusão das epífises, pelo desgaste da sínfise púbica e pela dentição; a precisão cai com a idade avançada. A **estatura** é calculada por fórmulas a partir dos ossos longos, como úmero, fêmur e tíbia, sempre com margem de erro. A ancestralidade é o item mais controverso e exige cautela técnica e ética.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Métodos de identificação humana: o que cada um prova',
          colunas: ['Método', 'Base', 'Força da prova', 'Limite ou pegadinha'],
          linhas: [
            ['Papiloscopia (datiloscopia)', 'Desenho das cristas papilares, classificado por Vucetich em arco, presilha interna, presilha externa e verticilo', 'Alta, quando há confronto com coleta confiável', 'Depende de impressões legíveis; em cadáver, a pele pode exigir preparo'],
            ['Odontologia legal', 'Arcada dentária, tratamentos e prontuários odontológicos', 'Alta, quando há registro ante mortem', 'Sem prontuário, o exame serve sobretudo para o perfil biológico'],
            ['DNA (perfil genético)', 'Marcadores genéticos', 'Muito alta para vínculo biológico', 'Exige material biológico e cadeia de custódia; gêmeos monozigóticos têm o mesmo perfil'],
            ['Sinais particulares', 'Tatuagens, cicatrizes, próteses, fraturas antigas', 'Média, como apoio', 'Não identificam sozinhos; a comparação exige registro prévio'],
            ['Perfil biológico', 'Sexo, idade, estatura e, com cautela, ancestralidade', 'Estima, não identifica', 'Estimativas com margem de erro; não dizem quem é a pessoa'],
            ['Documento de identidade', 'Registro civil e base biométrica (ICN)', 'Prova documental', 'Documento rasurado ou falsificado não basta: a Lei 12.037/2009, art. 3º, I, admite identificação criminal'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Restos esqueletizados',
        enunciado:
          'Em uma área de mata são encontrados ossos de um adulto. A pelve apresenta arco subpúbico amplo e sulco pré-auricular evidente, e o crânio tem proeminências discretas. Os ossos longos são compatíveis com um adulto jovem. Qual é o perfil estimado e o que ainda falta para identificar a pessoa?',
        resolucao:
          'A pelve com arco subpúbico amplo e sulco pré-auricular marcado sugere **sexo feminino**; o crânio de proeminências discretas reforça a estimativa, mas a pelve é a referência mais segura. A fusão das epífises e os ossos longos compatíveis com **adulto jovem** indicam a faixa etária. A estatura pode ser estimada por fórmula. Isso é **perfil biológico**, e não identificação. Para chegar à pessoa, é preciso comparar com registro ante mortem (odontológico, papiloscópico ou genético) ou com familiares, por DNA. Em prova, a alternativa que diz que o perfil biológico identifica a pessoa está errada.',
      },
      {
        tipo: 'atencao',
        texto:
          'A pegadinha clássica: **perfil biológico não identifica**. Sexo, idade e estatura são estimativas que reduzem o universo de possíveis pessoas, mas só a comparação com dados ante mortem confiáveis (papiloscopia, odontologia, DNA ou sinais particulares com registro) fecha a identificação. Sinais particulares, sozinhos, também não identificam.',
      },
      {
        tipo: 'atencao',
        texto:
          'Não confunda **identificação civil** com **identificação criminal**. Quem está civilmente identificado não será submetido à identificação criminal, salvo nas hipóteses previstas em lei (CF/88, art. 5º, LVIII; Lei 12.037/2009, art. 3º). Como a ICN cria um documento de fé pública, ela não autoriza, por si, a identificação criminal de quem já está identificado civilmente.',
      },
    ],
    fontes: [
      'BRASIL. Constituição da República Federativa do Brasil de 1988, art. 5º, LVIII. Planalto: https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
      'BRASIL. Lei nº 12.037, de 1º de outubro de 2009 (identificação criminal), arts. 1º, 3º, 5º e 6º, texto compilado. Planalto: https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12037.htm',
      'BRASIL. Lei nº 13.444/2017 (Identificação Civil Nacional), arts. 1º, 2º e 8º. Planalto: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13444.htm',
      'Perfil biológico, odontologia legal e papiloscopia (classificação de Vucetich): doutrina de Antropologia Forense e Papiloscopia.',
    ],
    atualizadoEm: '2026-12-02',
  },
];
