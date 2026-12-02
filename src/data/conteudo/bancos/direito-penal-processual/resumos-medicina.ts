import type { ResumoTema } from '../../../types';

const CP = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm';
const CPP = 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm';
const L13964 = 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13964.htm';
const L14994 = 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14994.htm';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- cpp-pericias ---------- */
  {
    temaId: 'cpp-pericias',
    titulo: 'CPP, arts. 158 a 184: perícias',
    resumo:
      'A banca cobra a regra do exame de corpo de delito indispensável (art. 158), quem faz a perícia e o papel do assistente técnico (art. 159), o prazo e o conteúdo do laudo (art. 160), a autópsia após seis horas (art. 162), o cadáver fotografado na posição encontrada (art. 164), a prova testemunhal supletiva (art. 167) e a preservação do local (art. 169).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **exame de corpo de delito** é a perícia que examina os vestígios deixados por uma infração. O **art. 158** é claro: quando a infração deixa vestígios, o exame é **indispensável**, direto ou indireto, e **não pode ser suprido pela confissão do acusado**. A confissão pode ser prova, mas não substitui o exame. O parágrafo único do mesmo artigo dá prioridade ao exame em casos de violência doméstica e familiar contra a mulher e em casos envolvendo crianças, adolescentes, pessoas idosas ou pessoas com deficiência.\n\nO **art. 159** define quem faz a perícia: o **perito oficial**, portador de diploma de curso superior. Na falta de perito oficial, o exame é feito por **duas pessoas idôneas**, com diploma de curso superior, preferencialmente na área específica (§ 1º). Essas pessoas prestam compromisso de bem e fielmente desempenhar o encargo (§ 2º). O **assistente técnico** é indicado pelas partes (Ministério Público, assistente de acusação, ofendido, querelante e acusado) e atua a partir de sua admissão pelo juiz, **após a conclusão dos exames** (§§ 3º e 4º). O **laudo** descreve minuciosamente o que foi examinado e responde aos quesitos. Deve ser elaborado no prazo máximo de **dez dias**, prorrogável apenas em casos excepcionais (art. 160 e parágrafo único).\n\nTrês artigos completam o quadro. O **art. 162** determina que a autópsia seja feita pelo menos **seis horas depois do óbito**, salvo se os peritos, pelos sinais do cadáver, entenderem que pode ser feita antes. Seu parágrafo único admite, nos casos de morte violenta, o simples exame externo do cadáver, quando não houver infração penal a apurar. O **art. 164** manda fotografar os cadáveres **sempre na posição em que forem encontrados**. O **art. 167** admite que, se os vestígios desapareceram, a **prova testemunhal** supra a falta do exame. Já o **art. 169**, sobre o local, manda a autoridade providenciar para que o estado das coisas não se altere até a chegada dos peritos, que registram no laudo as alterações e discutem no relatório as consequências delas (ver também o art. 6º, I e II, do CPP).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Perícias no CPP: quem faz, quando e o que não pode faltar',
          colunas: ['Tema', 'Regra', 'Artigo', 'Pegadinha'],
          linhas: [
            ['Exame de corpo de delito', 'Indispensável quando a infração deixa vestígios', 'CPP, art. 158', 'A confissão não supre o exame'],
            ['Quem faz o exame', 'Perito oficial com curso superior; na falta, duas pessoas idôneas', 'CPP, art. 159, caput e § 1º', 'Na falta de perito oficial, não é um perito leigo: são duas pessoas'],
            ['Assistente técnico', 'Indicado pelas partes; atua após a admissão pelo juiz e a conclusão dos exames', 'CPP, art. 159, §§ 3º e 4º', 'Não atua desde o início'],
            ['Laudo', 'Descrição minuciosa e resposta aos quesitos; prazo de dez dias', 'CPP, art. 160', 'Prorrogação só em casos excepcionais'],
            ['Autópsia', 'Pelo menos seis horas após o óbito, salvo juízo dos peritos', 'CPP, art. 162, caput', 'Morte violenta sem infração a apurar admite só exame externo'],
            ['Cadáver', 'Fotografado na posição em que foi encontrado', 'CPP, art. 164', 'A fotografia é obrigatória (“sempre”)'],
            ['Vestígios desaparecidos', 'A prova testemunhal supre o exame', 'CPP, art. 167', 'Não se aplica enquanto os vestígios existirem'],
            ['Local de crime', 'Preservar até a chegada dos peritos; o laudo registra alterações', 'CPP, arts. 6º, I, e 169', 'Local alterado não impede a perícia'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Confissão e exame de corpo de delito',
        enunciado:
          'Um homem é acusado de lesão corporal. A vítima não foi submetida a exame de corpo de delito, mas o acusado confessou, em interrogatório, ter causado as lesões. O juiz pode condenar apenas com base na confissão?',
        resolucao:
          'Não. Como a infração deixou vestígios (as lesões), o exame de corpo de delito é **indispensável** (CPP, art. 158), e a **confissão não pode suprir** a falta dele. Sem o exame, falta prova da materialidade, e a condenação não pode se apoiar só na confissão. A prova testemunhal só supre o exame se os vestígios tiverem desaparecido (art. 167), o que é exceção e exige a comprovação dessa situação. Em prova, o erro é aceitar a confissão como substituta do exame.',
      },
      {
        tipo: 'atencao',
        texto:
          'A pegadinha mais repetida: **confissão não supre exame de corpo de delito** (art. 158). A prova testemunhal só supre o exame quando os vestígios desapareceram (art. 167). Não confunda os dois casos. Outra armadilha: o **assistente técnico** não atua desde o início, mas só depois da admissão pelo juiz e da conclusão dos exames (art. 159, § 4º).',
      },
      {
        tipo: 'atencao',
        texto:
          'Na falta de perito oficial, o exame é feito por **duas pessoas** (art. 159, § 1º), e não por um único profissional. O laudo não é um resumo: ele descreve minuciosamente o que foi examinado. E o prazo de dez dias é de elaboração do laudo, com prorrogação apenas em casos excepcionais (art. 160, parágrafo único).',
      },
    ],
    fontes: [
      'BRASIL. Decreto-Lei nº 3.689, de 3 de outubro de 1941 (Código de Processo Penal), arts. 6º, I e II, 158, 159, 160, 162, 164, 167 e 169, texto compilado. Planalto: ' + CPP,
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- cadeia-custodia ---------- */
  {
    temaId: 'cadeia-custodia',
    titulo: 'Cadeia de custódia (Lei 13.964/2019)',
    resumo:
      'A banca cobra o conceito de cadeia de custódia (CPP, art. 158-A), o momento em que ela começa, o conceito de vestígio, as dez etapas (art. 158-B), a proibição de entrar em local isolado e remover vestígios sem liberação do perito (art. 158-C, § 2º), o lacre dos recipientes (art. 158-D), a central de custódia (art. 158-E) e a devolução do material após a perícia (art. 158-F).',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **cadeia de custódia** é o conjunto de procedimentos usados para **manter e documentar** o histórico cronológico de um vestígio, desde o reconhecimento até o descarte. Ela foi inserida no CPP pela **Lei 13.964/2019** (pacote anticrime), que acrescentou os arts. 158-A a 158-F. O objetivo é que a prova material chegue ao processo com a mesma integridade com que foi coletada, sem troca, contaminação ou alteração. Uma falha na cadeia não significa, por si, nulidade: cabe ao juiz avaliar se a falha compromete a confiabilidade da prova.\n\nO **art. 158-A** define a cadeia e diz que ela começa “com a preservação do local de crime” ou com procedimentos policiais ou periciais em que se detecte a existência de vestígio (§ 1º). Ou seja, ela **não começa no laboratório**. O agente público que reconhece um elemento de potencial interesse para a prova deve preservá-lo (§ 2º). **Vestígio** é todo objeto ou material bruto, visível ou latente, constatado ou recolhido, que se relaciona à infração penal (§ 3º). O **art. 158-B** lista **dez etapas**, em ordem: reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte. A ordem importa, porque as alternativas costumam embaralhá-la.\n\nO **art. 158-C** dá preferência ao perito oficial na coleta. Seu § 2º proíbe a entrada em locais isolados e a remoção de quaisquer vestígios de locais de crime antes da liberação pelo perito responsável, e a conduta configura **fraude processual**. O **art. 158-D** exige recipientes selados com lacres numerados e individualizados, que só podem ser abertos, em regra, pelo perito que vai proceder à análise. Cada rompimento de lacre é registrado na ficha de acompanhamento, com os dados do responsável e do novo lacre. O **art. 158-E** manda os Institutos de Criminalística manterem uma **central de custódia**, com protocolo de entrada e saída, identificação de todas as pessoas que acessam o vestígio e registro de cada movimentação. Por fim, o **art. 158-F** determina que, após a perícia, o material seja devolvido à central, onde permanece; se a central não tiver espaço ou condições, a autoridade pode indicar outro local de depósito.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Cadeia de custódia no CPP: regra, artigo e pegadinha',
          colunas: ['Ponto', 'Regra', 'Artigo', 'Pegadinha'],
          linhas: [
            ['Início', 'Preservação do local de crime ou procedimento que detecte vestígio', 'CPP, art. 158-A, § 1º', 'Não começa no laboratório'],
            ['Vestígio', 'Todo objeto ou material bruto, visível ou latente, relacionado à infração', 'CPP, art. 158-A, § 3º', 'Vestígio não é só o que foi periciado'],
            ['Etapas', 'Dez: reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte', 'CPP, art. 158-B', 'A ordem importa; as alternativas embaralham as etapas'],
            ['Coleta', 'Preferencialmente por perito oficial', 'CPP, art. 158-C, caput', '“Preferencialmente” não é “exclusivamente”'],
            ['Locais isolados', 'Proibida a entrada e a remoção de vestígios sem liberação do perito', 'CPP, art. 158-C, § 2º', 'A conduta configura fraude processual'],
            ['Recipientes', 'Selados com lacres numerados; em regra, só o perito que vai analisar abre', 'CPP, art. 158-D, §§ 1º e 3º', 'O rompimento do lacre é registrado na ficha'],
            ['Central de custódia', 'Protocolo, controle de acesso e registro de toda movimentação', 'CPP, art. 158-E', 'É obrigação dos Institutos de Criminalística'],
            ['Devolução', 'Após a perícia, o material volta à central', 'CPP, art. 158-F', 'Se a central não tiver espaço, outro local pode ser indicado'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Quebra da cadeia',
        enunciado:
          'Durante a investigação, um policial recolhe uma arma no local do crime sem acondicioná-la em recipiente lacrado e a leva no bolso até a delegacia. Depois, a arma é entregue ao perito sem registro de quem a manuseou. A defesa alega quebra da cadeia de custódia. Qual é a análise correta?',
        resolucao:
          'A coleta deveria ser feita preferencialmente por perito oficial (art. 158-C), e o vestígio deveria ser acondicionado em recipiente selado, com lacre numerado (art. 158-D). O transporte no bolso e a falta de registro de manuseio são falhas nas etapas de **acondicionamento** e **transporte** (art. 158-B), e a ausência de registro compromete a rastreabilidade. A consequência não é automática: cabe ao juiz verificar se a falha compromete a confiabilidade da prova. Em prova, a resposta correta descreve a falha etapa por etapa, e não apenas afirma que a prova é nula.',
      },
      {
        tipo: 'atencao',
        texto:
          'A pegadinha mais cobrada: a cadeia de custódia **não começa no laboratório**. Ela começa no local, com a preservação (art. 158-A, § 1º). Além disso, **entrar em local isolado ou remover vestígio** sem liberação do perito configura **fraude processual**, e não é apenas irregularidade administrativa (art. 158-C, § 2º).',
      },
      {
        tipo: 'atencao',
        texto:
          'O **lacre** rompido não é descartado: ele é acondicionado dentro do novo recipiente, e cada rompimento é registrado na ficha de acompanhamento (art. 158-D, §§ 4º e 5º). Essa é a parte que as bancas usam para criar alternativas erradas sobre o destino do lacre.',
      },
    ],
    fontes: [
      'BRASIL. Decreto-Lei nº 3.689/1941 (Código de Processo Penal), arts. 158-A a 158-F, texto compilado. Planalto: ' + CPP,
      'BRASIL. Lei nº 13.964, de 24 de dezembro de 2019 (pacote anticrime), que inseriu os arts. 158-A a 158-F no CPP. Planalto: ' + L13964,
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- cp-crimes-vida ---------- */
  {
    temaId: 'cp-crimes-vida',
    titulo: 'CP, arts. 121 a 128: crimes contra a vida',
    resumo:
      'A banca cobra o homicídio simples e as qualificadoras do art. 121, § 2º, o privilégio do § 1º, o feminicídio como crime autônomo (art. 121-A, incluído pela Lei 14.994/2024), a induzimento ao suicídio (art. 122), o infanticídio (art. 123), o aborto (arts. 124 a 127) e as hipóteses de aborto não punível (art. 128), com as penas de cada um.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **homicídio** é a morte de alguém provocada por outra pessoa. O **art. 121, caput**, prevê reclusão de **seis a vinte anos** para o homicídio simples. O **§ 1º** é o **privilégio**: se o agente comete o crime impelido por relevante valor social ou moral, ou sob o domínio de violenta emoção logo em seguida a injusta provocação da vítima, o juiz **pode** reduzir a pena de um sexto a um terço. O privilégio é causa de **diminuição**, e não de exclusão: o crime continua sendo homicídio. O **§ 2º** traz as **qualificadoras**, que elevam a pena para reclusão de **doze a trinta anos**: paga ou promessa de recompensa, ou outro motivo torpe (inciso I); motivo fútil (II); emprego de veneno, fogo, explosivo, asfixia, tortura ou outro meio insidioso ou cruel, ou de que possa resultar perigo comum (III); traição, emboscada ou dissimulação (IV); e para assegurar a execução, a ocultação, a impunidade ou a vantagem de outro crime (V).\n\nO **feminicídio** saiu do § 2º, VI, e virou crime autônomo no **art. 121-A**, incluído pela **Lei 14.994/2024**: matar mulher por razões da condição do sexo feminino, com pena de **vinte a quarenta anos** de reclusão. Considera-se haver essas razões quando o crime envolve violência doméstica e familiar ou menosprezo ou discriminação à condição de mulher (§ 1º). O aumento de um terço até a metade incide em hipóteses como a vítima gestante, menor de 14 anos ou com deficiência, e o descumprimento de medida protetiva (§ 2º). Pelo § 3º, as circunstâncias pessoais elementares se comunicam ao coautor ou partícipe.\n\nO **art. 122** pune induzir, instigar ou prestar auxílio material ao suicídio ou à automutilação, com reclusão de seis meses a dois anos. Se resulta lesão grave ou gravíssima, a pena é de um a três anos; se há suicídio consumado ou morte por automutilação, de dois a seis anos (§§ 1º e 2º). A pena é duplicada em casos de motivo egoístico, torpe ou fútil, ou de vítima menor ou com capacidade de resistência diminuída (§ 3º). O **art. 123** trata do **infanticídio**: matar, sob a influência do estado puerperal, o próprio filho, durante o parto ou logo após, com detenção de dois a seis anos. Sem essa influência, o fato é homicídio.\n\nOs **arts. 124 a 127** tratam do **aborto**. O art. 124 pune a gestante que provoca o aborto em si mesma ou consente que outro o provoque, com detenção de um a três anos. O art. 125 pune quem provoca aborto sem o consentimento da gestante, com reclusão de três a dez anos. O art. 126 pune quem o provoca com o consentimento da gestante, com reclusão de um a quatro anos; a pena do art. 125 se aplica se a gestante tem até 14 anos, ou é alienada ou tem deficiência mental, ou se o consentimento foi obtido por fraude, grave ameaça ou violência. O art. 127 aumenta as penas em um terço se sobrevém lesão corporal grave à gestante e as duplica se sobrevém a morte dela. O **art. 128** não pune o aborto praticado por médico se não há outro meio de salvar a vida da gestante (inciso I), ou se a gravidez resulta de estupro e o aborto é precedido de consentimento da gestante ou, quando incapaz, de seu representante legal (inciso II). O Planalto remete a ADPF 54 e a ADPF 1207 a esse artigo, como referência jurisprudencial, e a orientação atual deve ser conferida antes da resposta.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Crimes contra a vida (CP, arts. 121 a 128): pena e ponto cobrado',
          colunas: ['Crime', 'Pena', 'Artigo', 'Pegadinha'],
          linhas: [
            ['Homicídio simples', 'Reclusão de 6 a 20 anos', 'CP, art. 121, caput', 'Não confundir com a pena do feminicídio'],
            ['Homicídio privilegiado', 'Redução de 1/6 a 1/3 (o juiz pode reduzir)', 'CP, art. 121, § 1º', 'É causa de diminuição, e não de exclusão do crime'],
            ['Homicídio qualificado', 'Reclusão de 12 a 30 anos', 'CP, art. 121, § 2º', 'Incisos I a V; o inciso VI (feminicídio) foi revogado'],
            ['Feminicídio', 'Reclusão de 20 a 40 anos', 'CP, art. 121-A', 'Crime autônomo, e não qualificadora do art. 121'],
            ['Induzimento ou auxílio ao suicídio ou automutilação', 'Reclusão de 6 meses a 2 anos (caput)', 'CP, art. 122', 'A pena cresce com lesão grave, morte ou suicídio consumado'],
            ['Infanticídio', 'Detenção de 2 a 6 anos', 'CP, art. 123', 'Exige a influência do estado puerperal, durante o parto ou logo após'],
            ['Aborto pela gestante ou com seu consentimento', 'Detenção de 1 a 3 anos', 'CP, art. 124', 'Consentir que outro provoque também é crime'],
            ['Aborto por terceiro sem consentimento', 'Reclusão de 3 a 10 anos', 'CP, art. 125', 'Sem consentimento, a pena é maior'],
            ['Aborto por terceiro com consentimento', 'Reclusão de 1 a 4 anos', 'CP, art. 126', 'Gestante de até 14 anos: pena do art. 125'],
            ['Aborto não punível', 'Sem pena', 'CP, art. 128, I e II', 'Só para médico: vida da gestante, ou gravidez por estupro com consentimento'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Feminicídio ou homicídio qualificado?',
        enunciado:
          'Um homem mata a companheira em casa. O inquérito mostra que o crime foi motivado pelo fato de ela ter terminado a relação, e há histórico de violência doméstica. Na denúncia, o Ministério Público pede a condenação por homicídio qualificado pelo inciso VI do § 2º do art. 121. Qual é a tipificação mais adequada?',
        resolucao:
          'O feminicídio é crime autônomo, no **art. 121-A**: matar mulher por razões da condição do sexo feminino. Há essas razões quando o crime envolve violência doméstica e familiar (§ 1º). A tipificação correta é **feminicídio**, com pena de vinte a quarenta anos de reclusão. O inciso VI do § 2º do art. 121 foi revogado pela Lei 14.994/2024, de modo que a denúncia que se apoia nele está desatualizada. Em prova, a alternativa que mantém o feminicídio como qualificadora do art. 121, § 2º, VI, está errada.',
      },
      {
        tipo: 'atencao',
        texto:
          'A pegadinha mais cobrada: **feminicídio não é qualificadora do art. 121**. É crime autônomo, no art. 121-A, com pena de **vinte a quarenta anos** desde a Lei 14.994/2024. Outra armadilha: o **privilégio** do § 1º reduz a pena e não exclui o homicídio, e a violenta emoção só privilegia quando é logo seguida de injusta provocação da vítima.',
      },
      {
        tipo: 'atencao',
        texto:
          'O **infanticídio** é crime da mãe que mata o próprio filho sob a influência do estado puerperal, durante o parto ou logo após. Fora desse contexto, o fato é homicídio, com a pena do art. 121. E o aborto não punível do art. 128 é restrito ao médico: a lei não o estende a quem não é médico.',
      },
    ],
    fontes: [
      'BRASIL. Decreto-Lei nº 2.848, de 7 de dezembro de 1940 (Código Penal), arts. 121 a 128, texto compilado. Planalto: ' + CP,
      'BRASIL. Lei nº 14.994, de 9 de outubro de 2024, que criou o art. 121-A e revogou o inciso VI do § 2º do art. 121 do CP. Planalto: ' + L14994,
      'Jurisprudência citada pelo Planalto na nota ao art. 128: ADPF 54 e ADPF 1207 (conferir a orientação atual do STF).',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- cp-lesao-corporal ---------- */
  {
    temaId: 'cp-lesao-corporal',
    titulo: 'CP, art. 129: lesão corporal',
    resumo:
      'A banca cobra a lesão corporal simples (art. 129, caput), as formas graves do § 1º (incapacidade por mais de 30 dias, perigo de vida, debilidade permanente, aceleração de parto), as gravíssimas do § 2º (incapacidade permanente para o trabalho, enfermidade incurável, perda ou inutilização, deformidade, aborto), a lesão seguida de morte do § 3º e a importância do exame complementar para classificar a lesão.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **lesão corporal** é ofender a integridade corporal ou a saúde de outrem (art. 129, caput), com pena de **detenção de três meses a um ano**. A lei escalona o crime pelo **resultado** produzido, e é esse resultado que a perícia precisa demonstrar.\n\nO **§ 1º** trata das **lesões graves**, com reclusão de **um a cinco anos**. São quatro hipóteses: incapacidade para as ocupações habituais por mais de **trinta dias** (inciso I); perigo de vida (II); debilidade permanente de membro, sentido ou função (III); e aceleração de parto (IV). O **§ 2º** trata das **lesões gravíssimas**, com reclusão de **dois a oito anos**: incapacidade permanente para o trabalho (inciso I); enfermidade incurável (II); perda ou inutilização de membro, sentido ou função (III); deformidade permanente (IV); e aborto (V).\n\nO **§ 3º** prevê a **lesão seguida de morte**, também chamada de preterdolosa: resulta morte e as circunstâncias evidenciam que o agente não quis o resultado nem assumiu o risco de produzi-lo. A pena é de **reclusão de quatro a doze anos**. Se houve intenção de matar, o caso é de homicídio tentado, e não do § 3º.\n\nA violência doméstica tem regras próprias no **§ 9º**, que aplica a pena de reclusão de dois a cinco anos quando a lesão é praticada contra ascendente, descendente, irmão, cônjuge ou companheiro, ou em contexto de relação doméstica, de coabitação ou de hospitalidade. O texto do § 9º foi alterado mais de uma vez, e uma nota do Planalto indica alteração de 2026, por isso a redação vigente deve ser conferida. O **§ 13** trata da lesão praticada contra a mulher por razões da condição do sexo feminino, nos termos do § 1º do art. 121-A, também com reclusão de dois a cinco anos (redação da Lei 14.994/2024). O § 4º prevê a diminuição de um sexto a um terço nas mesmas hipóteses de privilégio do homicídio.\n\nA distinção entre as formas depende da **prova pericial**. A incapacidade para ocupações habituais por mais de trinta dias é apurada por exame de lesões. As formas gravíssimas dependem, muitas vezes, de **exame complementar**. O **art. 168 do CPP** prevê o exame complementar quando o primeiro exame foi incompleto, por determinação da autoridade policial ou judicial, de ofício, ou a requerimento do Ministério Público, do ofendido, do acusado ou de seu defensor. Por isso o laudo deve registrar o prazo de incapacidade e os resultados que podem ser permanentes, e não apenas descrever a lesão.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Lesão corporal (CP, art. 129): forma, resultado e pena',
          colunas: ['Forma', 'Resultado', 'Pena', 'Artigo'],
          linhas: [
            ['Simples', 'Ofensa à integridade ou à saúde, sem resultado grave', 'Detenção de 3 meses a 1 ano', 'CP, art. 129, caput'],
            ['Grave', 'Incapacidade por mais de 30 dias; perigo de vida; debilidade permanente de membro, sentido ou função; aceleração de parto', 'Reclusão de 1 a 5 anos', 'CP, art. 129, § 1º, I a IV'],
            ['Gravíssima', 'Incapacidade permanente para o trabalho; enfermidade incurável; perda ou inutilização de membro, sentido ou função; deformidade permanente; aborto', 'Reclusão de 2 a 8 anos', 'CP, art. 129, § 2º, I a V'],
            ['Seguida de morte (preterdolosa)', 'Morte sem intenção nem assunção de risco de produzi-la', 'Reclusão de 4 a 12 anos', 'CP, art. 129, § 3º'],
            ['Violência doméstica', 'Lesão contra ascendente, descendente, irmão, cônjuge ou companheiro, ou em contexto doméstico', 'Reclusão de 2 a 5 anos (conferir a redação vigente)', 'CP, art. 129, § 9º'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Grave ou gravíssima?',
        enunciado:
          'Um homem agride a esposa com um soco e um chute, causando fratura de costela. A vítima fica afastada das ocupações habituais por 45 dias. No exame de seguimento, constata-se perda permanente da audição de um ouvido. Qual é a classificação das lesões?',
        resolucao:
          'A incapacidade para ocupações habituais por mais de **trinta dias** caracteriza a lesão **grave** (§ 1º, I). A perda permanente da audição de um ouvido é perda ou inutilização de sentido (§ 2º, III), o que caracteriza lesão **gravíssima**. Quando as duas hipóteses aparecem, prevalece a forma mais grave, que é a gravíssima, com reclusão de dois a oito anos. Em prova, o ponto central é que o exame complementar é a prova que demonstra a permanência da perda.',
      },
      {
        tipo: 'atencao',
        texto:
          'A pegadinha mais cobrada: **lesão seguida de morte** (§ 3º) exige que o agente não tenha querido o resultado nem assumido o risco de produzi-lo. Se houve dolo de matar, o caso é homicídio. Outra confusão comum é entre prazo e permanência: incapacidade de **mais de 30 dias** é lesão grave, mas incapacidade **permanente** para o trabalho é gravíssima.',
      },
      {
        tipo: 'atencao',
        texto:
          'Sem exame complementar, a gravidade das lesões de caráter permanente não fica demonstrada. Por isso, a resposta correta quase sempre passa pela prova pericial, e não apenas pela descrição do ferimento. Confira no Planalto a redação atual do § 9º antes de responder questões sobre violência doméstica.',
      },
    ],
    fontes: [
      'BRASIL. Decreto-Lei nº 2.848/1940 (Código Penal), art. 129, §§ 1º a 4º, 9º e 13, e art. 121-A, texto compilado. Planalto: ' + CP,
      'BRASIL. Decreto-Lei nº 3.689/1941 (Código de Processo Penal), art. 168, texto compilado. Planalto: ' + CPP,
      'BRASIL. Lei nº 14.994, de 9 de outubro de 2024 (alterações ao CP sobre violência contra a mulher). Planalto: ' + L14994,
    ],
    atualizadoEm: '2026-12-02',
  },
];
