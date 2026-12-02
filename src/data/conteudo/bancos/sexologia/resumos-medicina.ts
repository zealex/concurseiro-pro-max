import type { ResumoTema } from '../../../types';

const ATUALIZADO = '2026-12-02';
const CP = 'Código Penal (Decreto-Lei 2.848/1940), arts. 123 a 128, 213, 215-A, 217-A, 218-C e 225, Planalto';
const CPP = 'CPP (Decreto-Lei 3.689/1941), arts. 158 e 167 (exame de corpo de delito), Planalto';
const L12015 = 'Lei 12.015/2009 (crimes contra a dignidade sexual), Planalto';
const L13718 = 'Lei 13.718/2018 (importunação sexual, divulgação de cena de estupro e ação penal pública incondicionada), Planalto';
const L12845 = 'Lei 12.845/2013 (atendimento às vítimas de violência sexual), Planalto; conferir a versão vigente, alterada em 2026';
const SUMULA_593 = 'Súmula 593 do STJ (Terceira Seção, 2017), stj.jus.br';
const ADPF_54 = 'ADPF 54 (STF, 2012), anencefalia: conferir a ementa no portal do STF';
const CID_OMS = 'OMS, CID-10: O95 (morte materna) e O96 (morte materna tardia)';
const CROCE = 'Doutrina: Croce & Croce Jr., Manual de Medicina Legal (sexologia forense)';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- crimes-sexuais ---------- */
  {
    temaId: 'crimes-sexuais',
    titulo: 'Crimes contra a dignidade sexual: estupro, estupro de vulnerável e importunação',
    resumo:
      'A banca cobra as penas do estupro (art. 213) e do estupro de vulnerável (art. 217-A), a irrelevância do consentimento do menor de 14 anos (Súmula 593 do STJ), a diferença entre estupro e importunação sexual e a ação penal pública incondicionada.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Os **crimes contra a dignidade sexual** estão no Título VI do Código Penal, reformulado pela **Lei 12.015/2009** e ampliado pela **Lei 13.718/2018**. O bem jurídico é a liberdade sexual, e o Código protege também a vulnerabilidade de quem não pode consentir. A banca cobra a distinção entre a **conjunção carnal** (cópula vaginal) e o **ato libidinoso** (qualquer outro ato de conotação sexual). Os dois integram o mesmo tipo de estupro, mas o laudo precisa descrever cada um.\n\nO **estupro** (art. 213) é constranger alguém, mediante **violência ou grave ameaça**, a ter conjunção carnal ou a praticar outro ato libidinoso. A pena é de **reclusão de 6 a 10 anos**. Se da conduta resulta **lesão corporal de natureza grave**, ou se a vítima tem entre 14 e 18 anos, a pena sobe para **8 a 12 anos**. Se resulta **morte**, a reclusão é de **12 a 30 anos**.',
      },
      {
        tipo: 'texto',
        texto:
          'O **estupro de vulnerável** (art. 217-A) pune a conjunção carnal ou outro ato libidinoso com **menor de 14 anos**, sem necessidade de violência ou grave ameaça. A vulnerabilidade é **absoluta**: a lei presume a incapacidade de consentir, e nem o consentimento, nem a experiência sexual anterior, nem o namoro com o agente afastam o crime. A **Súmula 593 do STJ** consolidou esse entendimento. A mesma pena vale para quem pratica o ato com alguém que, por enfermidade ou deficiência mental, não tem discernimento, ou que, por outra causa, não pode oferecer resistência. A pena-base é de **reclusão de 10 a 18 anos**, e os §§ 3º e 4º elevam o patamar quando há lesão grave ou morte.\n\nA **importunação sexual** (art. 215-A) é praticar, sem a anuência da vítima, ato libidinoso para satisfazer a própria lascívia ou a de terceiro. A pena é de **reclusão de 1 a 5 anos**, se o ato não constitui crime mais grave. A **divulgação de cena de estupro** (art. 218-C) tem pena de **reclusão de 4 a 10 anos**, com aumento de 1/3 a 2/3 em certas hipóteses, como relação de afeto com a vítima ou finalidade de vingança ou humilhação.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Crimes sexuais: conduta, pena e pegadinha',
          colunas: ['Crime', 'Conduta resumida', 'Pena', 'Pegadinha'],
          linhas: [
            ['Estupro (art. 213)', 'Constranger, com violência ou grave ameaça, a conjunção carnal ou outro ato libidinoso', 'Reclusão de 6 a 10 anos; de 8 a 12 com lesão grave ou vítima de 14 a 18 anos; de 12 a 30 se houver morte', 'Violência ou grave ameaça são elementos do tipo; sem elas, o caso pode ser estupro de vulnerável'],
            ['Estupro de vulnerável (art. 217-A)', 'Conjunção carnal ou ato libidinoso com menor de 14 anos, ou com pessoa sem discernimento', 'Reclusão de 10 a 18 anos, com aumento para lesão grave ou morte', 'Consentimento e namoro são irrelevantes (Súmula 593 do STJ)'],
            ['Importunação sexual (art. 215-A)', 'Ato libidinoso sem anuência, para satisfazer lascívia própria ou de terceiro', 'Reclusão de 1 a 5 anos, se não houver crime mais grave', 'Não há violência nem grave ameaça; com elas, o caso é estupro'],
            ['Divulgação de cena de estupro (art. 218-C)', 'Divulgar, por qualquer meio, registro de cena de estupro ou de sexo sem consentimento', 'Reclusão de 4 a 10 anos, com aumento de 1/3 a 2/3 em certas hipóteses', 'É crime autônomo, com pena própria, e não se confunde com o estupro'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Vulnerabilidade absoluta:** menor de 14 anos. Consentimento e relação amorosa não afastam o crime (Súmula 593 do STJ).',
          '**Violência ou grave ameaça:** elemento do estupro (art. 213), mas não do estupro de vulnerável (art. 217-A).',
          '**Ação penal:** pública incondicionada nos Capítulos I e II do Título VI, sem necessidade de representação da vítima (art. 225, com redação da Lei 13.718/2018).',
          '**Vestígios:** o exame de corpo de delito é indispensável quando a infração deixa vestígios, e a confissão não o supre (CPP, art. 158). A prova testemunhal só supre a falta se os vestígios desapareceram (art. 167).',
          '**Atendimento à vítima:** a Lei 12.845/2013 obriga o SUS a atender a vítima de forma imediata, com profilaxias e coleta de vestígios, e o atendimento não depende da decisão de denunciar. A versão vigente deve ser conferida, porque a lei foi alterada em 2026.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Vulnerabilidade absoluta',
        enunciado:
          'Adolescente de 13 anos, com namorado de 19 anos, mantém conjunção carnal com ele, com a concordância da família e sem qualquer violência. Como deve ser classificado o fato, e qual a relevância do consentimento da vítima?',
        resolucao:
          'Estupro de vulnerável (art. 217-A), porque a vítima tem menos de 14 anos. O **consentimento** da vítima, a concordância da família e a **relação amorosa** são irrelevantes: a lei presume a incapacidade de consentir, e a Súmula 593 do STJ confirma. A ausência de violência, que seria elemento do estupro comum, também não afasta a tipicidade. O caso é de ação penal pública incondicionada.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) violência ou grave ameaça é elemento do estupro (art. 213), e não do estupro de vulnerável (art. 217-A). (b) Menor de 14 anos: o consentimento é irrelevante, inclusive com namoro ou experiência sexual prévia. (c) Importunação sexual é ato libidinoso sem anuência e sem violência ou grave ameaça; com elas, o caso é estupro. (d) A ação penal é pública incondicionada, sem depender de representação da vítima. (e) Divulgação de cena de estupro (art. 218-C) é crime autônomo, com pena própria.',
      },
    ],
    fontes: [CP, L12015, L13718, SUMULA_593, L12845],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- himenologia ---------- */
  {
    temaId: 'himenologia',
    titulo: 'Himenologia e conjunção carnal: o que o exame prova',
    resumo:
      'A banca cobra o conceito de conjunção carnal, a classificação dos tipos de himen e o ponto central de que a integridade ou a ruptura do himen não prova nem exclui, por si só, a conjunção carnal.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Para a perícia sexológica, **conjunção carnal** é a cópula vaginal, isto é, a introdução do pênis na vagina, ainda que sem ejaculação. Ela é uma das formas do estupro (art. 213). Desde a Lei 12.015/2009, a conjunção carnal e o ato libidinoso integram o mesmo tipo penal, e a perícia precisa distingui-los. Por isso, o laudo não se limita a responder se houve conjunção carnal: ele descreve os sinais de ato sexual e os elementos de prova, e deixa a conclusão ao juízo quando ela depender de outros dados.\n\nO **himen** é uma membrana que circunda parcialmente o introito vaginal. Sua forma varia, e a doutrina costuma citar os tipos **anular**, **semilunar**, **crescentiforme**, **cribriforme**, **septado** e **imperfurado**. O himen também pode ser **complacente**, elástico, que se distende sem romper mesmo após relação sexual.',
      },
      {
        tipo: 'texto',
        texto:
          'A banca cobra o princípio central: **a integridade do himen não exclui a conjunção carnal, e a ruptura não a prova por si só**. Há himens complacentes que se distendem, e há ruptura por causas que não são sexuais, como atividade física intensa, uso de tampões, masturbação, exame ginecológico ou traumas. Por isso, o perito analisa o conjunto: lesões em região genital e perigenital (escoriações, equimoses, lacerações ou edemas), vestígios biológicos quando ainda colhíveis e a história clínica, com as observações registradas no laudo.',
      },
      {
        tipo: 'texto',
        texto:
          'O exame de conjunção segue as regras gerais do **exame de corpo de delito**. O CPP exige o exame direto ou indireto quando a infração deixa vestígios, e a confissão do acusado não o supre (art. 158). Lesões e vestígios têm janela de tempo, porque cicatrizam e se degradam, por isso o exame deve ser feito em tempo útil. A coleta de material para DNA e para as demais análises é feita conforme a Lei 12.845/2013 e as normas técnicas do Ministério da Saúde, e a versão vigente da lei deve ser conferida.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Tipos de himen e o que a banca espera saber',
          colunas: ['Tipo', 'Forma', 'Pegadinha'],
          linhas: [
            ['Anular', 'Abertura circular, no centro do introito', 'Forma normal, sem valor probatório por si só'],
            ['Semilunar', 'Abertura em meia-lua, na porção posterior', 'A forma não indica se houve conjunção carnal'],
            ['Crescentiforme', 'Membrana em forma de crescente', 'A descrição do tipo deve vir junto com os demais achados'],
            ['Cribriforme', 'Membrana com múltiplas aberturas pequenas', 'Pode dificultar a avaliação; o perito registra o que observou'],
            ['Septado', 'Membrana dividida por um septo central', 'Achado anatômico, que não prova nem exclui o ato'],
            ['Imperfurado', 'Membrana sem abertura', 'Condição de origem congênita, sem relação direta com a prova do ato'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Conjunção carnal x ato libidinoso:** o laudo descreve os achados de cada um, e a conclusão segue os quesitos formulados.',
          '**Integridade do himen:** não exclui a conjunção carnal, por causa da complacência ou de outras condições anatômicas.',
          '**Ruptura:** não prova a conjunção carnal por si só, porque há causas não sexuais.',
          '**Lesões genitais e perigenitais:** equimoses, escoriações, lacerações e edemas, com descrição topográfica e data estimada.',
          '**Tempo:** lesões e vestígios têm janela de tempo; quanto mais tardio o exame, menor a chance de encontrá-los.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Himen íntegro',
        enunciado:
          'Exame realizado três dias após um fato relatado como estupro mostra himen íntegro, sem lesões genitais visíveis. Um quesito pergunta se a integridade do himen descarta a conjunção carnal. Como responder?',
        resolucao:
          'Não. A integridade do himen **não exclui** a conjunção carnal, porque há himens complacentes que se distendem sem romper, e lesões podem cicatrizar. A resposta do laudo deve ser técnica: os achados não confirmam nem excluem a conjunção; o perito registra a ausência de lesões visíveis, a data do exame e as limitações da análise. A banca cobra essa distinção, porque ausência de prova não é prova de ausência.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) himen íntegro não exclui conjunção carnal. (b) Himen rompido não prova conjunção carnal por si só; há causas não sexuais. (c) Conjunção carnal é cópula vaginal; outros atos sexuais são ato libidinoso. (d) Os tipos de himen são descrição anatômica, sem valor probatório por si só. (e) O exame de corpo de delito é indispensável quando há vestígios, e a confissão não o supre (CPP, art. 158).',
      },
    ],
    fontes: [CP, CPP, L12845, CROCE],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- gravidez-parto ---------- */
  {
    temaId: 'gravidez-parto',
    titulo: 'Gravidez, parto e puerpério: sinais, período puerperal e morte materna',
    resumo:
      'A banca cobra os sinais de gravidez classificados em presuntivos, prováveis e certos, a distinção entre parto e puerpério e o conceito de morte materna segundo a OMS (até 42 dias após o término da gestação), com a morte materna tardia depois desse marco.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **gravidez** se diagnostica por sinais classificados em três grupos. Os **sinais presuntivos** são subjetivos e inespecíficos, como amenorreia, náuseas, aumento das mamas e alterações urinárias. Os **sinais prováveis** são observados pelo examinador, mas podem ocorrer fora da gravidez: aumento do volume uterino, **sinal de Hegar** (amolecimento do istmo do colo), **sinal de Goodell** (amolecimento do colo), **sinal de Chadwick** (coloração violácea da vagina e da vulva) e contrações indolores (**Braxton Hicks**). Os **sinais certos** comprovam a gestação: percepção de movimentos fetais pelo examinador, identificação da **frequência cardíaca fetal** e visualização do feto pela ultrassonografia.\n\nA banca cobra a hierarquia: sinal presuntivo não comprova gravidez, o provável é sugestivo e só o certo afirma a gestação. A idade gestacional e a data provável do parto são estimativas do perito, feitas pela história e pelo exame.',
      },
      {
        tipo: 'texto',
        texto:
          'O **parto** é a expulsão do produto da concepção. O **puerpério** é o período que se segue ao parto, em que o organismo materno retorna ao estado anterior à gestação. A doutrina o divide em **imediato**, **tardio** e **remoto**, e os limites exatos variam entre os autores; por isso, a banca costuma cobrar o marco da OMS, e não uma divisão doutrinária.\n\nPara a estatística de mortalidade, a **morte materna** é a morte de uma mulher **durante a gestação ou até 42 dias após o término da gestação**, independentemente da duração ou do local da gravidez (CID-10, código O95). A **morte materna tardia** é a que ocorre do 43º dia até antes de um ano do fim da gestação (código O96), desde que haja vínculo causal com o processo gravídico-puerperal.',
      },
      {
        tipo: 'texto',
        texto:
          'Na perícia, a morte materna pode ser tratada como morte violenta ou suspeita quando há indício de causa criminal, como aborto provocado ou violência, e nesse caso exige investigação e necropsia. A banca cobra a diferença entre o conceito de **vigilância em saúde** (morte materna, para estatística) e a **responsabilidade penal**, que exige prova de conduta e de nexo. Em qualquer caso, o médico que acompanhou a gestação e o parto não atesta a morte sem verificá-la pessoalmente, como em qualquer óbito de paciente sob assistência.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Sinais de gravidez: grupo e valor probatório',
          colunas: ['Grupo', 'Exemplos', 'Valor', 'Pegadinha'],
          linhas: [
            ['Presuntivos', 'Amenorreia, náuseas, aumento das mamas', 'Subjetivos e inespecíficos', 'Não comprovam gravidez; podem ocorrer sem gestação'],
            ['Prováveis', 'Sinal de Hegar, sinal de Goodell, sinal de Chadwick, aumento do volume uterino', 'Observados pelo examinador', 'Podem ocorrer fora da gravidez; são sugestivos, não definitivos'],
            ['Certos', 'Movimentos fetais percebidos pelo examinador, frequência cardíaca fetal, feto visualizado ao ultrassom', 'Comprovam a gestação', 'Confirmam a gravidez, mas a idade gestacional continua sendo estimativa'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Morte materna (OMS, O95):** durante a gestação ou até 42 dias após o término.',
          '**Morte materna tardia (O96):** do 43º dia até antes de um ano, com vínculo causal com a gestação ou o parto.',
          '**Puerpério:** imediato, tardio e remoto; os limites variam entre os autores.',
          '**Sinais certos:** movimentos fetais percebidos pelo examinador, frequência cardíaca fetal e feto visualizado ao ultrassom.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Quando a morte materna exige investigação',
        enunciado:
          'Mulher de 28 anos morre 30 dias após um parto normal, com quadro de hemorragia. Não há indício de violência. Como a morte é classificada, e qual prazo define se ela é morte materna ou morte materna tardia?',
        resolucao:
          'Morte materna, porque ocorreu dentro de 42 dias após o término da gestação, independentemente da causa (CID-10, O95). A morte materna tardia começa no 43º dia, e por isso não se aplica ao caso. Se houvesse indício de causa criminal, o caso iria à investigação, com necropsia e encaminhamento ao IML; a classificação de vigilância não substitui a apuração penal.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) sinal presuntivo não comprova gravidez; só o sinal certo afirma a gestação. (b) Puerpério não tem limite único na doutrina; o marco da OMS é de 42 dias para a morte materna. (c) Morte materna tardia começa no 43º dia e vai até um ano, com vínculo causal. (d) Morte materna é conceito de vigilância em saúde; não define responsabilidade penal. (e) Morte de gestante em contexto de aborto ou violência segue as regras de morte violenta e necropsia.',
      },
    ],
    fontes: [CID_OMS, CROCE],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- aborto-infanticidio ---------- */
  {
    temaId: 'aborto-infanticidio',
    titulo: 'Aborto e infanticídio: figuras, penas e hipóteses legais',
    resumo:
      'A banca cobra as figuras de aborto (arts. 124 a 127), as hipóteses em que o aborto não é punido (art. 128, I e II, e a anencefalia pela ADPF 54), e a diferença entre infanticídio (art. 123, sob estado puerperal) e homicídio.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **aborto** é a interrupção da gravidez com a morte do produto da concepção. O Código Penal o pune em figuras distintas, conforme quem pratica e se há consentimento. Na gestante, a figura é **provocar aborto em si mesma ou consentir que outrem o provoque** (art. 124), com **detenção de 1 a 3 anos**. Quando alguém provoca o aborto **com o consentimento da gestante**, a conduta é do art. 126, com **reclusão de 1 a 4 anos**. A pena do art. 125 se aplica também quando a gestante é menor de 14 anos, é alienada ou débil mental, ou quando o consentimento é obtido por fraude, grave ameaça ou violência. Quando o aborto é **provocado sem o consentimento da gestante**, a pena é de **reclusão de 3 a 10 anos** (art. 125).\n\nO art. 127 aumenta as penas dos arts. 125 e 126 em um terço se a gestante sofre lesão corporal de natureza grave em consequência do aborto ou dos meios empregados, e as duplica se sobrevém sua morte.',
      },
      {
        tipo: 'texto',
        texto:
          'Não se pune o aborto praticado por médico (art. 128), em duas hipóteses: **I – se não há outro meio de salvar a vida da gestante**; e **II – se a gravidez resulta de estupro** e o aborto é precedido do **consentimento da gestante** ou, quando incapaz, de seu representante legal. O atendimento a esses casos segue normas técnicas do Ministério da Saúde.\n\nAlém do texto de lei, o **STF**, na **ADPF 54** (2012), decidiu que a interrupção da gravidez de feto anencéfalo não configura crime. A banca cobra essa decisão como exceção jurisprudencial, e não como hipótese do art. 128.',
      },
      {
        tipo: 'texto',
        texto:
          'O **infanticídio** (art. 123) é matar, **sob a influência do estado puerperal**, o próprio filho, **durante o parto ou logo após**. A pena é de **detenção de 2 a 6 anos**. O crime é próprio da mãe, porque a condição de puérpera é elemento do tipo. O estado puerperal reúne alterações físicas e psíquicas decorrentes do parto, e o perito precisa relacionar o estado com a conduta. A diferença para o homicídio está no elemento temporal (durante o parto ou logo após) e na influência do estado puerperal.\n\nNa perícia de aborto, o exame do corpo de delito é indispensável, e a confissão não o supre (CPP, art. 158). Os achados de parto recente, o exame da placenta e do útero e a análise do feto, quando houver, orientam a resposta. A idade gestacional e a vitalidade fetal são quesitos típicos, e o perito limita a conclusão ao que o exame permite.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Aborto e infanticídio: artigo, pena e pegadinha',
          colunas: ['Figura', 'Artigo', 'Pena', 'Pegadinha'],
          linhas: [
            ['Gestante que provoca o aborto em si mesma ou consente que outrem o provoque', 'Art. 124', 'Detenção de 1 a 3 anos', 'Quem provoca o aborto com consentimento da gestante responde pelo art. 126, e não pelo art. 124'],
            ['Aborto com consentimento da gestante', 'Art. 126', 'Reclusão de 1 a 4 anos', 'Aplica-se a pena do art. 125 se a gestante é menor de 14 anos, alienada, ou se o consentimento é obtido por fraude, grave ameaça ou violência'],
            ['Aborto sem consentimento da gestante', 'Art. 125', 'Reclusão de 3 a 10 anos', 'A ausência de consentimento é o elemento que o diferencia do art. 126'],
            ['Lesão grave ou morte da gestante por causa do aborto', 'Art. 127', 'Aumento de 1/3 (lesão grave) ou duplicação (morte)', 'Aplica-se às penas dos arts. 125 e 126'],
            ['Infanticídio', 'Art. 123', 'Detenção de 2 a 6 anos', 'Sujeito ativo é a mãe, sob estado puerperal, durante o parto ou logo após'],
            ['Aborto não punido', 'Art. 128, I e II', 'Não se pune', 'Sem outro meio de salvar a vida da gestante, ou gravidez por estupro com consentimento'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Aborto x infanticídio:** o aborto interrompe a gravidez; o infanticídio exige o nascimento, e ocorre durante o parto ou logo após.',
          '**Art. 128, I e II:** não se pune o aborto praticado por médico nas duas hipóteses legais.',
          '**ADPF 54 (STF, 2012):** a interrupção da gravidez de feto anencéfalo não é crime. É decisão do STF, e não texto de lei.',
          '**Quesitos típicos:** idade gestacional, vitalidade fetal e sinais de parto recente.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Gravidez por estupro, com consentimento',
        enunciado:
          'Gestante de 25 anos, vítima de estupro, pede ao médico a interrupção da gravidez, com o consentimento dela. O médico realiza o procedimento em serviço de saúde. Qual é a resposta penal, e qual o enquadramento do fato?',
        resolucao:
          'O aborto **não é punido**, nos termos do art. 128, II: a gravidez resulta de estupro e o procedimento é precedido do consentimento da gestante. Sem esse consentimento, o inciso II não se aplicaria, e o caso seria tratado nas figuras dos arts. 124 a 127, conforme quem praticou o ato. A pegadinha da banca é justamente o consentimento, que é requisito do inciso II.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) provocar aborto com consentimento da gestante responde pelo art. 126; o art. 124 é a conduta da própria gestante. (b) Art. 128, I e II: não se pune o aborto praticado por médico, nas duas hipóteses legais. (c) Anencefalia não é hipótese do texto de lei; é decisão do STF (ADPF 54). (d) Infanticídio exige estado puerperal, durante o parto ou logo após; sem isso, é homicídio. (e) Infanticídio é crime próprio da mãe; a participação de terceiro segue as regras gerais do concurso de pessoas.',
      },
    ],
    fontes: [CP, CPP, ADPF_54],
    atualizadoEm: ATUALIZADO,
  },
];
