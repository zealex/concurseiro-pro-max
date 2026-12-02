import type { ResumoTema } from '../../../types';

/** Resumos de Urgência e Emergência: PCR, sepse, SCA, AVC e anafilaxia; trauma e queimaduras; intoxicações; emergências clínicas. */
export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- cm-urgencia ---------- */
  {
    temaId: 'cm-urgencia',
    titulo: 'PCR, choque, sepse, SCA, AVC agudo e anafilaxia',
    resumo:
      'A banca cobra o algoritmo: compressões de qualidade e desfibrilação nos ritmos chocáveis, adrenalina sem atraso, o pacote de 1 hora da sepse, a janela de 4,5 horas da trombólise no AVC isquêmico e a adrenalina IM como primeira droga na anafilaxia.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **parada cardiorrespiratória (PCR)** é a ausência de pulso e de respiração efetiva. Os ritmos se dividem em **chocáveis** (fibrilação ventricular e taquicardia ventricular sem pulso) e **não chocáveis** (atividade elétrica sem pulso e assistolia). A base do atendimento são as **compressões torácicas de alta qualidade**, com frequência de 100 a 120 por minuto, profundidade de 5 a 6 cm e recuo completo do tórax, e a **desfibrilação imediata** nos ritmos chocáveis. A adrenalina é dada o mais cedo possível, no tempo indicado pelo algoritmo.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'PCR: ritmo × conduta × pegadinha (AHA 2025)',
          colunas: ['Ritmo', 'Conduta', 'Pegadinha'],
          linhas: [
            ['Fibrilação ventricular ou taquicardia ventricular sem pulso', 'Desfibrilação imediata e retomada das compressões logo após o choque; amiodarona em bolus (300 mg, depois 150 mg)', 'A droga nunca substitui o choque, e a amiodarona não reverte a parada sozinha'],
            ['Atividade elétrica sem pulso ou assistolia', 'Sem choque; compressões e adrenalina 1 mg IV a cada 3 a 5 minutos', 'Desfibrilar assistolia é erro'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'Causas reversíveis, os **5 H**: hipóxia, hipovolemia, acidose (íon H+), hipo ou hipercalemia e outros distúrbios metabólicos, hipotermia.',
          'Causas reversíveis, os **5 T**: tamponamento cardíaco, tensão (pneumotórax hipertensivo), tóxicos, trombose coronária e trombose pulmonar.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          '**Sepse** é disfunção orgânica causada por resposta desregulada à infecção, com aumento de dois ou mais pontos no SOFA (Sepsis-3). **Choque séptico** é a sepse que exige vasopressor para manter pressão arterial média de 65 mmHg ou mais e tem lactato acima de 2 mmol/L mesmo após reposição volêmica adequada. Na Surviving Sepsis Campaign 2021, o **pacote de 1 hora** reúne as medidas que a banca cobra.',
      },
      {
        tipo: 'lista',
        ordenada: true,
        itens: [
          'Medir o lactato; se o valor inicial estiver acima de 2 mmol/L, repetir a medida.',
          'Coletar hemoculturas antes do antibiótico.',
          'Iniciar antibiótico de amplo espectro, sem atrasar por exames.',
          'Se houver hipotensão ou lactato de 4 mmol/L ou mais, iniciar reposição com 30 mL/kg de cristaloide.',
          'Se a pressão média permanecer abaixo de 65 mmHg após a reposição, iniciar vasopressor. A noradrenalina é a primeira escolha.',
        ],
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Choque: tipo × exemplo × pegadinha',
          colunas: ['Tipo', 'Exemplo', 'Pegadinha'],
          linhas: [
            ['Hipovolêmico', 'Hemorragia, desidratação, queimadura extensa', 'Reposição volêmica e transfusão são o tratamento'],
            ['Cardiogênico', 'Infarto extenso, insuficiência cardíaca descompensada', 'Volume pode piorar o edema pulmonar; usar vasopressor ou inotrópico'],
            ['Distributivo', 'Sepse, anafilaxia, choque neurogênico', 'Vasodilatação; a noradrenalina é o vasopressor de escolha'],
            ['Obstrutivo', 'Tamponamento cardíaco, embolia pulmonar, pneumotórax hipertensivo', 'Não responde a volume; é preciso tratar a causa'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **síndrome coronariana aguda (SCA)** engloba a angina instável, o infarto sem supra de ST e o infarto com **supra de ST**. O supra persistente de ST em derivações contíguas define o infarto com supra e exige **reperfusão urgente**: intervenção coronariana percutânea quando disponível em tempo hábil, ou trombólise quando não for possível. A troponina confirma a lesão miocárdica. O atendimento inicial inclui **AAS mastigável** em dose de ataque, anticoagulação e antiagregante, conforme a diretriz vigente.\n\nNo **AVC isquêmico**, a trombólise com **alteplase** é feita na dose de 0,9 mg/kg, com teto de 90 mg: 10% em bolus e o restante em 60 minutos. A janela é de **4,5 horas** do início dos sintomas ou do último momento de normalidade. Antes da infusão, checa-se a **glicemia capilar** e mantém-se a pressão arterial abaixo de 185/110 mmHg. Oclusões de grandes vasos podem ser tratadas com trombectomia mecânica em janelas ampliadas. O AVC hemorrágico exige outro manejo, com controle pressórico e reversão de anticoagulante.',
      },
      {
        tipo: 'texto',
        texto:
          'A **anafilaxia** é reação alérgica sistêmica grave, com envolvimento de pele, vias aéreas, circulação e trato gastrointestinal. A **adrenalina IM** é a primeira droga: 0,3 a 0,5 mg em adultos, na face anterolateral da coxa, repetida a cada 5 a 15 minutos se a resposta for insuficiente. Anti-histamínico e corticoide são complementares e não substituem a adrenalina. A hipotensão exige reposição volêmica.',
      },
      {
        tipo: 'exemplo',
        titulo: 'PCR com fibrilação ventricular',
        enunciado:
          'Homem de 60 anos, em PCR presenciada, com fibrilação ventricular no monitor. Assinale a conduta mais adequada.',
        resolucao:
          'Ritmo chocável: desfibrilação imediata, com retomada das compressões logo após o choque e adrenalina conforme o algoritmo. Não se deve atrasar o choque para obter acesso venoso ou via aérea avançada.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Pacote de 1 hora na sepse',
        enunciado:
          'Paciente de 70 kg, com pneumonia, pressão arterial de 80 por 50 mmHg e lactato de 4,2 mmol/L. Assinale a conduta que compõe o pacote de 1 hora.',
        resolucao:
          'Coletar hemoculturas, iniciar antibiótico de amplo espectro sem atraso e repor 30 mL/kg de cristaloide, cerca de 2,1 L. Se a pressão média permanecer abaixo de 65 mmHg, iniciar noradrenalina.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Anafilaxia**: a adrenalina é a primeira droga, e anti-histamínico ou corticoide não a substituem. **AVC**: trombólise fora da janela de 4,5 horas não é indicada pelo protocolo padrão, e a glicemia precisa ser checada antes. **PCR**: a desfibrilação não pode esperar acesso venoso ou via aérea avançada.',
      },
    ],
    fontes: [
      'AMERICAN HEART ASSOCIATION. Guidelines for CPR and ECC 2025: Part 9, Adult Advanced Life Support. https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support',
      'EVANS, L. et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Critical Care Medicine, 2021.',
      'POWERS, W. J. et al. Guidelines for the early management of patients with acute ischemic stroke: 2019 update to the 2018 guidelines. Stroke, 2019;50(12).',
      'WORLD ALLERGY ORGANIZATION. Anaphylaxis Guidance 2020. World Allergy Organization Journal, 2020;13(10):100472.',
      'SOCIEDADE BRASILEIRA DE CARDIOLOGIA. Diretriz brasileira de síndromes coronarianas agudas, versão vigente.',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- cm-trauma ---------- */
  {
    temaId: 'cm-trauma',
    titulo: 'Trauma no pronto atendimento (ATLS) e queimaduras',
    resumo:
      'A banca cobra a sequência ABCDE do ATLS, as lesões que matam em minutos e a estimativa de extensão e reposição das queimaduras pela regra dos nove e pela fórmula de Parkland.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O atendimento ao politraumatizado segue o **ATLS** (Advanced Trauma Life Support), com **avaliação primária** em sequência **ABCDE**, antes da avaliação secundária, que é o exame da cabeça aos pés. Cada etapa tem prioridade sobre a seguinte. Se um problema letal aparece, a intervenção é imediata, sem esperar o exame completo.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Avaliação primária (ABCDE)',
          colunas: ['Letra', 'Avaliação', 'Intervenção-chave'],
          linhas: [
            ['A (via aérea)', 'Via aérea pérvia, com proteção da coluna cervical', 'Desobstrução e intubação quando a via aérea não se mantém'],
            ['B (respiração)', 'Ventilação, frequência e expansão torácica', 'Oxigênio e descompressão do pneumotórax hipertensivo, com agulha ou dreno'],
            ['C (circulação)', 'Pulsos, pele, enchimento capilar e sinais de hemorragia', 'Compressão direta, acesso venoso calibroso e transfusão precoce; em tamponamento, descompressão pericárdica'],
            ['D (disfunção neurológica)', 'Escala de Glasgow e reatividade das pupilas', 'Evitar hipóxia e hipotensão, que agravam o trauma craniano'],
            ['E (exposição)', 'Despir o paciente para o exame completo', 'Evitar hipotermia, com aquecimento e fluidos aquecidos'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          'Obstrução de via aérea.',
          'Pneumotórax hipertensivo.',
          'Tamponamento cardíaco.',
          'Hemotórax maciço.',
          'Lesão de grandes vasos, como a aorta torácica.',
        ],
      },
      {
        tipo: 'texto',
        texto:
          'No trauma, o **choque é hemorrágico até prova em contrário**. A taquicardia e a hipotensão são sinais tardios, porque o organismo mantém a pressão até perder grande volume. A reposição precoce com **sangue e hemoderivados** é prioritária, e o cristaloide aquecido deve ser usado em volume limitado. A hipotermia piora a coagulação e a acidose, por isso o aquecimento faz parte do tratamento.',
      },
      {
        tipo: 'texto',
        texto:
          'A **queimadura** é lesão de pele e tecidos moles causada por calor, produtos químicos, eletricidade ou radiação. A extensão é estimada pela **regra dos nove** em adultos: cabeça 9%, cada membro superior 9%, cada membro inferior 18%, tronco anterior 18%, tronco posterior 18% e períneo 1%. Em crianças, a cabeça tem proporção maior, e o cálculo usa a tabela de **Lund-Browder**.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Queimaduras: profundidade × aspecto × exemplo',
          colunas: ['Profundidade', 'Aspecto', 'Exemplo'],
          linhas: [
            ['Primeiro grau (epidérmica)', 'Eritema e dor, sem bolhas', 'Queimadura solar'],
            ['Segundo grau superficial', 'Bolhas, dor intensa, base rósea e úmida', 'Escaldadura'],
            ['Segundo grau profundo', 'Base pálida ou mosqueada, com menos dor e cicatrização lenta', 'Chama ou líquido quente por tempo prolongado'],
            ['Terceiro grau', 'Pele branca, carbonizada ou seca, indolor pela destruição das terminações nervosas', 'Fogo direto e eletricidade'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'A **fórmula de Parkland** calcula a reposição das primeiras 24 horas: **4 mL × peso (kg) × percentual de superfície corporal queimada**, com Ringer lactato. Metade do volume é dada nas primeiras 8 horas, contadas a partir do **momento da queimadura**, e o restante nas 16 horas seguintes. A diurese horária serve de parâmetro para ajustar a reposição.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Queimadura de 30% em adulto de 70 kg',
        enunciado:
          'Adulto de 70 kg, com queimadura de segundo grau em 30% da superfície corporal, que ocorreu às 10 horas. Assinale o volume de Ringer lactato nas primeiras 24 horas e como ele se distribui.',
        resolucao:
          '4 × 70 × 30 = 8.400 mL em 24 horas. A metade, 4.200 mL, é dada nas primeiras 8 horas, contadas a partir das 10 horas. Os 4.200 mL restantes são dados nas 16 horas seguintes.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Pneumotórax hipertensivo no trauma',
        enunciado:
          'Vítima de acidente de moto, hipotensa, com murmúrio vesicular ausente à direita e desvio de traqueia. Assinale a primeira intervenção.',
        resolucao:
          'Pneumotórax hipertensivo. A descompressão é imediata, com agulha ou dreno torácico, sem esperar a radiografia.',
      },
      {
        tipo: 'atencao',
        texto:
          '**A regra dos nove não se aplica a crianças**: use Lund-Browder. Queimadura de face, com fuligem ou rouquidão, indica **intubação precoce**, porque o edema das vias aéreas se instala rápido. A reposição de Parkland conta a partir da hora da queimadura, e não da chegada ao hospital.',
      },
    ],
    fontes: [
      'AMERICAN COLLEGE OF SURGEONS. Advanced Trauma Life Support (ATLS): Student Course Manual. 10. ed. Chicago, 2018.',
      'BAXTER, C. R.; SHIRES, T. Physiological response to crystalloid resuscitation of severe burns (fórmula de Parkland). Annals of the New York Academy of Sciences, 1968.',
      'LUND, C. C.; BROWDER, N. C. The estimation of areas of burns. Surgery, Gynecology and Obstetrics, 1944.',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- cm-intoxicacoes ---------- */
  {
    temaId: 'cm-intoxicacoes',
    titulo: 'Intoxicações exógenas, abstinência e acidentes',
    resumo:
      'A banca cobra o antídoto de cada intoxicação (N-acetilcisteína no paracetamol, naloxona nos opioides, atropina e pralidoxima nos organofosforados), os cuidados com o monóxido de carbono e a conduta na abstinência alcoólica, com tiamina antes da glicose.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A conduta na **intoxicação exógena** começa pelo **ABC** e pelo suporte. Depois vêm a **descontaminação**, quando indicada, e o **antídoto específico**, quando existe. O **Centro de Informação Toxicológica** orienta a conduta. O **carvão ativado** é o principal agente de descontaminação, indicado em ingestão recente de substâncias que ele adsorve. Não se provoca vômito, e a lavagem gástrica é exceção. O carvão não adsorve álcoois, ferro e lítio.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Antídotos: agente × antídoto × pegadinha',
          colunas: ['Agente', 'Antídoto', 'Pegadinha'],
          linhas: [
            ['Paracetamol', 'N-acetilcisteína (NAC), o mais precoce possível', 'Dose tardia reduz a eficácia; a hepatotoxicidade pode ser silenciosa nas primeiras 24 horas'],
            ['Opioides (morfina, heroína, fentanil)', 'Naloxona, em doses repetidas', 'A naloxona dura menos que muitos opioides: observar e repetir'],
            ['Benzodiazepínicos', 'Flumazenil', 'Pode provocar convulsão em dependente crônico e em intoxicação mista com antidepressivo tricíclico'],
            ['Organofosforados', 'Atropina e pralidoxima', 'A pralidoxima não é usada em carbamatos; a atropina é dada até secar as secreções'],
            ['Monóxido de carbono', 'Oxigênio a 100%; câmara hiperbárica em casos graves', 'O oxímetro de pulso não é confiável e pode mostrar saturação normal'],
            ['Metanol e etilenoglicol', 'Fomepizol ou etanol; hemodiálise em casos graves', 'Acidose metabólica com gap aniônico e osmolar elevados'],
            ['Metemoglobinemia (nitratos, dapsona)', 'Azul de metileno', 'Cianose que não melhora com oxigênio'],
            ['Antidepressivos tricíclicos (amitriptilina)', 'Bicarbonato de sódio', 'Alargamento do QRS e arritmias; a alcalinização protege o miocárdio'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          '**Paracetamol** merece atenção especial. A dose tóxica em ingestão única começa acima de 150 mg/kg, e o risco de hepatotoxicidade é avaliado pelo **nomograma de Rumack-Matthew**, com a concentração sérica coletada 4 horas após a ingestão. Quando o horário da ingestão é desconhecido ou o nível não pode ser obtido a tempo, inicia-se a NAC de forma empírica. Quanto mais cedo a NAC é dada, melhor; após 8 horas a eficácia cai, mas o tratamento ainda pode ser indicado.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Toxíndromes: quadro × sinais × exemplo',
          colunas: ['Toxíndrome', 'Sinais', 'Exemplo'],
          linhas: [
            ['Anticolinérgica', 'Pele seca e quente, midríase, taquicardia, retenção urinária e delirium', 'Antialérgicos, antidepressivos tricíclicos e atropina'],
            ['Colinérgica', 'Miose, bradicardia, broncorreia, sudorese, diarreia e fasciculações', 'Organofosforados e carbamatos'],
            ['Opioide', 'Miose, depressão respiratória e coma', 'Morfina, heroína e fentanil'],
            ['Simpaticomimética', 'Midríase, taquicardia, hipertensão, hipertermia e agitação', 'Cocaína, anfetaminas e efedrina'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Álcool**: tremores, sudorese, taquicardia e alucinações na abstinência. O **delirium tremens** (confusão, agitação e hipertermia) é emergência, tratada com benzodiazepínico. Antes de glicose, dar **tiamina**, para prevenir a encefalopatia de Wernicke.',
          '**Opioides**: lacrimejamento, rinorreia, midríase, cólicas e diarreia. Raramente são fatais, mas causam sofrimento e recaída. O tratamento usa agonistas, como metadona ou buprenorfina, sob orientação especializada.',
          '**Benzodiazepínicos**: ansiedade, insônia e convulsão na retirada abrupta.',
          '**Cocaína e crack**: agitação, hipertensão e taquicardia. O benzodiazepínico é a primeira escolha. Evitar betabloqueador, que pode agravar o vasospasmo.',
          '**Acidentes ambientais**: hipotermia (temperatura central abaixo de 35 °C), insolação com alteração neurológica e afogamento, com oxigenação precoce.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Sonolência com miose puntiforme',
        enunciado:
          'Homem de 30 anos é encontrado sonolento, com frequência respiratória de 6 irpm e miose puntiforme. Assinale o antídoto e a precaução.',
        resolucao:
          'Intoxicação por opioide. Naloxona IV em doses repetidas, com suporte ventilatório. A precaução é observar pelo tempo de ação do opioide, porque a naloxona dura menos e pode haver recidiva.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Aquecedor a gás em ambiente fechado',
        enunciado:
          'Família com cefaleia, náuseas e tontura após o uso de aquecedor a gás em ambiente fechado. O oxímetro de pulso marca saturação normal. Assinale a conduta.',
        resolucao:
          'Intoxicação por monóxido de carbono. O oxímetro não exclui o diagnóstico, porque lê a carboxi-hemoglobina como oxi-hemoglobina. Conduta: retirar da fonte, oxigênio a 100%, dosagem de carboxi-hemoglobina e avaliação para câmara hiperbárica em casos graves.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Naloxona** dura menos que muitos opioides, por isso observe e repita a dose. **Flumazenil** pode provocar convulsão em quem usa benzodiazepínico cronicamente. **Oxímetro normal não exclui intoxicação por CO**, e o carvão ativado não é eficaz contra álcoois, ferro e lítio.',
      },
    ],
    fontes: [
      'RUMACK, B. H.; MATTHEW, H. Acetaminophen poisoning and toxicity. Pediatrics, 1975.',
      'BRASIL. Ministério da Saúde. Guia de vigilância e manejo de intoxicações, versão vigente.',
      'SOCIEDADE BRASILEIRA DE TOXICOLOGIA. Diretrizes de atendimento em intoxicações exógenas, versão vigente.',
    ],
    atualizadoEm: '2026-12-02',
  },

  /* ---------- cm-emergencias-clinicas ---------- */
  {
    temaId: 'cm-emergencias-clinicas',
    titulo: 'Cetoacidose, crise hipertensiva, exacerbações e distúrbios agudos',
    resumo:
      'A banca cobra os critérios da cetoacidose diabética e a ordem da reposição (potássio antes da insulina), a distinção entre urgência e emergência hipertensiva e a primeira linha das exacerbações de asma e DPOC e da hipercalemia.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **cetoacidose diabética (CAD)** tem três critérios: **hiperglicemia** (em geral acima de 250 mg/dL), **acidose metabólica** (pH abaixo de 7,3 e/ou bicarbonato abaixo de 18 mEq/L) e **cetonemia ou cetonúria**. Ocorre sobretudo no diabetes tipo 1 ou na deficiência absoluta de insulina, e é precipitada por infecção, omissão de insulina e infarto. A respiração de **Kussmaul** (rápida e profunda) é a compensação respiratória da acidose.\n\nA conduta começa com **hidratação com solução salina isotônica**. Antes da **insulina regular venosa contínua** (0,1 U/kg/h), dosa-se o **potássio**: se estiver abaixo de 3,3 mEq/L, repõe-se o potássio primeiro, porque a insulina leva o potássio para dentro da célula e pode provocar arritmia fatal. Quando a glicemia cai abaixo de 250 mg/dL, adiciona-se glicose à hidratação, para evitar hipoglicemia enquanto a cetose resolve.',
      },
      {
        tipo: 'texto',
        texto:
          'A **crise hipertensiva** é a PA acima de 180/120 mmHg. A diferença entre as formas está na **lesão aguda de órgão-alvo**. Na **urgência hipertensiva**, não há lesão aguda: a redução é gradual, em horas, com anti-hipertensivo oral. Na **emergência hipertensiva**, há lesão aguda, como encefalopatia, infarto agudo do miocárdio, edema agudo de pulmão, dissecção de aorta ou eclâmpsia. A redução é controlada, com anti-hipertensivo intravenoso, em geral em unidade de terapia intensiva.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Emergências clínicas: quadro × critério × primeira linha',
          colunas: ['Emergência', 'Critério', 'Primeira linha'],
          linhas: [
            ['Cetoacidose diabética', 'Glicemia acima de 250 mg/dL, pH abaixo de 7,3 e cetose', 'Hidratação, potássio antes da insulina e insulina regular venosa contínua'],
            ['Crise hipertensiva (emergência)', 'PA acima de 180/120 mmHg com lesão aguda de órgão-alvo', 'Anti-hipertensivo intravenoso, em UTI, com redução controlada'],
            ['Exacerbação de asma grave', 'Hipoxemia, fadiga e silêncio torácico', 'Broncodilatador inalatório de repetição, corticoide sistêmico e oxigênio'],
            ['Exacerbação de DPOC', 'Piora da dispneia e da tosse, com aumento do escarro', 'Corticoide sistêmico por 5 dias; antibiótico se o escarro for purulento'],
            ['Hipercalemia', 'Potássio acima de 6 mEq/L ou alterações no ECG', 'Gluconato de cálcio para estabilizar a membrana, seguido de insulina com glicose e salbutamol'],
          ],
        },
      },
      {
        tipo: 'texto',
        texto:
          'Na **asma**, o salbutamol inalatório é repetido, e o corticoide sistêmico é associado. O **sulfato de magnésio** intravenoso é reservado às formas refratárias. Na **DPOC**, o corticoide sistêmico por 5 dias reduz a recidiva, e o antibiótico entra quando o escarro é purulento. O oxigênio deve ser titulado com alvo de saturação de 88 a 92%, porque o excesso pode agravar a hipercapnia. Hipercapnia na gasometria indica ventilação não invasiva.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Cetoacidose com potássio de 3,0 mEq/L',
        enunciado:
          'Paciente de 20 anos com diabetes tipo 1, vômitos, respiração de Kussmaul, glicemia de 480 mg/dL, pH de 7,10, bicarbonato de 8 mEq/L e potássio de 3,0 mEq/L. Assinale a conduta antes de iniciar a insulina.',
        resolucao:
          'CAD grave. Como o potássio está abaixo de 3,3 mEq/L, repõe-se o potássio antes da insulina, junto com a hidratação com solução salina. Depois, inicia-se a insulina regular venosa contínua, na dose de 0,1 U/kg/h.',
      },
      {
        tipo: 'exemplo',
        titulo: 'PA de 230 por 130 mmHg com edema agudo de pulmão',
        enunciado:
          'Homem de 60 anos, com PA de 230 por 130 mmHg, dispneia e crepitações bilaterais na ausculta. Assinale a classificação e a conduta.',
        resolucao:
          'Emergência hipertensiva, por edema agudo de pulmão (lesão aguda de órgão-alvo). Conduta: anti-hipertensivo intravenoso em terapia intensiva, com redução controlada. Reduzir a pressão de forma abrupta aumenta o risco de isquemia cerebral.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Na CAD, não se inicia insulina com potássio abaixo de 3,3 mEq/L**. Bicarbonato é reservado à acidose muito grave, com pH abaixo de 6,9. Na crise hipertensiva, a queda abrupta da pressão pode causar isquemia cerebral, e a urgência hipertensiva não exige UTI.',
      },
    ],
    fontes: [
      'AMERICAN DIABETES ASSOCIATION. Standards of Care in Diabetes: hiperglicemia crítica e cetoacidose diabética, edição vigente.',
      'SOCIEDADE BRASILEIRA DE CARDIOLOGIA. VI Diretrizes Brasileiras de Hipertensão Arterial, 2020.',
      'GLOBAL INITIATIVE FOR CHRONIC OBSTRUCTIVE LUNG DISEASE (GOLD). Global Strategy for the Diagnosis, Management and Prevention of COPD, edição vigente.',
      'GLOBAL INITIATIVE FOR ASTHMA (GINA). Global Strategy for Asthma Management and Prevention, edição vigente.',
    ],
    atualizadoEm: '2026-12-02',
  },
];
