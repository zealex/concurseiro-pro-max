import type { ResumoTema } from '../../../types';
import { CP, CPP, JECRIM } from './fontes';

/** Resumos das provas reais (matéria geral): temas novos e bloco "Como cai nas provas". */
export const RESUMOS_PROVA: ResumoTema[] = [
  /* ---------- dp-crimes-pessoa ---------- */
  {
    temaId: 'dp-crimes-pessoa',
    titulo: 'Crimes contra a pessoa: lesão corporal e homicídio (noções)',
    resumo:
      'A banca cobra a gradação das lesões corporais (leve, grave, gravíssima e seguida de morte) e as formas de homicídio (simples, privilegiado, qualificado e culposo). A pegadinha troca um resultado de lesão grave por outro de gravíssima, ou uma causa de diminuição de pena por uma qualificadora.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **lesão corporal** é ofender a integridade corporal ou a saúde de alguém (art. 129 do CP). A pena cresce conforme o resultado. A **lesão leve** é a do caput. A **lesão grave** (§ 1º) ocorre com incapacidade para as ocupações habituais por mais de trinta dias, perigo de vida, debilidade permanente de membro, sentido ou função, ou aceleração de parto. A **lesão gravíssima** (§ 2º) traz incapacidade permanente para o trabalho, enfermidade incurável, perda ou inutilização de membro, sentido ou função, deformidade permanente ou aborto.\n\nSe a lesão resulta em morte que o agente não quis nem assumiu o risco de produzir, há a **lesão seguida de morte** (§ 3º). Nela, o dolo está na lesão e a culpa, no resultado: é o **preterdolo**.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Forma', 'Resultado', 'Pena (art. 129)'],
          linhas: [
            [
              'Leve',
              'Ofensa à integridade ou saúde, sem nenhuma das hipóteses dos §§ 1º a 3º',
              'Detenção de 3 meses a 1 ano (caput)',
            ],
            [
              'Grave',
              'Incapacidade para ocupações habituais por mais de 30 dias; perigo de vida; debilidade permanente de membro, sentido ou função; aceleração de parto (§ 1º)',
              'Reclusão de 1 a 5 anos',
            ],
            [
              'Gravíssima',
              'Incapacidade permanente para o trabalho; enfermidade incurável; perda ou inutilização de membro, sentido ou função; deformidade permanente; aborto (§ 2º)',
              'Reclusão de 2 a 8 anos',
            ],
            [
              'Seguida de morte',
              'Morte que o agente não quis nem assumiu o risco de produzir (§ 3º)',
              'Reclusão de 4 a 12 anos',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'O **homicídio** é matar alguém (art. 121). A forma simples tem reclusão de 6 a 20 anos. O **privilegiado** (§ 1º) é causa de **diminuição** de um sexto a um terço, quando o agente age por relevante valor social ou moral, ou sob domínio de violenta emoção, logo em seguida a injusta provocação da vítima. O **qualificado** (§ 2º) tem reclusão de 12 a 30 anos e traz motivos e meios como paga, motivo torpe ou fútil, emboscada, dissimulação e meio insidioso ou cruel. O **feminicídio**, homicídio contra a mulher por razões da condição de sexo feminino, é qualificadora do mesmo § 2º.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Forma', 'Efeito', 'Pena', 'Pegadinha'],
          linhas: [
            ['Simples', 'Matar alguém (caput)', 'Reclusão de 6 a 20 anos', 'Ponto de partida de todas as formas'],
            [
              'Privilegiado',
              'Causa de diminuição (§ 1º)',
              'Reduz a pena de 1/6 a 1/3',
              'Não muda a faixa da pena; relevante valor social não é qualificadora',
            ],
            [
              'Qualificado',
              'Qualificadoras (§ 2º)',
              'Reclusão de 12 a 30 anos',
              'Motivo fútil ou torpe e paga são qualificadoras',
            ],
            [
              'Culposo',
              'Imprudência, negligência ou imperícia (§ 3º)',
              'Detenção de 1 a 3 anos; aumento de 1/3 nos casos do § 4º',
              'Não admite tentativa',
            ],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'Lesão culposa (§ 6º): detenção de 2 meses a 1 ano. Lesão leve e lesão culposa dependem de **representação** (Lei 9.099/1995, art. 88); a violência doméstica tem tratamento próprio.',
          'Causas de aumento do culposo (§ 4º): inobservância de regra técnica de profissão, arte ou ofício; deixar de prestar imediato socorro à vítima ou de procurar diminuir as consequências do ato; fugir para evitar prisão em flagrante.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Grave ou gravíssima? Qualificado ou não?',
        enunciado:
          'Em uma briga, Mário lesiona Júlio, que fica com incapacidade para as ocupações habituais por 45 dias. Em outro caso, Tiago mata alguém mediante paga. Classifique a lesão e a qualificadora.',
        resolucao:
          'Mário responde por lesão corporal **grave** (art. 129, § 1º, I), pois a incapacidade para as ocupações habituais passou de trinta dias. Se a incapacidade fosse permanente para o trabalho, seria **gravíssima** (§ 2º, I). Tiago responde por homicídio **qualificado** pela paga ou promessa de recompensa (art. 121, § 2º, I), e a faixa da pena sobe para 12 a 30 anos.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas repetidas: (a) lesão **grave** tem “debilidade permanente” de função, e lesão **gravíssima** tem “perda ou inutilização” de função; (b) o **privilegiado** diminui a pena e o **qualificado** muda a faixa: relevante valor social é privilégio, e motivo torpe é qualificadora; (c) na lesão seguida de morte há dolo na lesão e culpa no resultado; (d) homicídio culposo não admite tentativa; (e) lesão leve e lesão culposa dependem de representação, e a violência doméstica tem regra própria.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a amostra tem 4 questões, pouco volume, mas com padrão claro. Os itens trabalham a diferença entre lesão grave e gravíssima, o que é debilidade permanente de função (grave) e o que é perda de função (gravíssima), e as causas de aumento ou diminuição de pena. Uma questão cobra a lesão grave com redução da capacidade mastigatória; outra, a incapacidade superior a trinta dias. Duas questões de FUNCAB 2011 tratam do momento da morte, ligado à morte encefálica, e da honra como bem jurídico protegido nos crimes de calúnia, difamação e injúria. O erro típico é trocar a faixa de pena ou o resultado da lesão.',
      },
    ],
    fontes: [CP, JECRIM],
    atualizadoEm: '2026-12-11',
  },

  /* ---------- dp-criminologia ---------- */
  {
    temaId: 'dp-criminologia',
    titulo: 'Criminologia: teorias, prevenção e política criminal (noções)',
    resumo:
      'A banca cobra as escolas e teorias criminológicas em itens que trocam o autor ou o conceito: o livre-arbítrio da Escola Clássica e o determinismo da Positiva, a anomia, o etiquetamento e as janelas quebradas. Também cobra os níveis de prevenção e a vitimologia.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **criminologia** é uma ciência **empírica e interdisciplinar**, que estuda o crime, o criminoso, a vítima e o controle social com base na observação dos fatos. O direito penal diz o que é crime e qual é a pena; a criminologia investiga por que o crime acontece e como preveni-lo.\n\nA **Escola Clássica**, de Beccaria, parte do **livre-arbítrio**: os homens são iguais e racionais, e o crime é escolha. A **Escola Positiva**, de Lombroso, Ferri e Garofalo, parte do **determinismo**: o crime é fato natural, explicado por fatores antropológicos, físicos e sociais. Lombroso falava em “criminoso nato”; Ferri ampliou a explicação para fatores sociais e físicos.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Escola ou teoria', 'Ideia central', 'Autor', 'Pegadinha'],
          linhas: [
            ['Escola Clássica', 'Livre-arbítrio; pena como retribuição e prevenção', 'Beccaria', 'Não é determinista'],
            [
              'Escola Positiva',
              'Determinismo; crime como fato natural',
              'Lombroso, Ferri e Garofalo',
              'Não aceita o livre-arbítrio como base do crime',
            ],
            [
              'Anomia',
              'Falta de normas (Durkheim) ou tensão entre metas e meios (Merton)',
              'Durkheim e Merton',
              'Em Merton, o foco é a tensão, e não a ausência de normas',
            ],
            [
              'Etiquetamento',
              'O crime é rótulo aplicado pelas instâncias de controle',
              'Becker',
              'Não é qualidade intrínseca da conduta',
            ],
            [
              'Janelas quebradas',
              'Desordem não reprimida incentiva crimes mais graves',
              'Wilson e Kelling',
              'Foca a repressão de pequenas infrações, e não a pena máxima',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **vitimologia** estuda o papel da vítima no crime, inclusive o comportamento inconsciente que a torna mais exposta. A **co-culpabilidade** é tese doutrinária, de Zaffaroni, não expressa no CP: a sociedade e o Estado também respondem pelo crime, o que deve refletir na culpabilidade de quem teve menos oportunidades.',
      },
      {
        tipo: 'lista',
        itens: [
          'Prevenção **primária**: ações sociais e educacionais, antes do crime, sobre suas causas.',
          'Prevenção **secundária**: atuação sobre situações de risco já identificadas, como policiamento e programas em áreas críticas.',
          'Prevenção **terciária**: intervenção após o crime, com punição e ressocialização do condenado.',
          'Causas **endógenas** estão no indivíduo, como disfunções hormonais e psicoses puerperais; **exógenas** são as do meio social.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'De qual escola é a ideia?',
        enunciado:
          'Julgue: (1) para a Escola Clássica, o crime decorre do livre-arbítrio do homem; (2) para a Escola Positiva, o delito é fato natural que decorre de fatores sociais, físicos ou biológicos; (3) a vitimologia não considera o comportamento inconsciente da vítima.',
        resolucao:
          '(1) Certo: o livre-arbítrio é a base da Escola Clássica. (2) Certo: a Positiva vê o delito como fato natural, condicionado por fatores antropológicos, sociais e físicos. (3) Errado: a vitimologia estuda justamente a participação da vítima, inclusive a inconsciente.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas repetidas: (a) livre-arbítrio é da Clássica; determinismo é da Positiva; (b) a vitimologia **inclui** o comportamento inconsciente da vítima; (c) a co-culpabilidade é tese doutrinária, e não está expressa no CP; (d) a criminologia é ciência **empírica**, e não um estudo só de lei; (e) o ato infracional cometido por adolescente também é objeto de estudo da criminologia.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Como cai nas provas:** a amostra tem 9 questões, quase todas de uma única prova (FUNCAB 2011), em itens de certo ou errado sobre o mesmo texto. O padrão é a troca de escola e de causa: o livre-arbítrio atribuído à Positiva, o determinismo atribuído à Clássica, a vitimologia sem o comportamento inconsciente e a afirmação de que o ato infracional fica fora do estudo criminológico. Os itens verdadeiros são as definições: criminologia empírica e interdisciplinar, causas endógenas e co-culpabilidade. Se a banca citar uma escola, confirme a causa que ela defende antes de julgar o item.',
      },
    ],
    fontes: [
      'Doutrina: Cesare Beccaria, Dos delitos e das penas (1764); Robert K. Merton, Social Structure and Anomie (1938); Howard Becker, Outsiders (1963)',
    ],
    atualizadoEm: '2026-12-11',
  },

  /* ---------- dp-patrimonio ---------- */
  {
    temaId: 'dp-patrimonio',
    titulo: 'Crimes contra o patrimônio (noções)',
    resumo:
      'A banca cobra a distinção entre furto, roubo, estelionato, apropriação indébita e dano, além das majorantes e dos privilégios. A pegadinha troca violência por fraude e posse legítima por subtração.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Os crimes contra o patrimônio protegem a propriedade e a posse. O critério que mais cai é o **meio de execução**. No **furto** (art. 155), o agente **subtrai** coisa alheia móvel, sem violência. No **roubo** (art. 157), a subtração ocorre com **grave ameaça ou violência**, ou com meio que reduza a vítima à impossibilidade de resistência. No **estelionato** (art. 171), a vítima é **induzida a erro** e entrega o bem. Na **apropriação indébita** (art. 168), a coisa já estava na posse legítima do agente, que passa a agir como dono. No **dano** (art. 163), o agente destrói, inutiliza ou deteriora coisa alheia.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Crime', 'Meio', 'Pena (caput)', 'Pegadinha'],
          linhas: [
            [
              'Furto',
              'Subtração sem violência ou grave ameaça',
              'Reclusão de 1 a 4 anos e multa',
              'Com fraude, continua furto (qualificado), e não estelionato',
            ],
            [
              'Roubo',
              'Violência, grave ameaça ou meio que reduza a resistência',
              'Reclusão de 4 a 10 anos e multa',
              'Se a violência não serve para subtrair, não há roubo',
            ],
            [
              'Estelionato',
              'Indução ou manutenção da vítima em erro, que entrega o bem',
              'Reclusão de 1 a 5 anos e multa',
              'A vítima entrega o bem; no furto mediante fraude, não',
            ],
            [
              'Apropriação indébita',
              'Inversão do título da posse legítima',
              'Reclusão de 1 a 4 anos e multa',
              'Pressupõe posse legítima anterior',
            ],
            [
              'Dano',
              'Destruir, inutilizar ou deteriorar coisa alheia',
              'Detenção de 1 a 6 meses ou multa',
              'Pena bem menor que a do furto',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **pena do furto** simples é de reclusão de 1 a 4 anos, com multa (art. 155, caput). O **furto noturno**, praticado durante o repouso noturno, tem aumento de um terço (§ 1º). O **furto privilegiado**, de agente primário e coisa de pequeno valor, permite ao juiz aplicar só multa ou reduzir a pena de um terço a dois terços (§ 2º). O **furto qualificado** (§ 4º) tem reclusão de 2 a 8 anos e inclui o emprego de fraude.\n\nO **roubo** simples tem reclusão de 4 a 10 anos, com multa (art. 157, caput). A pena é majorada quando há restrição da liberdade da vítima, entre outras hipóteses (§ 2º, V).',
      },
      {
        tipo: 'exemplo',
        titulo: 'Furto ou roubo?',
        enunciado:
          'Julgue: (1) quem subtrai o celular de alguém, durante a distração da vítima e sem violência, comete furto; (2) quem, após imobilizar a vítima, subtrai seus pertences comete roubo, e a restrição da liberdade da vítima majora a pena.',
        resolucao:
          '(1) Certo: subtração sem violência ou grave ameaça é furto (art. 155). (2) Certo: a imobilização é violência, então é roubo (art. 157), e manter a vítima sob restrição de liberdade é causa de aumento (§ 2º, V).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas repetidas: (a) violência ou grave ameaça é o divisor entre furto e roubo; (b) fraude no furto é furto qualificado, e a vítima não entrega o bem; no estelionato, a vítima é induzida a entregar; (c) apropriação indébita pressupõe posse legítima anterior; (d) o furto privilegiado exige primariedade e coisa de pequeno valor, e o juiz pode aplicar só multa; (e) roubo seguido de morte é latrocínio, com pena própria e natureza de crime hediondo: não confunda com roubo majorado.',
      },
    ],
    fontes: [CP],
    atualizadoEm: '2026-12-11',
  },

  /* ---------- dp-fe-publica ---------- */
  {
    temaId: 'dp-fe-publica',
    titulo: 'Crimes contra a fé pública (noções)',
    resumo:
      'A banca cobra as falsidades documentais e ideológicas, o uso de documento falso e o uso indevido de símbolos oficiais. A pegadinha troca falsificação material por ideológica, e documento público por particular, o que muda a pena.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **fé pública** é a confiança que a sociedade deposita em certos documentos, marcas e moedas. Por isso a lei pune quem os falsifica. A **falsificação material** (arts. 297 e 298) altera a forma do documento ou cria um documento falso: o papel parece verdadeiro, mas não é. A **falsidade ideológica** (art. 299) mantém a forma, mas insere declaração falsa ou diversa da que devia constar, com o fim de prejudicar direito, criar obrigação ou alterar fato juridicamente relevante. O documento é verdadeiro na forma e falso no conteúdo.',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Crime', 'Conduta', 'Pena', 'Pegadinha'],
          linhas: [
            [
              'Falsificação de documento público (art. 297)',
              'Falsificar ou alterar documento público',
              'Reclusão de 2 a 6 anos e multa',
              'Documento de órgão público é público; o de empresa particular, não',
            ],
            [
              'Falsificação de documento particular (art. 298)',
              'Falsificar ou alterar documento particular',
              'Reclusão de 1 a 5 anos e multa',
              'A pena é menor que a do documento público',
            ],
            [
              'Falsidade ideológica (art. 299)',
              'Inserir declaração falsa ou diversa, com o fim específico do tipo',
              'Reclusão de 1 a 5 anos e multa (público); 1 a 3 anos (particular)',
              'A forma do documento é verdadeira; o conteúdo mente',
            ],
            [
              'Uso de documento falso (art. 304)',
              'Fazer uso de documento falso',
              'Mesma pena da falsificação ou da falsidade',
              'Quem usa responde mesmo sem ter falsificado',
            ],
            [
              'Moeda falsa (art. 289)',
              'Fabricar, emitir ou introduzir em circulação moeda falsa',
              'Reclusão de 3 a 12 anos e multa',
              'É crime de moeda, não de documento',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A lei também protege símbolos oficiais. O art. 296, § 1º, III, pune quem usa indevidamente marcas, logotipos, siglas ou símbolos identificadores de órgãos da administração pública, o que a banca costuma apresentar como alternativa correta em questões sobre o tema.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Material ou ideológica?',
        enunciado:
          'Um servidor insere declaração falsa em documento público, para criar direito a favor de terceiro. O documento não foi forjado: é o original, com conteúdo mentiroso. Qual crime?',
        resolucao:
          'Falsidade ideológica (art. 299). O documento não é falsificado na forma; o que é falso é o conteúdo, inserido com o fim de criar direito. Se o servidor tivesse forjado o documento inteiro, o crime seria a falsificação de documento público (art. 297).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas repetidas: (a) a falsidade **ideológica** mantém a forma do documento, e a **material** não; (b) documento **público** tem pena maior que o **particular**; (c) o uso de documento falso é punido, mesmo sem a falsificação; (d) a falsidade ideológica exige o fim específico de prejudicar direito, criar obrigação ou alterar fato juridicamente relevante; (e) símbolos de órgãos públicos são protegidos pelo art. 296, § 1º, III, e não pelo art. 297.',
      },
    ],
    fontes: [CP],
    atualizadoEm: '2026-12-11',
  },

  /* ---------- dpp-juri ---------- */
  {
    temaId: 'dpp-juri',
    titulo: 'Tribunal do júri: competência, plenário e procedimento',
    resumo:
      'A banca cobra a competência do júri, o rito bifásico (pronúncia e julgamento), a composição do Conselho de Sentença e a maioria de votos. A pegadinha troca pronúncia por condenação e impronúncia por absolvição sumária.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **Tribunal do Júri** julga os **crimes dolosos contra a vida**, consumados ou tentados: homicídio, induzimento, instigação ou auxílio ao suicídio, infanticídio e aborto (CF/88, art. 5º, XXXVIII, d; CPP, art. 74, § 1º). A Constituição garante, ainda, a **plenitude de defesa**, o **sigilo das votações** e a **soberania dos veredictos**. Homicídio culposo e crimes de outra natureza não vão ao júri.',
      },
      {
        tipo: 'texto',
        texto:
          'O procedimento é **bifásico**. Na **primeira fase**, o juiz togado decide se o réu vai a júri: **pronuncia**, se há prova da materialidade e **indícios suficientes de autoria** (art. 413); **impronuncia**, se não há indícios de autoria ou prova da materialidade (art. 414); ou **absolve sumariamente**, nas hipóteses do art. 415. A pronúncia **não é condenação**: é decisão interlocutória mista, que só admite o julgamento pelo júri.\n\nNa **segunda fase**, o Conselho de Sentença, formado por **sete jurados** sorteados entre os alistados (art. 447), decide os quesitos. Os jurados são cidadãos maiores de 18 anos de notória idoneidade (art. 436), e a decisão se toma por **maioria de votos** (art. 489).',
      },
      {
        tipo: 'tabela',
        tabela: {
          colunas: ['Decisão', 'Quando', 'Efeito', 'Pegadinha'],
          linhas: [
            [
              'Pronúncia (art. 413)',
              'Prova da materialidade e indícios suficientes de autoria',
              'Leva o réu ao júri',
              'Não é condenação; o juiz não decide o mérito',
            ],
            [
              'Impronúncia (art. 414)',
              'Falta prova da materialidade ou indício de autoria',
              'Encerra a fase, sem julgar o mérito',
              'Não é absolvição; pode haver nova denúncia com novas provas',
            ],
            [
              'Absolvição sumária (art. 415)',
              'Provada a inexistência do fato, a não autoria, o fato atípico ou causa de isenção ou exclusão do crime',
              'Encerra o processo com julgamento de mérito',
              'Dúvida razoável vai ao júri',
            ],
            [
              'Desclassificação (art. 419)',
              'Crime que não é doloso contra a vida',
              'O juiz togado julga o caso',
              'O júri não julga o crime desclassificado',
            ],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Pronúncia ou condenação?',
        enunciado:
          'Julgue: (1) a pronúncia é uma condenação provisória, porque o juiz já reconhece a autoria; (2) o homicídio culposo é julgado pelo Tribunal do Júri, por ser crime contra a vida.',
        resolucao:
          '(1) Errado: a pronúncia não condena; é decisão interlocutória que admite a acusação e manda o réu a júri, sem julgar o mérito. (2) Errado: o homicídio culposo não é doloso, e só os crimes dolosos contra a vida vão ao júri (CF/88, art. 5º, XXXVIII, d).',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas repetidas: (a) pronúncia **não** é condenação, e impronúncia **não** é absolvição; (b) o júri julga crimes **dolosos** contra a vida, e o culposo não vai; (c) o Conselho de Sentença tem **sete** jurados, e a maioria de votos decide; (d) o juiz togado **preside** o júri, mas não vota o mérito; (e) a **soberania dos veredictos** impede que o juiz substitua a decisão dos jurados quanto ao mérito.',
      },
    ],
    fontes: [CP, CPP],
    atualizadoEm: '2026-12-11',
  },
];
