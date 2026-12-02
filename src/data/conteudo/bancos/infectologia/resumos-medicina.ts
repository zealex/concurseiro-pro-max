import type { ResumoTema } from '../../../types';

/** Resumos de Infectologia: ISTs, HIV, hepatites e meningites; arboviroses; zoonoses; antimicrobianos. */
export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- cm-infecto ---------- */
  {
    temaId: 'cm-infecto',
    titulo: 'HIV, sífilis e outras ISTs, hepatites virais e meningites',
    resumo:
      'A banca cobra o manejo prático: a sífilis tratada por estágio com penicilina G benzatina, a profilaxia pós-exposição ao HIV (até 72 horas, 28 dias), a sorologia e a vacinação das hepatites e a meningite bacteriana como urgência em que o antibiótico não espera a punção.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**HIV** é um retrovírus que infecta sobretudo os linfócitos T CD4+. Sem tratamento, a queda progressiva dos CD4 leva à **aids**, quando surgem infecções oportunistas e neoplasias definidoras. No SUS, o diagnóstico começa com **teste rápido** de antígeno e anticorpo (quarta geração); um resultado reagente é confirmado conforme o protocolo do Ministério da Saúde.\n\nA regra atual é **tratar todas as pessoas que vivem com HIV**, independentemente da contagem de CD4. A **terapia antirretroviral (TARV)** leva a carga viral a níveis indetectáveis, e a pessoa com carga viral indetectável de forma sustentada não transmite o vírus pela via sexual (**indetectável = intransmissível**). Essa informação é o centro da prevenção combinada.',
      },
      {
        tipo: 'texto',
        texto:
          'A **profilaxia pós-exposição (PEP)** é indicada após exposição de risco ao HIV: relação sexual desprotegida, violência sexual ou acidente com material biológico. É uma urgência. Deve começar o mais cedo possível e **no máximo até 72 horas** após a exposição, com **28 dias** de tratamento e acompanhamento pela equipe de saúde.\n\nA **PrEP** é outra estratégia: a pessoa sem HIV, com risco contínuo, usa o antirretroviral **antes** da exposição, como prevenção de rotina. Não confunda: a PEP é pontual e emergencial; a PrEP é contínua.',
      },
      {
        tipo: 'texto',
        texto:
          'A sífilis é causada pelo Treponema pallidum. O diagnóstico combina o teste **não treponêmico** (VDRL ou RPR, usado para titular e acompanhar o tratamento) com o **treponêmico** (que confirma a infecção). Um VDRL não reagente não exclui sífilis primária recente.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Sífilis adquirida: estágio × conduta × pegadinha',
          colunas: ['Estágio', 'Conduta (penicilina G benzatina, salvo indicação)', 'Pegadinha'],
          linhas: [
            ['Primária (cancro duro, indolor, em geral único)', '2,4 milhões UI IM, dose única', 'A sorologia pode ser negativa nessa fase; a clínica compatível basta para iniciar o tratamento'],
            ['Secundária (roséola, lesões mucocutâneas, condiloma plano)', '2,4 milhões UI IM, dose única', 'Lesões palmares e plantares são típicas e podem ser confundidas com outras doenças'],
            ['Latente recente (até 1 ano de infecção)', '2,4 milhões UI IM, dose única', 'Sem sintomas: o diagnóstico é sorológico, com história de exposição'],
            ['Latente tardia, terciária ou de duração ignorada', '3 doses semanais de 2,4 milhões UI IM (7,2 milhões UI no total)', 'Dose única não basta: é a pegadinha que a banca mais repete'],
            ['Neurossífilis', 'Penicilina G cristalina IV em doses altas, por 10 a 14 dias', 'A benzatina não é usada na neurossífilis'],
            ['Gestante', 'Penicilina G benzatina, a única opção eficaz; dessensibilizar se houver alergia', 'Não há alternativa eficaz na gestação; a parceria também é tratada'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Hepatite A**: transmissão fecal-oral. Não evolui para forma crônica e é prevenida pela vacina.',
          '**Hepatite B**: transmissão sexual, parenteral e vertical; pode se cronificar. O **HBsAg** indica infecção ativa; o **anti-HBs** indica imunidade (vacina ou infecção resolvida); o anti-HBc sinaliza contato prévio com o vírus.',
          '**Hepatite C**: transmissão sobretudo parenteral e cronificação frequente. O tratamento com antivirais de ação direta leva à cura na maioria dos casos.',
          '**Hepatite D** (delta): só ocorre na presença do vírus B, como coinfecção ou superinfecção.',
          '**Hepatite E**: transmissão fecal-oral e zoonótica (suínos). A forma grave preocupa sobretudo a gestante.',
          '**Meningite bacteriana** (meningococo, pneumococo, Haemophilus influenzae): LCR com pleocitose neutrofílica, glicose baixa e proteína alta. Tratamento empírico imediato com ceftriaxona ou cefotaxima, com vancomicina quando há risco de pneumococo resistente. O antibiótico não é adiado para fazer a punção.',
          '**Dexametasona** na meningite bacteriana: indicada antes ou junto com a primeira dose de antibiótico, sobretudo na suspeita de meningite pneumocócica. Se for dada depois do antibiótico, o benefício é menor, mas o antibiótico nunca deve ser atrasado por ela.',
          '**Meningite viral**: LCR com linfocitose e glicose normal, em geral autolimitada. **Tuberculosa**: linfocitose, proteína alta e glicose baixa, com evolução mais lenta.',
          '**Criptocócica**: típica de pessoa com HIV e CD4 baixo. O diagnóstico usa o antígeno criptocócico.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Cancro duro e sorologia não reagente',
        enunciado:
          'Homem de 30 anos apresenta lesão indolor, endurecida e única na glande há 5 dias. Nega outros sintomas. O VDRL é não reagente. Assinale a conduta mais adequada.',
        resolucao:
          'O cancro duro indolor é sífilis primária até prova em contrário. A sorologia pode ser negativa nessa fase, então o VDRL não exclui o diagnóstico. A conduta não espera o resultado: penicilina G benzatina 2,4 milhões UI IM, dose única, com tratamento da parceria e acompanhamento sorológico.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Sífilis latente tardia** ou de duração ignorada não se trata com dose única: são três doses semanais de benzatina (7,2 milhões UI). A **gestante** só tem a penicilina como opção eficaz. Sífilis gestacional e congênita são de notificação compulsória. Contato íntimo de caso de meningite meningocócica recebe **quimioprofilaxia** (rifampicina, ciprofloxacino ou ceftriaxona), enquanto o contato casual não recebe.',
      },
    ],
    fontes: [
      'BRASIL. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com Infecções Sexualmente Transmissíveis (IST): sífilis. Brasília, versão vigente.',
      'BRASIL. Ministério da Saúde. Guia rápido de sífilis. https://www.gov.br/aids/pt-br/assuntos/ist/materiais-informativos/guia-rapido-sifilis.pdf',
      'BRASIL. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para Profilaxia Pós-Exposição (PEP) de Risco à Infecção pelo HIV. https://www.gov.br/conitec/pt-br/midias/protocolos/PCDTPEP.pdf',
      'BRASIL. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para HIV/aids em adultos, versão vigente.',
      'BRASIL. Ministério da Saúde. Guia de Vigilância em Saúde: meningites e hepatites virais, versão vigente.',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- cm-arboviroses ---------- */
  {
    temaId: 'cm-arboviroses',
    titulo: 'Dengue, chikungunya, zika, febre amarela e malária',
    resumo:
      'A banca cobra a classificação de gravidade da dengue (grupos A a D e sinais de alarme), a diferenciação clínica das arboviroses e o tratamento da malária por espécie, com o teste de G6PD antes da primaquina.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'As **arboviroses** são transmitidas por artrópodes. O **Aedes aegypti** é o vetor de dengue, chikungunya e zika. A febre amarela silvestre é transmitida por mosquitos silvestres (gêneros Haemagogus e Sabethes), e a **malária** é transmitida por mosquitos do gênero Anopheles.',
      },
      {
        tipo: 'texto',
        texto:
          '**Dengue** é classificada em grupos pelo Manual do Ministério da Saúde (6ª edição, 2024). O **grupo A** não tem sinais de alarme, condição especial, risco social nem comorbidade. O **grupo B** não tem sinais de alarme, mas tem condição especial, risco social ou comorbidade. O **grupo C** tem **sinais de alarme** sem sinais de gravidade. O **grupo D** é a **dengue grave**: extravasamento plasmático grave, sangramento grave ou comprometimento de órgão.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Dengue: classificação e conduta (Manual do Ministério da Saúde, 2024)',
          colunas: ['Grupo', 'Critério', 'Conduta'],
          linhas: [
            ['A', 'Sem sinais de alarme, sem condição especial, sem risco social e sem comorbidade', 'Hidratação oral e analgesia com paracetamol'],
            ['B', 'Sem sinais de alarme, mas com condição especial, risco social ou comorbidade', 'Hidratação oral com observação e reavaliação'],
            ['C', 'Com sinais de alarme, sem sinais de gravidade', 'Hidratação venosa e observação em unidade com leitos'],
            ['D', 'Dengue grave: extravasamento grave, sangramento grave ou comprometimento de órgão', 'Reposição venosa em leito de maior complexidade'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'Dor abdominal intensa e contínua.',
          'Vômitos persistentes.',
          'Acúmulo de líquidos (ascite, derrame pleural ou pericárdico).',
          'Hipotensão postural e/ou lipotímia.',
          'Sangramento de mucosa.',
          'Letargia e/ou irritabilidade.',
          'Hepatomegalia maior que 2 cm.',
          'Aumento progressivo do hematócrito com queda rápida de plaquetas.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'Os sinais de alarme costumam surgir na **fase de remissão da febre**, quando a temperatura cai, e não no auge do quadro. A melhora da febre é, portanto, o momento de maior risco de descompensação, e o paciente precisa ser reavaliado. No diagnóstico, o **NS1** é útil nos primeiros dias de sintomas, e a **sorologia IgM** entra depois. O hemograma pode mostrar leucopenia e plaquetopenia, com aumento do hematócrito à medida que o quadro evolui.',
      },
      {
        tipo: 'texto',
        texto:
          '**Chikungunya** cursa com febre alta de início súbito e **artralgia intensa e poliarticular**, que pode persistir por meses. É mais grave em idosos e em recém-nascidos de mães infectadas perto do parto (transmissão vertical). **Zika** causa exantema maculopapular pruriginoso, febre baixa e conjuntivite não purulenta; as complicações mais cobradas são a síndrome de Guillain-Barré e a microcefalia na gestação.\n\n**Febre amarela** tem fase de infecção e fase de intoxicação. O quadro grave cursa com icterícia, hemorragias (gengivorragia, hematêmese), albuminúria e oligúria. O **sinal de Faget** (bradicardia relativa com febre alta) ajuda, mas não é patognomônico. A vacina 17DD é a prevenção, e a OMS recomenda dose única com proteção de longa duração.',
      },
      {
        tipo: 'texto',
        texto:
          'A **malária** é causada por Plasmodium. O P. vivax é o mais prevalente na Amazônia Legal; o P. falciparum causa as formas graves e complicadas (coma, acidose, anemia grave, insuficiência renal, hipoglicemia). O diagnóstico usa a **gota espessa**, que também quantifica a parasitemia, e o teste rápido. Pelo guia vigente (3ª edição, 2026), o P. vivax é tratado com **cloroquina por 3 dias**, seguida de **primaquina por 7 dias** ou de **tafenoquina em dose única**, conforme a **G6PD** e o peso. O P. falciparum é tratado com esquema à base de artemisinina, conforme o mesmo guia.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Dengue com sinais de alarme',
        enunciado:
          'Adulto de 25 anos, no 5º dia de febre, apresenta dor abdominal intensa e contínua e vômitos persistentes. Plaquetas em queda rápida e hematócrito em elevação. Não há sangramento grave nem choque. Assinale a classificação e a conduta.',
        resolucao:
          'Há sinais de alarme (dor abdominal intensa e contínua, vômitos persistentes, queda rápida de plaquetas com hematócrito em alta), sem sinais de gravidade: grupo C. Conduta: hidratação venosa, observação em unidade com leitos e reavaliação clínica e laboratorial. AAS e anti-inflamatórios ficam fora da prescrição.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Sinal de alarme não aparece no auge da febre**: aparece na queda da febre, e a melhora pode ser confundida com cura. Na dengue, **AAS e anti-inflamatórios são evitados** pelo risco de sangramento. **Primaquina e tafenoquina só após a dosagem de G6PD**: a deficiência pode causar hemólise grave.',
      },
    ],
    fontes: [
      'BRASIL. Ministério da Saúde. Dengue: diagnóstico e manejo clínico: adulto e criança. 6. ed. Brasília, 2024. https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/dengue/dengue_classificacao_risco_manejo_paciente.pdf',
      'BRASIL. Ministério da Saúde. Esquemas recomendados para o tratamento da malária no Brasil. https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/svsa/malaria/tratamento/esquemas-recomendados-para-o-tratamento-da-malaria-no-brasil.pdf',
      'BRASIL. Ministério da Saúde. Guia de tratamento da malária no Brasil. 3. ed. 2026.',
      'BRASIL. Ministério da Saúde. Guia de Vigilância em Saúde: febre amarela, chikungunya e zika, versão vigente.',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- cm-zoonoses ---------- */
  {
    temaId: 'cm-zoonoses',
    titulo: 'Zoonoses e peçonhentos: raiva, leptospirose, hantavirose e acidentes por animais',
    resumo:
      'A banca cobra a profilaxia da raiva por tipo de exposição, o quadro e a quimioprofilaxia da leptospirose, a transmissão da hantavirose e a soroterapia específica nos acidentes ofídicos, com a proibição de torniquete e incisão.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **raiva** é uma encefalite viral causada por vírus do gênero Lyssavirus. É transmitida pela **saliva** de animal infectado, por mordedura, arranhadura ou contato da saliva com mucosa ou ferida aberta. Cães e gatos são a principal fonte urbana; morcegos e animais silvestres importam mais no ambiente rural.\n\nDepois do início dos sintomas, a raiva é **praticamente sempre fatal**. Por isso a conduta é a **profilaxia pós-exposição**: a **lavagem imediata do ferimento com água e sabão** vem primeiro, depois a avaliação do **tipo de exposição**, a observação do animal agressor e, quando indicados, o **soro antirrábico** (SAR) e a **vacina**. O SAR é soro heterólogo de equinos hiperimunizados, ou imunoglobulina humana, com a parte infiltrada ao redor da lesão.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Raiva: tipo de exposição × conduta',
          colunas: ['Tipo', 'Exemplo', 'Conduta'],
          linhas: [
            ['I', 'Contato sem lesão, como tocar o animal', 'Sem indicação de profilaxia; orientar'],
            ['II', 'Arranhadura ou lambedura de pele com lesão superficial; mordedura leve sem sangramento', 'Vacina; soro não é indicado'],
            ['III', 'Mordedura ou lambedura de mucosa; ferimentos múltiplos ou profundos', 'Soro antirrábico e vacina'],
          ],
          nota:
            'O esquema vacinal e as doses seguem a norma vigente, que reduziu o número de doses da pós-exposição; conferir na versão atual. Se o animal agressor for sacrificado ou desaparecer, a profilaxia é completa.',
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **leptospirose** é causada por Leptospira spp., eliminada na urina de roedores (sobretudo ratos) que contaminam água e lama. A entrada se dá pela pele com lesão ou pelas mucosas, por isso é típica de enchentes e de saneamento precário. A doença tem duas fases: a **septicêmica** (febre, cefaleia intensa, mialgia de panturrilhas e conjuntivite, em geral sem icterícia) e a **imune** (icterícia, insuficiência renal e hemorragia pulmonar).\n\nO diagnóstico usa a **sorologia** (microaglutinação), que costuma ficar positiva depois da primeira semana, e a **PCR**, útil nos primeiros dias. O tratamento é com **doxiciclina** nos casos leves e com **penicilina G ou ceftriaxona** nos graves, que exigem internação. A forma ictérica grave é a **síndrome de Weil**.',
      },
      {
        tipo: 'lista',
        itens: [
          'O Ministério da Saúde (Nota Técnica 138/2022) **não indica quimioprofilaxia em massa** para a população exposta a enchentes.',
          'A **doxiciclina semanal** (200 mg) aparece em nota conjunta de sociedades de infectologia e da Secretaria Estadual de Saúde do RS (2024), para expostos de alto risco, como socorristas.',
          'A doxiciclina não é usada em gestantes e lactantes.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'A **hantavirose** é transmitida pela inalação de aerossóis contaminados com urina, fezes e saliva de **roedores silvestres** (ex.: gênero Oligoryzomys). A **síndrome cardiopulmonar por hantavírus** tem fase prodrômica (febre, mialgia, cefaleia, sintomas gastrointestinais) seguida de fase cardiopulmonar, com edema pulmonar **não cardiogênico** e choque. Não há antiviral específico; o tratamento é de suporte intensivo. A prevenção está em limpar ambientes fechados com roedores **umedecidos com desinfetante**, para não gerar aerossol.',
      },
      {
        tipo: 'texto',
        texto:
          'Os **acidentes ofídicos** são os mais cobrados. A conduta é a **soroterapia específica**, o mais cedo possível, conforme a gravidade e o gênero da serpente. O **teste de coagulação em tubo de vidro**, à beira do leito, ajuda a identificar a incoagulabilidade do Bothrops. Na picada de escorpião, o Tityus serrulatus é o mais grave. A aranha-armadeira (Phoneutria) causa dor intensa e priapismo; a aranha-marrom (Loxosceles) causa lesão necrótica de evolução lenta e pode levar a hemólise. A lagarta Lonomia obliqua causa coagulopatia de consumo. Cada um tem soro específico.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Serpentes peçonhentas: gênero × quadro × soro',
          colunas: ['Gênero (nome popular)', 'Quadro característico', 'Soro específico'],
          linhas: [
            ['Bothrops (jararaca)', 'Dor e edema local, hemorragia e incoagulabilidade do sangue', 'Antibotrópico'],
            ['Crotalus (cascavel)', 'Pouca dor local; neurotoxicidade, mialgia e urina escura (mioglobinúria)', 'Antibotrópico-crotálico'],
            ['Lachesis (surucucu)', 'Dor e edema local, com sinais colinérgicos (bradicardia, sudorese)', 'Antilaquético'],
            ['Micrurus (coral verdadeira)', 'Pouca ou nenhuma dor local; paralisia flácida (ptose, paralisia)', 'Antielapídico'],
          ],
        },
      },
      {
        tipo: 'exemplo',
        titulo: 'Picada de serpente na zona rural',
        enunciado:
          'Trabalhador rural picado por serpente apresenta dor e edema no membro, sangramento gengival e tempo de coagulação alterado no tubo de vidro. Assinale a conduta mais adequada.',
        resolucao:
          'Quadro de Bothrops, com coagulopatia. Conduta: soroterapia antibotrópica, com observação clínica e laboratorial. Não aplicar torniquete nem fazer incisão ou sucção. O acidente é de notificação compulsória.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Torniquete e incisão são proibidos** no acidente ofídico. Na picada de coral (Micrurus), a falta de dor local não exclui envenenamento, porque os sinais neurológicos podem demorar a aparecer. Na raiva, a **lavagem com água e sabão** é o primeiro passo e não pode ser substituída por antisséptico ou pela espera do resultado do animal.',
      },
    ],
    fontes: [
      'BRASIL. Ministério da Saúde. Normas técnicas de profilaxia da raiva humana. Brasília, 2011, versão vigente.',
      'BRASIL. Ministério da Saúde. Nota Técnica nº 138/2022: estratégias para enfrentamento da leptospirose durante inundações. https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/notas-tecnicas/2022/nota-tecnica-138-2022-estrategias-para-enfrentamento-da-leptospirose-durante-inundacoes.pdf',
      'SOCIEDADE BRASILEIRA DE INFECTOLOGIA; SOCIEDADE GAÚCHA DE INFECTOLOGIA; SECRETARIA ESTADUAL DE SAÚDE DO RS. Nota técnica conjunta sobre quimioprofilaxia da leptospirose, 2024.',
      'BRASIL. Ministério da Saúde. Guia de Vigilância em Saúde: animais peçonhentos, versão vigente.',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- cm-antimicrobianos ---------- */
  {
    temaId: 'cm-antimicrobianos',
    titulo: 'Antimicrobianos, infecções urinárias, de pele e parasitoses intestinais',
    resumo:
      'A banca cobra o mecanismo e a toxicidade típica de cada classe, a escolha empírica na cistite e na pielonefrite, a diferença entre erisipela e celulite e o fármaco de cada parasitose intestinal.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Os **antimicrobianos** agem por mecanismos que a banca cobra: inibição da **parede celular** (beta-lactâmicos e glicopeptídeos, como a vancomicina), da **síntese proteica** (macrolídeos, tetraciclinas, aminoglicosídeos e linezolida), da **síntese de DNA** (fluoroquinolonas e metronidazol) e do **ácido fólico** (sulfametoxazol-trimetoprim). Conhecer o mecanismo ajuda a prever o espectro e a toxicidade.\n\nO uso racional começa com **cultura antes da primeira dose**, quando é possível, e com a escolha empírica de acordo com a flora e o perfil de resistência do serviço. Depois vem o **desescalonamento**: trocar o antibiótico de amplo espectro pelo de espectro mais estreito, quando a cultura permite.',
      },
      {
        tipo: 'lista',
        itens: [
          '**Aminoglicosídeos** (gentamicina, amicacina): nefrotoxicidade e ototoxicidade; ajustar pela função renal.',
          '**Vancomicina**: nefrotoxicidade; a infusão rápida causa a “síndrome do homem vermelho”, por liberação de histamina. Infundir devagar.',
          '**Fluoroquinolonas**: tendinopatia, inclusive do tendão de Aquiles, e prolongamento do QT. Evitar na gestação.',
          '**Macrolídeos**: prolongamento do QT e interações medicamentosas pelo CYP3A4.',
          '**Metronidazol**: efeito tipo dissulfiram com álcool e neuropatia periférica no uso prolongado.',
          '**Tetraciclinas**: contraindicadas na gestação e em crianças pequenas, por causa de dentes e ossos.',
          '**Sulfametoxazol-trimetoprim**: hipercalemia e reações cutâneas graves; evitar na gestação.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'Na **cistite não complicada** da mulher, sem fatores de complicação e sem febre, a escolha empírica inclui **fosfomicina trometamol em dose única** (3 g) ou **nitrofurantoína**. As fluoroquinolonas ficam reservadas, porque expõem a efeitos adversos graves. Na **pielonefrite**, com febre e dor lombar, usa-se fluoroquinolona ou ceftriaxona, em geral por 7 a 14 dias, conforme a gravidade e a cultura.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Infecção urinária: quadro × conduta × pegadinha',
          colunas: ['Quadro', 'Conduta', 'Pegadinha'],
          linhas: [
            ['Cistite não complicada em mulher', 'Fosfomicina trometamol em dose única (3 g) ou nitrofurantoína', 'Fluoroquinolona não é a primeira escolha, por resistência e efeitos adversos'],
            ['Pielonefrite', 'Fluoroquinolona ou ceftriaxona, em geral por 7 a 14 dias', 'Febre e dor lombar definem o quadro; o tratamento é mais longo'],
            ['Cistite na gestação', 'Nitrofurantoína ou cefalexina', 'Fluoroquinolona e tetraciclina são evitadas na gestação'],
            ['Bacteriúria assintomática', 'Não tratar, fora da gestação e de procedimentos urológicos com mucosa lesada', 'Tratar bacteriúria assintomática fora desses casos é erro frequente'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'Na pele, a distinção entre **erisipela** e **celulite** é a pegadinha clássica. A erisipela é mais superficial, com placa eritematosa de **bordas elevadas e bem delimitadas**, em geral por estreptococo do grupo A. A celulite atinge a derme profunda e o subcutâneo, com **bordas mal delimitadas**, e está mais associada ao Staphylococcus aureus.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Infecções de pele e escabiose',
          colunas: ['Infecção', 'Agente típico', 'Conduta'],
          linhas: [
            ['Impetigo', 'S. aureus e estreptococos', 'Lesão localizada: mupirocina tópica; lesões extensas: antibiótico oral, como a cefalexina'],
            ['Furúnculo', 'S. aureus', 'Compressas mornas e drenagem; antibiótico se houver febre ou extensão'],
            ['Erisipela', 'Estreptococo do grupo A', 'Antibiótico com cobertura para estreptococo, em geral penicilina'],
            ['Celulite', 'S. aureus e estreptococos', 'Antibiótico com cobertura para S. aureus, conforme a gravidade'],
            ['Escabiose (sarna)', 'Sarcoptes scabiei', 'Permetrina creme 5%, do pescoço para baixo, com tratamento dos contatos'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Geo-helmintíases** (ascaridíase, ancilostomíase e tricuríase): albendazol 400 mg em dose única, padrão do SUS.',
          '**Oxiurose**: albendazol, com repetição após uma a duas semanas em caso de reinfecção; tratar a família.',
          '**Giardíase**: nitroimidazólicos, como metronidazol ou tinidazol.',
          '**Esquistossomose** e **teníase**: praziquantel.',
          '**Estrongiloidíase**: ivermectina.',
          '**Amebíase intestinal**: metronidazol para a forma tecidual, associado a um amebicida de luz intestinal.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Cistite em mulher jovem',
        enunciado:
          'Mulher de 25 anos apresenta disúria e polaciúria há dois dias, sem febre e sem dor lombar. Não há comorbidades nem gestação. Assinale a conduta empírica mais adequada.',
        resolucao:
          'Cistite não complicada. Conduta: fosfomicina trometamol em dose única (3 g) ou nitrofurantoína. A fluoroquinolona não é a primeira escolha nesse quadro, por resistência e efeitos adversos.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Prurido anal noturno na criança',
        enunciado:
          'Criança de 6 anos apresenta prurido anal noturno e irritabilidade. Assinale a parasitose mais provável e o tratamento de primeira linha.',
        resolucao:
          'Oxiurose (Enterobius vermicularis). Tratamento com albendazol em dose única, repetido após uma a duas semanas em caso de reinfecção, com tratamento dos contatos, higiene das mãos e das unhas.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Bacteriúria assintomática não se trata** fora da gestação e de procedimentos urológicos. **Tetraciclina** na gestação e em criança pequena, e **fluoroquinolona** na gestação, são erros de prova. Metronidazol com álcool causa reação tipo dissulfiram.',
      },
    ],
    fontes: [
      'BRASIL. Ministério da Saúde. Relação Nacional de Medicamentos Essenciais (RENAME) e Formulário Terapêutico Nacional, versões vigentes.',
      'SECRETARIA DE ESTADO DA SAÚDE DE SÃO PAULO. Relação Estadual de Medicamentos: albendazol (geo-helmintíase), v3, fev. 2025.',
      'SOCIEDADE BRASILEIRA DE INFECTOLOGIA. Diretrizes para infecção do trato urinário, versão vigente.',
    ],
    atualizadoEm: '2026-12-02',
  },
];
