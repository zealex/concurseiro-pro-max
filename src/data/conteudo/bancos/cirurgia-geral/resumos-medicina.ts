import type { ResumoTema } from '../../../types';

/* Fontes (nomes e versões vigentes; conferir o link oficial antes de publicar nova versão). */
const ATUALIZADO = '2026-12-02';

const FONTE_WSES =
  'WSES. Jerusalem guidelines for acute appendicitis (Di Saverio et al., 2020), versão vigente.';
const FONTE_TG18 =
  'Tokyo Guidelines 2018 (TG18): diretrizes para colecistite e colangite aguda, versão vigente.';
const FONTE_ATLANTA =
  'Classificação de Atlanta revisada para pancreatite aguda, versão vigente.';
const FONTE_HINCHEY =
  'Classificação de Hinchey (1978), modificada, para diverticulite aguda complicada.';
const FONTE_ASA =
  'ASA. Classificação do estado físico (ASA) e ASA Practice Guidelines for Preoperative Fasting (2017), versões vigentes.';
const FONTE_RCRI =
  'Lee TH et al. Derivation and prospective validation of a simple index for prediction of cardiac risk of major noncardiac surgery (Circulation, 1999).';
const FONTE_PROFILAXIA =
  'ASHP/IDSA/SIS/SHEA. Guidelines for Antimicrobial Prophylaxis in Surgery (2013), versão vigente.';
const FONTE_ISC =
  'CDC/NHSN. Guideline for the prevention of surgical site infection, versão vigente; classificação de Altemeier.';
const FONTE_ANESTESIA_LOCAL =
  'SBA. Referências de anestesia local e doses máximas de lidocaína (bula e diretrizes), versões vigentes.';
const FONTE_HERNIA =
  'HerniaSurge Group. International guidelines for groin hernia management (2018), versão vigente.';
const FONTE_GOLIGHER =
  'Classificação de Goligher para hemorroidas (graus I a IV), versão vigente de referência em coloproctologia.';
const FONTE_PARKS =
  'Parks AG, Gordon PH, Hardcastle JD. A classification of fistula-in-ano (1976); regra de Goodsall (1900).';
const FONTE_SBCP =
  'SBCP. Diretrizes e consensos da Sociedade Brasileira de Coloproctologia sobre doença hemorroidária, fissura anal e fístula perianal, versões vigentes.';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- cir-abdome-agudo ---------- */
  {
    temaId: 'cir-abdome-agudo',
    titulo: 'Abdome agudo: apendicite, colecistite, obstrução e perfuração',
    resumo:
      'A banca cobra o raciocínio do abdome agudo: o Escore de Alvarado na apendicite, os sinais de peritonite, a colecistite e a colangite pela tríade e pela pêntade de Charcot e Reynolds, a diferença entre obstrução mecânica e íleo, a hérnia encarcerada e o volvo de sigmoide, e a conduta diante da perfuração.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Abdome agudo** é a dor abdominal de início recente e intensidade importante, que pode exigir decisão cirúrgica em horas. As causas se agrupam em **inflamatórias** (apendicite, colecistite, pancreatite), **obstrutivas** (mecânicas ou funcionais), **perfurativas** (úlcera, divertículo) e **vasculares** (isquemia mesentérica).\n\nA anamnese e o exame físico orientam a investigação. A **dor migratória**, que começa no epigástrio ou na região periumbilical e se desloca para o quadrante inferior direito, sugere apendicite. A dor em hipocôndrio direito com **sinal de Murphy** positivo sugere colecistite. Sinais de **irritação peritoneal**, como defesa, rigidez e **descompressão dolorosa** (sinal de Blumberg), indicam peritonite e exigem cirurgia.\n\nOs exames complementares ajudam, mas não substituem o exame clínico. A **ultrassonografia** é o primeiro exame para as vias biliares. A **tomografia com contraste** é amplamente usada na dúvida diagnóstica no adulto. A radiografia de abdome pode mostrar **pneumoperitônio** (ar sob o diafragma) e **níveis hidroaéreos** na obstrução.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Sinais semiológicos da apendicite',
          colunas: ['Sinal', 'Manobra', 'Achado sugestivo'],
          linhas: [
            ['McBurney', 'Palpação do ponto situado a um terço da distância entre a espinha ilíaca anterossuperior direita e o umbigo', 'Dor no ponto de McBurney'],
            ['Blumberg', 'Compressão lenta e liberação brusca da fossa ilíaca direita', 'Dor que piora na descompressão, sinal de irritação peritoneal'],
            ['Rovsing', 'Compressão da fossa ilíaca esquerda', 'Dor na fossa ilíaca direita'],
            ['Psoas', 'Extensão passiva da coxa direita com o paciente em decúbito lateral esquerdo', 'Dor na fossa ilíaca direita, por inflamação do músculo psoas'],
            ['Obturador', 'Flexão e rotação interna do quadril direito', 'Dor hipogástrica, por inflamação pélvica'],
          ],
        },
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Escore de Alvarado (apendicite aguda)',
          colunas: ['Item', 'Pontos'],
          linhas: [
            ['Migração da dor para a fossa ilíaca direita', '1'],
            ['Anorexia', '1'],
            ['Náuseas ou vômitos', '1'],
            ['Dor à palpação da fossa ilíaca direita', '2'],
            ['Descompressão dolorosa', '1'],
            ['Febre igual ou acima de 37,3 °C', '1'],
            ['Leucocitose acima de 10.000/mm³', '2'],
            ['Desvio à esquerda (neutrofilia)', '1'],
          ],
          nota: 'Total de 10 pontos. Escore de 7 ou mais indica cirurgia; de 5 a 6, observação com exames complementares; de 4 ou menos, baixa probabilidade.',
        },
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Quadros do abdome agudo: achado-chave e conduta',
          colunas: ['Quadro', 'Achado-chave', 'Conduta'],
          linhas: [
            ['Apendicite não complicada', 'Dor migratória, dor em fossa ilíaca direita e Blumberg positivo', 'Antibiótico e apendicectomia, aberta ou videolaparoscópica'],
            ['Apendicite complicada', 'Febre alta, massa palpável ou sepse', 'Antibiótico e drenagem do abscesso, ou cirurgia, conforme o caso'],
            ['Colecistite aguda', 'Murphy positivo, febre e leucocitose; ultrassom com espessamento da parede', 'Antibiótico e colecistectomia precoce'],
            ['Colangite aguda', 'Tríade de Charcot ou pêntade de Reynolds', 'Antibiótico e drenagem biliar urgente, por CPRE'],
            ['Pancreatite biliar', 'Lipase acima de 3 vezes o limite superior e dor em faixa para o dorso', 'Suporte clínico; colecistectomia na mesma internação quando a forma é leve'],
            ['Volvo de sigmoide', 'Idoso com constipação, distensão e imagem em grão de café', 'Descompressão endoscópica; cirurgia se houver isquemia ou peritonite'],
            ['Hérnia encarcerada', 'Massa irredutível e dolorosa na parede', 'Cirurgia de urgência, pelo risco de estrangulamento'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Colecistite aguda:** dor em hipocôndrio direito, Murphy positivo, febre e leucocitose. O tratamento é antibiótico associado à colecistectomia precoce, de preferência nas primeiras 72 horas do início dos sintomas (TG18).',
          '**Colangite aguda:** a **tríade de Charcot** (febre, icterícia e dor em hipocôndrio direito) define o quadro. A **pêntade de Reynolds** acrescenta hipotensão e alteração do estado mental, o que indica sepse grave. O tratamento é antibiótico e drenagem biliar urgente.',
          '**Pancreatite aguda:** dor epigástrica em faixa, irradiada para o dorso. A **lipase acima de 3 vezes o limite superior** é mais específica que a amilase. As causas mais comuns são a biliar e o álcool.',
          '**Obstrução mecânica:** causada por bridas, hérnia encarcerada, neoplasia ou volvo. Há cólica, distensão, vômitos e parada da eliminação de gases e fezes.',
          '**Íleo paralítico:** não há obstrução mecânica. Causas comuns são o pós-operatório, distúrbios eletrolíticos, medicamentos e peritonite.',
          '**Volvo de sigmoide:** ocorre em idosos com constipação crônica. A radiografia mostra o sigmoide dilatado, em imagem de grão de café. Sem isquemia, a descompressão endoscópica é o primeiro passo.',
          '**Perfuração de úlcera:** dor súbita e intensa, em “tábua”, com pneumoperitônio na radiografia. O tratamento cirúrgico é a sutura com retalho omental (sutura de Graham).',
          '**Diverticulite complicada:** classificada por Hinchey. Abscesso pericólico (I) e abscesso à distância (II) são tratados com antibiótico e, quando necessário, drenagem; peritonite purulenta (III) e fecal (IV) exigem cirurgia.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Apendicite com escore de Alvarado',
        enunciado:
          'Homem de 22 anos com dor periumbilical há 12 horas, que migrou para a fossa ilíaca direita. Refere náuseas, tem febre de 37,9 °C, leucócitos de 14.000/mm³ com desvio à esquerda e Blumberg positivo. Não relata anorexia. Qual o escore de Alvarado e a conduta?',
        resolucao:
          'Migração (1) + náuseas (1) + dor na fossa ilíaca direita (2) + descompressão dolorosa (1) + febre (1) + leucocitose (2) + desvio à esquerda (1) = **9 pontos**. Escore de 7 ou mais indica cirurgia. Conduta: **apendicectomia**, com antibiótico profilático.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Volvo de sigmoide',
        enunciado:
          'Idoso de 78 anos, constipado há semanas, com distensão abdominal importante e vômitos. A radiografia mostra imagem em grão de café, com alça sigmoide dilatada. Não há sinais de peritonite. Qual a primeira conduta?',
        resolucao:
          'Diagnóstico de **volvo de sigmoide**. Como não há peritonite, a primeira conduta é a **descompressão endoscópica** por retossigmoidoscopia. Se houver isquemia, gangrena ou peritonite, a indicação é cirurgia de urgência, com ressecção do segmento acometido.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) Alvarado de 7 ou mais indica cirurgia; de 5 a 6, observação e exames. (b) Murphy positivo é da colecistite. Charcot é da colangite. A **pêntade de Reynolds** acrescenta hipotensão e confusão, e indica sepse grave. (c) Para pancreatite, a lipase acima de 3 vezes o limite é o critério mais específico. (d) Volvo de sigmoide é de idoso constipado, com imagem em grão de café, e a primeira conduta é endoscópica quando não há isquemia. (e) Hérnia encarcerada é urgência. (f) Blumberg positivo é sinal de peritonite e indica cirurgia.',
      },
    ],
    fontes: [FONTE_WSES, FONTE_TG18, FONTE_ATLANTA, FONTE_HINCHEY],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cir-perioperatorio ---------- */
  {
    temaId: 'cir-perioperatorio',
    titulo: 'Avaliação pré-operatória, pós-operatório e pequenas cirurgias',
    resumo:
      'A banca cobra a estratificação de risco pela ASA e pelo RCRI, o jejum pré-operatório, a profilaxia antimicrobiana com cefazolina, a classificação das infecções de sítio cirúrgico, a causa da febre pós-operatória (os 5 Ws) e as doses máximas de anestésico local nas pequenas cirurgias.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **avaliação pré-operatória** tem três objetivos: estimar o risco do paciente, identificar condições tratáveis antes da cirurgia e definir medicações e exames. Os exames devem ser solicitados por **indicação clínica**, e não de rotina. Exames normais não compensam uma doença clínica descompensada.\n\nA **classificação da ASA** (American Society of Anesthesiologists) descreve o **estado físico** em seis classes. A classe I é o paciente saudável; a II, doença sistêmica leve; a III, doença grave sem incapacidade; a IV, doença grave que ameaça a vida; a V, o moribundo sem expectativa de sobrevida sem a cirurgia; e a VI, o doador de órgãos em morte encefálica. A ASA não é, por si, um índice de risco cirúrgico, embora se correlacione com ele.\n\nPara **risco cardíaco**, usa-se o **RCRI** (Lee), que soma 1 ponto para cada um de seis fatores: cirurgia intraperitoneal, intratorácica ou vascular suprainguinal; insuficiência cardíaca; doença cerebrovascular prévia; diabetes em uso de insulina; e creatinina acima de 2 mg/dL. Quanto maior a soma, maior o risco de eventos cardíacos.\n\nNa **pequena cirurgia**, o procedimento é feito com anestesia local, em ambiente ambulatorial. As mesmas regras de assepsia, de dose máxima de anestésico e de acompanhamento pós-procedimento se aplicam.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Febre pós-operatória: os 5 Ws',
          colunas: ['Causa', 'Origem típica', 'Como investigar ou conduzir'],
          linhas: [
            ['Wind (pulmão)', 'Atelectasia ou pneumonia', 'Radiografia de tórax, fisioterapia respiratória e espirometria de incentivo'],
            ['Water (urina)', 'Infecção urinária, sobretudo com sonda vesical', 'Urina, urocultura e retirada precoce da sonda'],
            ['Wound (ferida)', 'Infecção de sítio cirúrgico', 'Exame da ferida, drenagem e antibiótico, conforme a classificação'],
            ['Walking (deambulação)', 'Trombose venosa profunda ou tromboembolismo', 'Doppler venoso ou angiotomografia, conforme a suspeita'],
            ['Wonder drugs (medicamentos)', 'Reação a fármacos', 'Revisar as medicações em uso e suspender o fármaco suspeito'],
          ],
          nota: 'Febre nas primeiras 24 a 48 horas, sem outro foco, costuma ser inflamatória ou atelectasia.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Jejum (ASA):** líquidos claros até 2 horas antes; leite materno até 4 horas; leite não humano e refeição leve até 6 horas; refeição gordurosa até 8 horas. Jejum prolongado de água não é indicado.',
          '**Profilaxia antimicrobiana:** indicada conforme o tipo de cirurgia. A **cefazolina** é a primeira escolha na maioria das cirurgias limpas e limpas-contaminadas. A dose é dada até 60 minutos antes da incisão, com reaplicação em cirurgias longas. A profilaxia não deve durar mais de 24 horas.',
          '**Classificação de contaminação (Altemeier):** limpa (classe I), limpa-contaminada (II), contaminada (III) e suja ou infectada (IV). A infecção de sítio cirúrgico é classificada em incisional superficial, incisional profunda e de órgão ou espaço.',
          '**Tromboprofilaxia:** baseada no risco trombótico, com escore como o de Caprini, e com heparina de baixo peso molecular ou não fracionada, além de meias de compressão quando indicadas.',
          '**Controle glicêmico:** a meta usual no perioperatório é glicemia abaixo de 180 mg/dL. A hiperglicemia aumenta a infecção de sítio cirúrgico.',
          '**Anestesia local:** lidocaína a 1% ou 2%. A dose máxima é de cerca de 4,5 mg/kg sem vasoconstritor e de 7 mg/kg com epinefrina.',
          '**Suturas:** fios absorvíveis para tecidos profundos e mucosa; fios não absorvíveis, como o nylon, na pele. A retirada varia com a região: na face, em torno de 3 a 5 dias; no tronco e nos membros, em torno de 10 a 14 dias.',
          '**Abscesso:** a conduta é a incisão e drenagem. O antibiótico é reservado a celulite extensa, sinais sistêmicos ou imunossupressão.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Cálculo do RCRI',
        enunciado:
          'Paciente de 68 anos, com diabetes em uso de insulina e insuficiência cardíaca compensada, será submetido à colecistectomia videolaparoscópica. Qual o RCRI?',
        resolucao:
          'Cirurgia intraperitoneal, ainda que laparoscópica (1) + diabetes em uso de insulina (1) + insuficiência cardíaca (1) = **3 pontos**. Risco cardíaco elevado. A avaliação complementar e a conduta com as medicações seguem a diretriz vigente.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Infecção de sítio cirúrgico após hernioplastia',
        enunciado:
          'Hernioplastia inguinal com tela, sem abertura de víscera oca. No 10º dia, há secreção purulenta pela incisão, sem comprometimento da tela. Qual a classificação da cirurgia e da infecção?',
        resolucao:
          'A cirurgia é **classe I (limpa)**. A infecção é **incisional superficial**, pelo acometimento apenas da pele e do subcutâneo. A conduta é abrir e drenar a ferida, com curativos e antibiótico apenas se houver celulite ou sinais sistêmicos.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) cirurgia laparoscópica também é intraperitoneal e conta no RCRI. (b) ASA descreve o estado físico, e não é índice de risco cirúrgico. (c) Jejum de líquidos claros é de 2 horas, e não de 8. (d) Cefazolina é dada até 60 minutos antes da incisão, e a profilaxia não passa de 24 horas. (e) Lidocaína tem dose máxima de 4,5 mg/kg sem vasoconstritor, e de 7 mg/kg com epinefrina. (f) Febre nas primeiras 24 a 48 horas costuma ser atelectasia ou reação inflamatória; use os 5 Ws para investigar.',
      },
    ],
    fontes: [FONTE_ASA, FONTE_RCRI, FONTE_PROFILAXIA, FONTE_ISC, FONTE_ANESTESIA_LOCAL],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cir-hernias-procto ---------- */
  {
    temaId: 'cir-hernias-procto',
    titulo: 'Hérnias, doenças orificiais e afecções cirúrgicas ambulatoriais',
    resumo:
      'A banca cobra a classificação das hérnias da parede abdominal (inguinal direta e indireta, femoral e umbilical), a hérnia encarcerada como urgência, os graus das hemorroidas, a fissura anal, a fístula perianal com a regra de Goodsall e a doença pilonidal.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **hérnia** é a protrusão de conteúdo abdominal através de um defeito da parede. Seus componentes são o **anel** (orifício), o **saco herniário** e o **conteúdo**. Quando o conteúdo volta para a cavidade sem esforço, a hérnia é **redutível**. Quando não volta, é **irredutível**. Se a irredutibilidade associa dor, sinais de obstrução ou isquemia, ela é **encarcerada** ou **estrangulada**, e a cirurgia é de urgência.\n\nO **tratamento eletivo** é o reparo com tela, por via aberta, como a hernioplastia de Lichtenstein, ou por via videolaparoscópica. A tela reduz a recorrência, e o tratamento das hérnias de adultos é indicado na maioria dos casos sintomáticos.\n\nA **relação com os vasos epigástricos inferiores** é o critério central para diferenciar a hérnia inguinal direta da indireta. A **hérnia inguinal indireta** passa pelo anel inguinal profundo, lateral aos vasos epigástricos, e percorre o canal inguinal. A **hérnia inguinal direta** surge no triângulo de Hesselbach, medial aos vasos, e em geral não percorre o canal.\n\nA **hérnia femoral** surge abaixo do ligamento inguinal, medial aos vasos femorais, na lacuna vascular. É mais comum em mulheres e tem o maior risco de encarceramento, por isso é indicada cirurgia mesmo sem sintomas.\n\nAs **doenças orificiais** (hemorroidas, fissura, fístula e abscesso perianal) são as afecções mais comuns da região anal, e a investigação do sangramento retal em adulto nunca se limita ao diagnóstico de hemorroida.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Hérnias da parede abdominal: localização e pegadinha',
          colunas: ['Hérnia', 'Localização', 'Pegadinha'],
          linhas: [
            ['Inguinal indireta', 'Anel profundo, lateral aos vasos epigástricos; percorre o canal inguinal', 'É a mais comum em homens jovens e pode descer ao escroto'],
            ['Inguinal direta', 'Triângulo de Hesselbach, medial aos vasos epigástricos', 'Ocorre em adultos e idosos e, em geral, não desce ao escroto'],
            ['Femoral', 'Abaixo do ligamento inguinal, medial aos vasos femorais', 'Mais comum em mulheres e com maior risco de encarceramento'],
            ['Umbilical', 'Anel umbilical', 'Comum em recém-nascidos, que costumam regredir; em adultos, em multíparas e obesos'],
            ['Incisional', 'Defeito em cicatriz de laparotomia', 'Associada a infecção de ferida e a obesidade'],
          ],
        },
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Doenças orificiais: quadro típico e conduta',
          colunas: ['Doença', 'Quadro típico', 'Tratamento (pegadinha)'],
          linhas: [
            ['Hemorroidas', 'Sangramento vermelho-vivo e prolapso, conforme o grau', 'Graus I e II: dieta, fibras e ligadura elástica; graus III e IV: hemorroidectomia. Sangramento sempre exige investigação'],
            ['Fissura anal', 'Dor intensa à evacuação, com sangramento pequeno e vermelho-vivo', 'Dieta, banhos de assento e tratamento tópico com nitroglicerina ou diltiazem; esfincterotomia nos casos refratários. Fissura lateral exige pensar em Crohn, HIV, tuberculose ou câncer'],
            ['Fístula perianal', 'Orifício externo com drenagem de secreção, recorrente após abscesso', 'Classificada por Parks; fistulotomia nas fístulas baixas e seton nas altas'],
            ['Abscesso perianal', 'Dor pulsátil, edema e flutuação na região anal', 'Incisão e drenagem; antibiótico não é rotina'],
            ['Doença pilonidal', 'Cisto ou abscesso na região sacrococcígea, com pelos encravados', 'Drenagem no abscesso agudo e excisão da lesão, com cicatrização aberta ou fechada'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Graus das hemorroidas (Goligher):** grau I, sangramento sem prolapso; grau II, prolapso que reduz espontaneamente; grau III, prolapso que exige redução manual; grau IV, prolapso irredutível.',
          '**Regra de Goodsall:** em uma fístula, o orifício externo anterior leva a um trajeto radial e direto ao canal anal. O orifício posterior segue um trajeto curvo até a linha média posterior.',
          '**Conduta na hérnia inguinal eletiva:** reparo com tela, aberto ou videolaparoscópico, em adultos sintomáticos. Em casos de indicação, também se opera a hérnia femoral assintomática.',
          '**Hérnia encarcerada:** massa irredutível e dolorosa, com náuseas, vômitos e possível parada de gases. É urgência cirúrgica, pelo risco de estrangulamento.',
          '**Fissura anal crônica:** pode apresentar papila sentinela e papila hipertrófica. A fissura posterior é a mais comum.',
          '**Afecções ambulatoriais:** lipoma e cisto sebáceo são tratados por excisão quando há incômodo ou inflamação. Abscesso é drenado.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Hérnia femoral encarcerada',
        enunciado:
          'Mulher de 60 anos com nódulo doloroso na região inguinal, abaixo e medial ao ligamento inguinal. O nódulo é irredutível, com náuseas e vômitos. Qual o diagnóstico e a conduta?',
        resolucao:
          'Diagnóstico de **hérnia femoral encarcerada**, pela localização abaixo e medial ao ligamento inguinal e pela irredutibilidade com dor. Conduta: **cirurgia de urgência**, pelo risco de estrangulamento e isquemia do conteúdo herniado.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Hemorroida grau II',
        enunciado:
          'Paciente com sangramento vermelho-vivo após evacuação e um prolapso que volta sozinho após a defecação. Qual o grau e a conduta inicial?',
        resolucao:
          'Hemorroida **grau II**, pelo prolapso que reduz espontaneamente. Conduta inicial: dieta rica em fibras, hidratação e flebotônicos. Se o quadro persistir, indica-se **ligadura elástica**. O sangramento também exige investigação do cólon, por colonoscopia, conforme a idade e o risco.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) inguinal indireta é **lateral** aos vasos epigástricos, e a direta é **medial**. (b) A hérnia femoral é a mais propensa ao encarceramento e, por isso, é operada mesmo sem sintomas. (c) Hemorroida grau II reduz sozinha; grau III exige redução manual; grau IV é irredutível. (d) Fissura lateral pede investigação de Crohn, HIV, tuberculose e câncer. (e) Sangramento retal em adulto não se explica apenas por hemorroida: investigue o cólon. (f) Em fístula com orifício externo anterior, o trajeto é direto.',
      },
    ],
    fontes: [FONTE_HERNIA, FONTE_GOLIGHER, FONTE_PARKS, FONTE_SBCP],
    atualizadoEm: ATUALIZADO,
  },
];
