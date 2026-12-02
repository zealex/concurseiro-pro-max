import type { ResumoTema } from '../../../types';

const ATUALIZADO = '2026-12-02';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- ped-neonatologia ---------- */
  {
    temaId: 'ped-neonatologia',
    titulo: 'Neonatologia: recém-nascido, icterícia, triagens e reanimação neonatal',
    resumo:
      'A banca cobra a classificação do recém-nascido pela idade gestacional e pelo peso, o Apgar, a sequência da reanimação neonatal (NRP), a diferença entre icterícia fisiológica e patológica, as profilaxias ao nascer e a janela das triagens neonatais.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Recém-nascido (RN) é o bebê de até **28 dias** de vida. A primeira classificação cobrada é pela **idade gestacional** (IG): **pré-termo** é o nascido antes de **37 semanas**; **termo**, de 37 semanas a 41 semanas e 6 dias; e **pós-termo**, a partir de 42 semanas. Pelo **peso**, o baixo peso ao nascer é menor que 2.500 g; o muito baixo, menor que 1.500 g; e o extremo, menor que 1.000 g. A combinação importa: **PIG** (pequeno para a idade gestacional) é o RN abaixo do **percentil 10** para a IG; **AIG** (adequado) e **GIG** (grande) são os outros dois. Um RN pré-termo pode ser AIG, e um termo pode ser PIG.\n\nO **Apgar** é avaliado no 1º e no 5º minuto, com cinco componentes (frequência cardíaca, respiração, tônus muscular, irritabilidade reflexa e cor), cada um de 0 a 2 pontos. A pontuação de 7 a 10 é normal; de 4 a 6, moderada; e de 0 a 3, grave. O Apgar é descritivo: não orienta sozinho a reanimação, que depende da respiração e da frequência cardíaca no momento do nascimento.',
      },
      {
        tipo: 'texto',
        texto:
          'A **reanimação neonatal** segue o programa **NRP** (AAP e AHA). O RN é aquecido, posicionado, aspirado se necessário, seco e estimulado. Se a respiração for ausente ou ineficaz, ou se a frequência cardíaca estiver abaixo de 100 bpm, inicia-se **ventilação com pressão positiva** (VPP). Se a frequência cardíaca permanecer abaixo de **60 bpm** após 30 segundos de VPP eficaz, iniciam-se as **compressões torácicas**, na proporção de 3 compressões para 1 ventilação. A **adrenalina** é a última etapa da sequência. Em RN estável, o **clampeamento tardio** do cordão, por 30 a 60 segundos, é recomendado.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Icterícia fisiológica × patológica',
          colunas: ['Critério', 'Fisiológica', 'Patológica'],
          linhas: [
            ['Início', 'Após 24 horas de vida', 'Nas primeiras 24 horas de vida'],
            [
              'Evolução',
              'Pico entre o 3º e o 5º dia; desaparece até cerca de 14 dias no RN a termo',
              'Aumento acima de 5 mg/dL por dia, ou persistência após 2 semanas',
            ],
            [
              'Tipo de bilirrubina',
              'Predominantemente indireta',
              'Bilirrubina direta (conjugada) elevada é sempre patológica',
            ],
            [
              'Sinais associados',
              'Ausentes; RN bem e ativo',
              'Hipotonia, sucção fraca, febre, hepatoesplenomegalia',
            ],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **icterícia** é visível na pele quando a bilirrubina total passa de cerca de 5 mg/dL. As causas mais cobradas são a **incompatibilidade ABO e Rh**, com teste de Coombs direto positivo, a **deficiência de G6PD**, outras causas de hemólise e a **prematuridade**. A **fototerapia** é o tratamento inicial, e a indicação segue curvas de risco por hora de vida, como o nomograma de Bhutani (1999), que também orienta a exsanguineotransfusão nos casos graves.\n\nO risco da bilirrubina indireta elevada é a **encefalopatia bilirrubínica** (kernicterus), que lesa os núcleos da base. Por isso, o nível de bilirrubina é acompanhado em intervalos curtos, conforme a gravidade.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Vitamina K:** 1 mg, intramuscular, em dose única ao nascer, para prevenir a doença hemorrágica do recém-nascido.',
          '**Oftalmia neonatal:** profilaxia com colírio ou pomada oftálmica ao nascer, para prevenir a conjuntivite gonocócica e por clamídia.',
          '**Vacinas ao nascer:** BCG e hepatite B (1 dose), conforme o calendário vigente.',
          '**Triagens:** teste do pezinho entre 48 horas e o 5º dia de vida; teste da orelhinha; teste do olhinho (reflexo vermelho). Coleta antes de 48 horas pode resultar em exame inconclusivo.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Icterícia com teste de Coombs positivo',
        enunciado:
          'RN a termo, de 36 horas de vida, com icterícia até o tronco e bilirrubina total elevada. A mãe é tipo O, o RN é tipo A e o teste de Coombs direto é positivo. Qual a conduta?',
        resolucao:
          'A icterícia surgiu após 24 horas, o que sugere fisiológica, mas o **Coombs direto positivo** indica **doença hemolítica** por incompatibilidade ABO. Isso torna a icterícia **patológica**, mesmo com início tardio. A conduta é acompanhar a bilirrubina em intervalos curtos, comparar com a curva de risco vigente para indicar fototerapia, e avaliar a hemoglobina e os reticulócitos. O aleitamento materno costuma ser mantido.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Reanimação com FC abaixo de 60',
        enunciado:
          'RN a termo, com apneia ao nascer. Após 30 segundos de ventilação com pressão positiva eficaz, a frequência cardíaca é de 50 bpm. Qual a próxima etapa?',
        resolucao:
          'Com frequência cardíaca abaixo de 60 bpm após 30 segundos de VPP eficaz, indicam-se **compressões torácicas**, na proporção de 3 compressões para 1 ventilação, mantendo a ventilação. Se a frequência continuar abaixo de 60 bpm, a **adrenalina** entra na sequência. O Apgar não define essa decisão, que depende da frequência cardíaca e da ventilação.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) pré-termo é **antes de 37 semanas**; termo vai de 37 semanas a 41 semanas e 6 dias. (b) PIG é abaixo do **percentil 10** para a IG; não é sinônimo de baixo peso. (c) Icterícia que surge nas primeiras **24 horas** é patológica; **bilirrubina direta** elevada é sempre patológica. (d) Vitamina K é **1 mg IM** ao nascer, em dose única. (e) Compressão torácica começa com frequência cardíaca abaixo de **60 bpm**, após 30 segundos de VPP eficaz. (f) Teste do pezinho: coleta entre **48 horas e o 5º dia**.',
      },
    ],
    fontes: [
      'AAP e AHA, Neonatal Resuscitation Program (NRP), versão vigente',
      'SBP, departamento de neonatologia: manejo da icterícia neonatal (versão vigente)',
      'Bhutani VK et al., nomograma de risco da bilirrubina por hora de vida (1999)',
      'Ministério da Saúde, triagem neonatal: janela de coleta do teste do pezinho (48 horas a 5º dia)',
      'Ministério da Saúde, Calendário Nacional de Vacinação 2026 (criança)',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- ped-infeccoes ---------- */
  {
    temaId: 'ped-infeccoes',
    titulo: 'Infecções respiratórias, otites, diarreia e desidratação na infância',
    resumo:
      'A banca cobra a taquipneia da pneumonia pela idade (critério da OMS), a diferença entre crupe e epiglotite, a conduta na otite média aguda, o plano A, B e C de tratamento da diarreia e os sinais de desidratação, com a regra de não usar antibiótico nem antimotílico de rotina.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'As **infecções respiratórias agudas** são a principal causa de consulta pediátrica. Na pneumonia, o sinal clínico central é a **taquipneia**, cujo limite depende da idade, conforme o critério da OMS: **60 irpm ou mais** em menores de 2 meses; **50 irpm ou mais** de 2 a 11 meses; e **40 irpm ou mais** de 1 a 5 anos. A **tiragem subcostal** e o batimento de asa de nariz indicam gravidade. A pneumonia grave é distinguida pelos sinais de gravidade, como cianose, recusa alimentar, letargia e saturação baixa.\n\nO **crupe** (laringotraqueíte viral) causa tosse latida, rouquidão e estridor inspiratório, com pico entre 6 meses e 3 anos. O tratamento é com corticoide em dose única, e, na maioria das vezes, a criança é observada em casa. A **epiglotite**, rara após a vacinação contra o *Haemophilus influenzae* tipo b, é uma emergência: há febre alta, disfagia, sialorreia e a criança fica sentada em posição de tripé, sem tosse. Nela, não se examina a garganta às cegas, pelo risco de obstrução súbita das vias aéreas.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Sinais de desidratação na diarreia (plano B e plano C)',
          colunas: ['Sinal', 'Desidratação leve a moderada (plano B)', 'Desidratação grave (plano C)'],
          linhas: [
            ['Estado geral', 'Inquieta ou irritada', 'Letárgica ou inconsciente'],
            ['Olhos', 'Fundos', 'Muito fundos'],
            ['Sede', 'Sede intensa, bebe avidamente', 'Não consegue beber ou bebe mal'],
            ['Sinal da prega cutânea', 'Volta lentamente', 'Volta muito lentamente'],
            ['Fontanela', 'Deprimida', 'Muito deprimida'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **otite média aguda** tem como sinais a dor, a febre e, sobretudo, o **abaulamento** da membrana timpânica, com hiperemia e perda da mobilidade. A conduta depende da **idade** e da **gravidade**: em menores de 2 anos, ou com quadro grave, indica-se antibiótico; em maiores, sem gravidade, a observação com analgesia é uma opção. A escolha e a duração seguem o protocolo vigente.\n\nNa **diarreia aguda**, a principal causa de morte é a **desidratação**. O plano de tratamento da OMS, usado no SUS, classifica a criança em três planos. O **plano A** (sem desidratação) mantém líquidos e alimentação e orienta sinais de alarme. O **plano B** (desidratação leve a moderada) usa **soro de reidratação oral**, em volume calculado pelo peso, nas primeiras horas, com reavaliação. O **plano C** (desidratação grave, com choque ou incapacidade de beber) exige **reidratação venosa** imediata. O **zinco** por **10 a 14 dias** é recomendado para todas as crianças com diarreia, com a alimentação mantida.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Antibiótico:** não é indicado de rotina na diarreia aguda. Pneumonia, otite e infecção urinária têm indicações próprias.',
          '**Antimotílicos e antieméticos:** não são recomendados de rotina na infância.',
          '**Aleitamento:** continuar durante a diarreia, com oferta de líquidos extras.',
          '**Sinais de alarme na diarreia:** sangue nas fezes, vômitos persistentes, febre alta, sinais de desidratação e piora clínica.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Pneumonia ou não?',
        enunciado:
          'Lactente de 5 meses, com tosse e febre há 2 dias, FR de 58 irpm, sem tiragem, sem cianose, alimentando-se bem. Qual a conduta?',
        resolucao:
          'Pelo critério da OMS, a taquipneia de 2 a 11 meses é de **50 irpm ou mais**. A FR de 58 irpm atende a esse critério, e, sem sinais de gravidade, a pneumonia de tratamento ambulatorial é a hipótese. A conduta é antibiótico oral, em dose e duração conforme o protocolo vigente, com reavaliação precoce, em cerca de 48 horas, e orientação sobre sinais de alarme. A taquipneia não está presente em todos os casos, e a suspeita precisa ser reavaliada na ausência dela.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Plano de tratamento da diarreia',
        enunciado:
          'Criança de 18 meses, com diarreia há 1 dia, olhos fundos, sede intensa e sinal da prega que volta lentamente, mas alerta e bebendo avidamente. Qual o plano?',
        resolucao:
          'Os sinais caracterizam **desidratação leve a moderada**, o **plano B**. A conduta é **soro de reidratação oral**, em volume calculado pelo peso, nas primeiras horas, com reavaliação, e **zinco** por 10 a 14 dias. A alimentação e o aleitamento são mantidos. A reidratação venosa (plano C) fica reservada para a criança que não consegue beber ou que fica letárgica.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) taquipneia da pneumonia: 60 irpm em menores de 2 meses; 50 de 2 a 11 meses; 40 de 1 a 5 anos. (b) Epiglotite: sem tosse, tripé, febre alta; não examinar a garganta às cegas. Crupe: tosse latida e estridor inspiratório. (c) Diarreia: planos A, B e C; zinco por 10 a 14 dias. (d) Desidratação grave: letargia, incapacidade de beber, sinal da prega muito lento. (e) Antibiótico e antimotílico não são de rotina. (f) Na otite, o abaulamento da membrana é o achado mais importante.',
      },
    ],
    fontes: [
      'OMS, critérios de taquipneia para pneumonia por faixa etária (AIDPI)',
      'OMS e UNICEF, plano de tratamento da diarreia (planos A, B e C) e zinco na diarreia',
      'AAP, diretriz de otite média aguda (versão vigente)',
      'Ministério da Saúde, Atenção Integrada às Doenças Prevalentes na Infância (AIDPI), versão vigente',
      'SBP, departamento de infectologia: manejo das infecções respiratórias e gastrointestinais (versão vigente)',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- ped-exantematicas ---------- */
  {
    temaId: 'ped-exantematicas',
    titulo: 'Doenças exantemáticas e outras infecções da infância',
    resumo:
      'A banca cobra o reconhecimento clínico dos exantemas pelos sinais patognomônicos (manchas de Koplik, face de bofetada, língua em framboesa e vesículas em gotas de orvalho), o diagnóstico diferencial, a conduta na gestante exposta e a vacinação do sarampo, da rubéola e da varicela.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Os **exantemas** da infância são erupções cutâneas associadas a infecções virais ou bacterianas. A anamnese é decisiva: a ordem em que a **febre** e o **exantema** aparecem, a presença de **prodrômo catarral**, o contato com doentes e a situação vacinal orientam o diagnóstico mais do que a lesão isolada. Cada doença tem um sinal marcante, e é nele que a banca costuma apoiar a questão.\n\nNo **sarampo**, o prodrômo tem febre alta, tosse, coriza e conjuntivite, a tríade catarral. As **manchas de Koplik**, pequenas placas brancas na mucosa jugal, surgem antes do exantema, que é maculopapular e se espalha de **cima para baixo** (céfalo-caudal). Na **rubéola**, o exantema é mais leve e a linfadenopatia retroauricular e occipital é típica. A forma congênita (catarata, cardiopatia e surdez) é a de maior importância clínica. Na **varicela**, as lesões são vesículas em “gotas de orvalho” em **diferentes estágios** ao mesmo tempo, o polimorfismo típico.',
      },
      {
        tipo: 'texto',
        texto:
          'Na **escarlatina**, causada pelo estreptococo beta-hemolítico do grupo A, o exantema é fino e áspero, “tipo lixa”, com a língua em framboesa e palidez ao redor da boca. O tratamento é com penicilina, para prevenir complicações como a febre reumática, e não apenas o quadro de faringite. Na **doença mão-pé-boca**, causada por enterovírus, como o coxsackievírus A16, há vesículas nas mãos, nos pés e na boca, sem prurido e com febre baixa.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Exantemas: agente, sinal marcante e pegadinha',
          colunas: ['Doença', 'Agente', 'Sinal marcante', 'Pegadinha'],
          linhas: [
            ['Sarampo', 'Vírus do sarampo', 'Manchas de Koplik e exantema céfalo-caudal', 'Notificação compulsória imediata'],
            ['Rubéola', 'Vírus da rubéola', 'Linfadenopatia retroauricular e occipital', 'Forma congênita: catarata, cardiopatia e surdez'],
            ['Varicela', 'Vírus varicela-zóster', 'Vesículas em gotas de orvalho, em diferentes estágios', 'Evitar AAS, pelo risco de síndrome de Reye'],
            ['Escarlatina', 'Estreptococo do grupo A', 'Língua em framboesa e pele “tipo lixa”', 'Penicilina previne febre reumática'],
            ['Eritema infeccioso', 'Parvovírus B19', 'Face de bofetada e exantema reticular', 'Na gestação: risco de anemia fetal e hidropisia'],
            ['Roséola', 'HHV-6', 'Febre alta por 3 a 5 dias, seguida de exantema róseo', 'O exantema surge depois da queda da febre'],
            ['Mão-pé-boca', 'Enterovírus (coxsackievírus A16)', 'Vesículas em mãos, pés e boca', 'Lesões sem prurido e febre baixa'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'O **eritema infeccioso** (quinta doença) tem a face de bofetada e um exantema reticular, “rendilhado”, nos membros, que pode recidivar. A **roséola** (exantema súbito, causada pelo HHV-6) tem febre alta por 3 a 5 dias, que cede, seguida de exantema róseo no tronco, com boa resposta geral. A **doença de Kawasaki** entra no diagnóstico diferencial de exantemas com febre prolongada. O diagnóstico exige **febre por 5 dias ou mais** e pelo menos **4 de 5 critérios**: conjuntivite não exsudativa, alterações de lábios e mucosa oral, alterações nas extremidades, exantema polimorfo e linfadenopatia cervical. O maior risco é o acometimento das coronárias, e o tratamento inclui imunoglobulina e AAS, conforme o protocolo.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Notificação:** sarampo e rubéola são de notificação compulsória imediata à vigilância epidemiológica.',
          '**Isolamento:** sarampo exige isolamento respiratório. Na varicela, o isolamento vai até todas as lesões estarem em crosta.',
          '**Vacinação:** tríplice viral (sarampo, caxumba e rubéola) e tetraviral ou varicela, conforme o calendário vigente. Vacinas vivas são contraindicadas em imunossuprimidos e em gestantes.',
          '**Vitamina A:** no sarampo, segue o protocolo vigente, pelo risco de complicações graves.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Erupção depois da febre',
        enunciado:
          'Criança de 4 anos, com febre alta por 4 dias. Quando a febre cede, surge exantema róseo no tronco, que se espalha para os membros, sem prurido e com boa resposta geral. Qual o diagnóstico mais provável?',
        resolucao:
          'Febre alta que cede e é seguida de exantema róseo no tronco, sem sintomas importantes, é **roséola** (exantema súbito, HHV-6). O achado decisivo é o **exantema surgir depois da queda da febre**. Os diagnósticos diferenciais são o sarampo, que tem prodrômo catarral e Koplik, e a escarlatina, com língua em framboesa. A conduta é de suporte, com antitérmico e orientação sobre sinais de alarme.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Contato de gestante com face de bofetada',
        enunciado:
          'Gestante de 24 semanas teve contato com criança que apresentava face avermelhada e exantema rendilhado nos braços. Ela está assintomática. Qual a conduta?',
        resolucao:
          'O contato com caso sugestivo de **eritema infeccioso** exige avaliação da gestante. Se ela estiver assintomática, sem exantema, o risco imediato é baixo, mas a **sorologia** para parvovírus B19 deve ser considerada, pois a infecção na gestação pode levar a anemia fetal e hidropisia. O acompanhamento ultrassonográfico com o obstetra segue o protocolo vigente.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) Koplik é do **sarampo**, e não da rubéola. (b) Face de bofetada é do **eritema infeccioso**; a mão-pé-boca tem lesões nas mãos, nos pés e na boca, sem prurido. (c) Varicela tem vesículas em **diferentes estágios**, e é isso que a diferencia. (d) Escarlatina: penicilina para prevenir febre reumática, e não só para a faringite. (e) AAS é evitado na varicela e na influenza, pelo risco de síndrome de Reye. (f) Kawasaki: febre por 5 dias ou mais e 4 de 5 critérios.',
      },
    ],
    fontes: [
      'Ministério da Saúde, guias de vigilância epidemiológica de sarampo, rubéola e varicela (versão vigente)',
      'Ministério da Saúde, Calendário Nacional de Vacinação 2026 (criança)',
      'SBP, manual de infectologia pediátrica (versão vigente)',
      'AHA, diretriz de tratamento da doença de Kawasaki (versão vigente)',
    ],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- ped-urgencias ---------- */
  {
    temaId: 'ped-urgencias',
    titulo: 'Urgências pediátricas: asma, bronquiolite, convulsão febril e maus-tratos',
    resumo:
      'A banca cobra o tratamento da crise asmática com corticoide sistêmico e magnésio na crise grave, o manejo da bronquiolite sem medicação de rotina, a classificação da convulsão febril simples e complexa, e a obrigação de comunicar a suspeita de maus-tratos ao Conselho Tutelar, sob pena de multa.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **asma** é a doença crônica inflamatória das vias aéreas mais comum na infância, com episódios de sibilância, tosse e dispneia. Na crise, a gravidade é avaliada clinicamente: frequência respiratória, uso da musculatura acessória, saturação e capacidade de falar frases completas. O tratamento inicial é o **beta-2 agonista de curta ação inalatório**, por **espaçador com máscara ou bocal**, repetido conforme a resposta. Associa-se **brometo de ipratrópio** nas crises moderadas e graves e **corticoide sistêmico** nas crises moderadas a graves. O **sulfato de magnésio** endovenoso é reservado às crises graves que não respondem ao tratamento inicial. O corticoide inalatório é a base do controle contínuo, e não do alívio da crise.\n\nA **bronquiolite viral aguda** é a infecção do trato respiratório inferior mais comum no lactente, causada em grande parte pelo **vírus sincicial respiratório (VSR)**. Ocorre até cerca de 2 anos, com pico no inverno, e tende a ser mais grave em prematuros e em cardiopatas. O tratamento é de **suporte**: oxigênio quando a saturação está baixa, hidratação, aspiração nasal e observação de sinais de gravidade, como apneia, cianose, desidratação e fadiga. **Broncodilatadores, corticoides e antibióticos não são indicados de rotina**, porque não alteram o curso da doença.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Convulsão febril: simples × complexa',
          colunas: ['Característica', 'Simples', 'Complexa'],
          linhas: [
            ['Tipo de crise', 'Generalizada', 'Focal'],
            ['Duração', 'Menos de 15 minutos', 'Mais de 15 minutos'],
            ['Recorrência', 'Não se repete no mesmo episódio febril nem em 24 horas', 'Repete-se no mesmo episódio ou em 24 horas'],
            ['Investigação', 'Geralmente sem exames rotineiros, com exame neurológico normal', 'Avaliação ampliada, conforme a história e o exame'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **convulsão febril** ocorre entre **6 meses e 5 anos**, com temperatura de 38 °C ou mais, sem infecção do sistema nervoso central ou alteração metabólica que a explique. O prognóstico é bom, e o risco de epilepsia é baixo. Na crise, o **benzodiazepínico** é indicado quando a convulsão dura mais de 5 minutos, conforme o protocolo do serviço. O antitérmico é usado para conforto, mas **não previne recorrência**. A punção lombar é indicada quando há suspeita de meningite.\n\nOs **maus-tratos** exigem atenção na urgência. O **ECA**, no art. 13, determina que os casos de suspeita ou confirmação de maus-tratos sejam **obrigatoriamente comunicados ao Conselho Tutelar**, na redação dada pela Lei 13.010/2014. O art. 245 pune o médico que deixa de comunicar, com multa de **3 a 20 salários de referência**, dobrada em caso de reincidência. A notificação compulsória ao sistema de vigilância também é exigida. Para comunicar, basta a suspeita fundamentada; não é preciso ter certeza.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Lesões em diferentes estágios de cicatrização:** sugerem repetição da agressão.',
          '**Lesões em locais incomuns:** face, abdome, genitália e áreas protegidas pela roupa.',
          '**Discrepância entre a história e a lesão:** a explicação não combina com o tipo ou a idade da lesão.',
          '**Atraso importante na busca de atendimento,** ou atendimento em vários serviços.',
          '**Comportamento de medo, retraimento ou desnutrição sem causa clínica.**',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Crise asmática grave',
        enunciado:
          'Criança de 6 anos, em crise de asma, com tiragem intensa, incapacidade de falar frases completas e saturação baixa, sem resposta a três doses de beta-2 agonista inalatório. Qual a conduta adicional?',
        resolucao:
          'A crise é **grave** e persiste após o tratamento inicial. Além do beta-2 agonista e do brometo de ipratrópio, associa-se **corticoide sistêmico** e, sem resposta, **sulfato de magnésio endovenoso**. O oxigênio é mantido para atingir saturação adequada. Se houver deterioração ou falha do tratamento, a criança é encaminhada para a terapia intensiva. O corticoide inalatório não substitui o corticoide sistêmico na crise.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Convulsão de 3 minutos',
        enunciado:
          'Lactente de 14 meses, com febre de 39 °C, teve uma crise generalizada com duração de 3 minutos. Recuperou-se completamente e está estável, com exame neurológico normal. Qual a classificação e a conduta?',
        resolucao:
          'Crise generalizada, de menos de 15 minutos, sem recorrência no mesmo episódio ou em 24 horas, em criança de 6 meses a 5 anos, é **convulsão febril simples**. A conduta é tratar a febre, orientar a família sobre o caráter benigno e dispensar exames de rotina, já que o exame neurológico é normal e a criança está bem. O antitérmico não previne novas crises, e a família deve saber o que fazer diante de uma nova crise.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) convulsão febril ocorre entre **6 meses e 5 anos**; a simples dura **menos de 15 minutos**. (b) Antitérmico **não** previne recorrência. (c) Bronquiolite: sem broncodilatador, corticoide ou antibiótico de rotina. (d) Asma grave: magnésio endovenoso e corticoide sistêmico. (e) Maus-tratos: comunicação ao **Conselho Tutelar** (ECA, art. 13), e a omissão do médico é punível (art. 245). (f) A suspeita fundamentada basta para comunicar; não é preciso ter certeza.',
      },
    ],
    fontes: [
      'Lei 8.069/1990 (ECA), arts. 13 e 245, com a redação da Lei 13.010/2014 (Planalto)',
      'GINA, Global Strategy for Asthma Management and Prevention (versão vigente)',
      'SBP, diretriz de bronquiolite viral aguda (versão vigente)',
      'AAP, Clinical practice guideline for the evaluation and management of simple febrile seizures (2011)',
      'Ministério da Saúde, lista nacional de notificação compulsória de violência (versão vigente)',
    ],
    atualizadoEm: ATUALIZADO,
  },
];
