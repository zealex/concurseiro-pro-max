import type { ResumoTema } from '../../../types';

const ATUALIZADO = '2026-12-02';
const CPP = 'CPP (Decreto-Lei 3.689/1941), arts. 159 e 162, Planalto';
const LRP = 'Lei 6.015/1973 (Registros Públicos), Capítulo IX, Do Registro de Óbitos, arts. 77 a 80, Planalto';
const CEM = 'Código de Ética Médica (Resolução CFM 2.217/2018), capítulo de documentos médicos, cem.cfm.org.br';
const RES_CFM_1779 = 'Resolução CFM 1.779/2005, responsabilidade médica na Declaração de Óbito';
const CROCE = 'Doutrina: Croce & Croce Jr., Manual de Medicina Legal (fenômenos cadavéricos e cronotanatognose)';
const FRANCA = 'Doutrina: Genival Veloso de França, Medicina Legal (fenômenos cadavéricos e intervalo post mortem)';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- tanato-fenomenos ---------- */
  {
    temaId: 'tanato-fenomenos',
    titulo: 'Fenômenos cadavéricos: imediatos, consecutivos e transformativos',
    resumo:
      'A banca cobra a classificação dos fenômenos cadavéricos em três grupos, a sequência de rigidez de Nysten, o livor fixo e discordante, e a diferença entre putrefação e os fenômenos conservadores (mumificação e adipocera).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Fenômenos cadavéricos** são as alterações que o corpo sofre depois da morte. A banca cobra três grupos: os **imediatos**, os **consecutivos** (chamados também de cadavéricos propriamente ditos) e os **transformativos**, que se dividem em **putrefação** e **fenômenos conservadores**. Eles servem à perícia porque orientam a estimativa do tempo de morte (cronotanatognose), mas são sempre aproximados: temperatura, umidade, roupas, peso do corpo e causa da morte mudam o ritmo de cada um.\n\nOs **fenômenos imediatos** aparecem logo após a parada cardiorrespiratória: cessam a respiração e a circulação, desaparecem os reflexos, instala-se a **midríase** (pupila dilatada e sem reação) e o corpo perde o tônus muscular, com relaxamento dos esfíncteres. Esses sinais não bastam isoladamente. O perito procura sinais de certeza de morte, e a ausência de pulso, sozinha, não é prova suficiente. Quando há suporte avançado de vida, a morte deve ser avaliada pelos critérios de **morte encefálica**, que têm regras próprias.',
      },
      {
        tipo: 'texto',
        texto:
          'Os **fenômenos consecutivos** começam depois da parada das funções vitais. O **algor mortis** é o resfriamento progressivo do corpo, até igualar a temperatura do ambiente. O **livor mortis**, também chamado de **hipóstase**, é a acumulação do sangue nas partes mais baixas do corpo, por gravidade, formando manchas arroxeadas. Enquanto o livor não está **fixado**, ele desaparece à **digitopressão** e volta quando a pressão cessa; depois da fixação, a mancha não some mais. O **rigor mortis** é a rigidez muscular que resulta da depleção de ATP e da formação de pontes entre actina e miosina. Ele se instala em ordem definida e, depois, desaparece.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Sequência de Nysten (lei cefalocaudal):** o rigor começa pela face e pela mandíbula, segue para o tronco e os membros superiores e termina nos membros inferiores. A rigidez desaparece na mesma ordem.',
          '**Livor discordante:** livor fixo numa região que não corresponde à posição em que o corpo foi encontrado indica que o corpo foi movido depois da fixação. A lividez não se forma nas áreas que ficaram comprimidas pelo peso do corpo.',
          '**Espasmo cadavérico:** rigidez instantânea, no momento da morte, de determinados grupos musculares. Não segue a sequência de Nysten e não é o rigor típico.',
          '**Fatores que alteram o algor:** temperatura ambiente, massa corporal, vestuário, febre antes da morte e exposição ao frio ou ao calor.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'Os **fenômenos transformativos** são a **putrefação**, a **mumificação**, a **adipocera** e a **maceração**. A putrefação é a decomposição feita por bactérias, sobretudo as intestinais, que se espalham pelo corpo. O primeiro sinal externo é a **mancha verde-acinzentada** na fossa ilíaca direita, que avança e forma a **circulação póstuma**, uma rede venosa escurecida sob a pele. Depois, o corpo se distende pelos gases e exala odor característico. A velocidade depende do calor, da umidade, do oxigênio disponível e do próprio cadáver.\n\nOs **fenômenos conservadores** interrompem a putrefação. Na **mumificação**, o corpo perde água rapidamente em ambiente seco e quente, e fica endurecido, escuro e íntegro. Na **adipocera**, a gordura sofre **saponificação** em ambiente úmido e pouco oxigenado, e o corpo ganha aspecto de cera. A **maceração** é típica do feto morto retido no útero, em ambiente estéril, e não corresponde à putrefação de um cadáver comum.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Fenômenos cadavéricos: como identificar e a pegadinha de cada um',
          colunas: ['Fenômeno', 'Grupo', 'Como se manifesta', 'Pegadinha'],
          linhas: [
            ['Midríase e abolição dos reflexos', 'Imediato', 'Pupila dilatada e sem reação, logo após a parada cardiorrespiratória', 'Sinal isolado não confirma a morte; a banca cobra o conjunto de sinais de certeza'],
            ['Algor mortis', 'Consecutivo', 'Resfriamento progressivo até igualar a temperatura ambiente', 'Depende do ambiente, da massa corporal e das roupas; febre antes da morte altera o resultado'],
            ['Livor mortis', 'Consecutivo', 'Manchas arroxeadas nas partes declives; somem à digitopressão até a fixação', 'Depois de fixado, o livor não desaparece; livor discordante indica que o corpo foi movido'],
            ['Rigor mortis', 'Consecutivo', 'Rigidez muscular que segue a sequência de Nysten', 'Espasmo cadavérico é rigidez instantânea e não segue a sequência'],
            ['Putrefação', 'Transformativo', 'Mancha verde na fossa ilíaca direita, depois circulação póstuma e distensão gasosa', 'Acelerada por calor e umidade; retardada por frio e ambiente seco'],
            ['Mumificação', 'Transformativo conservador', 'Desidratação rápida, com corpo endurecido, escuro e íntegro', 'É conservação, e não putrefação; típica de ambiente seco e quente'],
            ['Adipocera', 'Transformativo conservador', 'Saponificação da gordura, com aspecto de cera', 'Típica de ambiente úmido e pouco oxigenado; também conserva o corpo'],
            ['Maceração', 'Transformativo', 'Feto morto retido no útero, em ambiente estéril', 'Não é putrefação de cadáver comum; sinal de morte fetal'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Livor que não corresponde à posição',
        enunciado:
          'Corpo encontrado em decúbito dorsal (de costas), sobre a cama. O livor fixo está nas faces anteriores do tórax e nas coxas, e não nas costas. Qual é a conclusão do perito e o que a banca espera?',
        resolucao:
          'O livor é **discordante**: ele se fixou com o corpo de bruços (decúbito ventral), e só depois o corpo foi virado de costas. A conclusão é de que o corpo foi **movido após a fixação do livor**, o que pode indicar alteração da cena. A pegadinha é achar que o livor mostra a posição em que o corpo foi encontrado: ele mostra a posição em que o corpo permaneceu até se fixar.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) livor fixo não desaparece à digitopressão; antes da fixação, sim. (b) Rigidez instantânea (espasmo cadavérico) não segue a sequência de Nysten. (c) A mancha verde na fossa ilíaca direita é o início da putrefação, não sinal de morte recente. (d) Mumificação e adipocera são fenômenos conservadores: o corpo conservado não está putrefazendo. (e) Nenhum fenômeno isolado fixa a data da morte; eles entram na cronotanatognose como conjunto.',
      },
    ],
    fontes: [CROCE, FRANCA],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cronotanatognose ---------- */
  {
    temaId: 'cronotanatognose',
    titulo: 'Cronotanatognose: estimativa do intervalo post mortem',
    resumo:
      'A banca cobra o conceito de cronotanatognose (estimativa do intervalo post mortem), os grupos de métodos (abióticos, bióticos, circunstanciais e químicos) e a regra de que o resultado é sempre um intervalo aproximado, nunca um horário exato.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Cronotanatognose** é a estimativa do **intervalo post mortem** (IPM), isto é, do tempo decorrido entre a morte e o exame do corpo. O resultado é um **intervalo** do tipo “entre tal e tal momento”, e não um horário exato. A exatidão é rara, e só existe quando há testemunha do óbito ou registro imediato. Por isso, a banca costuma aceitar como correta a resposta que fala em intervalo estimado, e não em horário determinado.\n\nA cronotanatognose não define a **causa da morte**, que é objeto da necropsia, nem se confunde com a data do registro de óbito. Ela responde a uma pergunta só: há quanto tempo a pessoa morreu, com base nos sinais do corpo e nas circunstâncias do caso.',
      },
      {
        tipo: 'texto',
        texto:
          'O perito combina métodos. Os **abióticos** são os fenômenos cadavéricos já estudados (algor, livor e rigor): dão estimativas nas primeiras horas, mas perdem precisão com o tempo. Os **bióticos** são os fenômenos causados por seres vivos, como a putrefação e a **entomologia forense**: são mais úteis em cadáveres com maior intervalo. A entomologia estuda a sucessão de insetos que colonizam o corpo. Os primeiros colonizadores são, em regra, moscas da família **Calliphoridae** (varejeiras), cujas fases de desenvolvimento (ovo, larva, pupa e adulto) ajudam a estimar o tempo desde a postura.\n\nOs métodos **circunstanciais** usam dados do caso, como a última vez em que a pessoa foi vista viva, a refeição e a atividade do dia. Os métodos **químicos** medem alterações bioquímicas, como o potássio no humor vítreo, e são complementares.',
      },
      {
        tipo: 'texto',
        texto:
          'Nenhum método é preciso o bastante sozinho. A velocidade dos fenômenos muda com a temperatura ambiente, a umidade, as roupas, a massa corporal, a febre antes da morte e o local (água, terra, ambiente fechado). Cadáver enterrado ou trancado altera a colonização dos insetos. Por isso, a estimativa segura cruza métodos diferentes e registra as condições do local. Quanto maior o intervalo, menor a precisão.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Grupos de métodos de cronotanatognose',
          colunas: ['Grupo', 'Métodos', 'O que informa', 'Limite'],
          linhas: [
            ['Abióticos', 'Algor, livor e rigor', 'Estimativa nas primeiras horas', 'Temperatura, roupas e ambiente alteram o ritmo'],
            ['Bióticos', 'Putrefação e entomologia forense', 'Estimativa para intervalos mais longos', 'Clima, acesso de insetos e local fechado mudam o padrão'],
            ['Circunstanciais', 'Última vez vista viva, refeição, atividade do dia', 'Limites inferior e superior do intervalo', 'Depende de relatos e testemunhas, não de fenômeno físico'],
            ['Químicos', 'Potássio no humor vítreo e outros marcadores', 'Método complementar', 'Exige laboratório e padronização'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Intervalo, nunca horário exato:** a conclusão do laudo é uma faixa de tempo, com as condições que a sustentam.',
          '**Combine métodos:** um sinal isolado não basta. A estimativa cruza abióticos, bióticos e circunstâncias.',
          '**Registre o ambiente:** temperatura do local e do corpo, umidade, presença de água e tipo de vestimenta são dados necessários para interpretar o algor e a colonização.',
          '**Coleta de insetos:** registre a espécie, o estágio de desenvolvimento e o local de coleta, porque o ciclo varia com a temperatura.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Método mais útil em cadáver de maior intervalo',
        enunciado:
          'Cadáver encontrado em um quarto fechado, com temperatura ambiente alta, sem roupas, e com larvas de moscas varejeiras na superfície do corpo. Qual método é o mais indicado para estimar o intervalo post mortem neste caso?',
        resolucao:
          'O método biótico da **entomologia forense**, junto com a avaliação da putrefação. Com larvas presentes e calor, os fenômenos abióticos já estão avançados ou são pouco confiáveis, e a colonização de insetos passa a ser a referência mais útil. O perito registra a espécie e o estágio de desenvolvimento das larvas, além da temperatura do quarto, para interpretar o ciclo.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) cronotanatognose estima um intervalo; não define horário exato nem causa da morte. (b) Entomologia é método **biótico**, e não abiótico: os abióticos são algor, livor e rigor. (c) Potássio no humor vítreo é método **químico** e complementar. (d) Nenhum sinal isolado fixa a data; a estimativa cruza métodos. (e) Cadáver em água, enterrado ou trancado muda o padrão de todos os métodos.',
      },
    ],
    fontes: [CROCE, FRANCA],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- declaracao-obito ---------- */
  {
    temaId: 'declaracao-obito',
    titulo: 'Declaração de óbito, necropsia e registro',
    resumo:
      'A banca cobra quem atesta o óbito (médico assistente na morte natural; IML ou SVO na morte violenta ou suspeita), o prazo de registro da Lei 6.015/1973, a diferença entre declaração e certidão de óbito e as regras de autópsia do CPP.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **Declaração de Óbito** (DO) é o documento que registra a morte e a sua **causa**. Ela é o insumo do registro civil: sem a DO, o cartório não lavra a **certidão de óbito**, que é o documento necessário para o sepultamento e para as demais finalidades. Portanto, a declaração é ato médico, e a certidão é ato do registro civil. Os dois não se confundem, e a banca costuma trocar um pelo outro.\n\nQuem atesta depende da causa da morte. O **Código de Ética Médica** (Resolução CFM 2.217/2018) veda ao médico deixar de atestar o óbito de paciente que vinha assistindo, salvo quando houver indício de **morte violenta**. Também veda atestar óbito que não tenha verificado pessoalmente, salvo nas exceções do próprio código. A **Resolução CFM 1.779/2005** responsabiliza o médico que atestou o óbito pelo preenchimento correto da declaração.',
      },
      {
        tipo: 'texto',
        texto:
          'A **morte violenta** (homicídio, suicídio, acidente e demais causas externas) e a **morte suspeita** são encaminhadas ao **IML** ou, onde houver, ao **SVO** (Serviço de Verificação de Óbito). Nesses casos, a declaração é do médico legista, e a **necropsia médico-legal** é indispensável. A necropsia é feita por perito oficial, e não pelo médico assistente.\n\nA autópsia tem regra de tempo. Segundo o **CPP, art. 162**, ela deve ser feita pelo menos seis horas depois do óbito. Os peritos podem antecipá-la quando, pela evidência dos sinais de morte, julgarem possível, mas essa decisão precisa constar no auto. A regra existe para evitar a necropsia de quem ainda não está morto, e a antecipação exige justificativa registrada.',
      },
      {
        tipo: 'texto',
        texto:
          'O **registro** do óbito deve ser feito em até **24 horas**, em regra no cartório do lugar da morte (Lei 6.015/1973, Capítulo IX, arts. 77 e seguintes). A lei admite prazo maior quando há motivo relevante, e os prazos exatos devem ser conferidos no texto da lei. O **sepultamento** exige certidão de óbito. Em morte violenta, a liberação do corpo e a lavratura da certidão dependem de autorização da autoridade competente, depois da necropsia (art. 77).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Quem atesta o óbito, conforme a causa',
          colunas: ['Situação', 'Quem atesta', 'Destino do caso', 'Pegadinha'],
          linhas: [
            ['Morte natural de paciente que o médico assistia', 'Médico assistente', 'Cartório, com a DO', 'Não pode deixar de atestar, salvo indício de morte violenta'],
            ['Morte natural sem assistência médica adequada', 'Médico do SVO ou do IML, onde houver', 'Verificação de óbito e registro', 'Quem nunca atendeu o paciente não é quem atesta a morte por assistência'],
            ['Morte violenta: homicídio, suicídio, acidente', 'Médico legista (IML)', 'Necropsia e autorização antes do sepultamento', 'O médico assistente não atesta, mesmo que tenha atendido a vítima'],
            ['Morte suspeita, sem explicação', 'Médico legista (IML ou SVO)', 'Investigação e necropsia', 'Atestado do assistente não encerra um caso suspeito'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Declaração x certidão:** a DO é ato médico; a certidão é lavrada pelo cartório.',
          '**Registro:** em regra, 24 horas, no cartório do lugar da morte.',
          '**Autópsia:** pelo menos seis horas após o óbito; a antecipação é decisão dos peritos e precisa constar no auto.',
          '**Verificação:** o médico atesta o que verificou pessoalmente, salvo as exceções do código.',
          '**Responsabilidade:** o preenchimento incorreto da DO é de quem atestou (Resolução CFM 1.779/2005).',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Quem deve atestar?',
        enunciado:
          'Paciente de 70 anos, com insuficiência cardíaca em acompanhamento ambulatorial há vários meses, morre em casa. Não há sinais de violência, e a família procura o médico que o acompanhava. Quem deve atestar o óbito e o que muda se houvesse sinais de agressão?',
        resolucao:
          'O médico assistente deve atestar, porque é morte natural de paciente que ele vinha assistindo e não há indício de morte violenta. Ele deve verificar o óbito pessoalmente; se não puder comparecer, orienta a família a acionar o serviço de verificação de óbito. Se houvesse sinais de agressão, o caso seria de morte violenta: o assistente não atestaria, e o corpo iria ao IML para necropsia, com a autorização da autoridade antes do sepultamento.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) declaração de óbito e certidão de óbito são atos diferentes: uma é médica, a outra é do cartório. (b) Morte violenta ou suspeita não é atestada pelo médico assistente; o caso vai ao IML. (c) A autópsia só pode ser antecipada pelos peritos, com registro no auto, antes de seis horas. (d) O prazo de registro é de 24 horas, em regra, no cartório do lugar da morte. (e) Atestar óbito sem verificá-lo pessoalmente é infração ética.',
      },
    ],
    fontes: [LRP, CPP, CEM, RES_CFM_1779],
    atualizadoEm: ATUALIZADO,
  },
];
