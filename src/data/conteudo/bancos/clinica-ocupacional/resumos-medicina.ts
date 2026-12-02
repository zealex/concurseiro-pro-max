import type { ResumoTema } from '../../../types';

const ATUALIZADO = '2026-12-02';

const FONTE_DECRETO =
  'Decreto 3.048/1999 (Regulamento da Previdência Social), Anexo II: Agentes patogênicos causadores de doenças profissionais ou do trabalho (planalto.gov.br/ccivil_03/decreto/D3048anexoii-iii-iv.htm)';
const FONTE_LDRT =
  'Lista de Doenças Relacionadas ao Trabalho (LDRT), Ministério da Saúde: Portaria de Consolidação GM/MS 5/2017, atualizada pelas Portarias GM/MS 2.309/2020 e 5.674/2024';
const FONTE_LEI8213 = 'Lei 8.213/1991 (Planalto, texto compilado), arts. 19 a 22, 86, 118 e 21-A';
const FONTE_NR7 = 'NR-7 (PCMSO), aprovada pela Portaria MTb 3.214/1978 e atualizações';
const FONTE_NR6 = 'NR-6 (Equipamento de Proteção Individual), Portaria MTb 3.214/1978 e atualizações';
const FONTE_NR15 = 'NR-15 (Atividades e operações insalubres), Anexo 1 (ruído) e Anexo 13-A (benzeno), Portaria MTb 3.214/1978 e atualizações';
const FONTE_NR17 = 'NR-17 (Ergonomia), Portaria MTb 3.214/1978 e atualizações';
const FONTE_NR1 = 'NR-1 (Disposições gerais e gerenciamento de riscos ocupacionais), texto vigente, com riscos psicossociais';
const FONTE_CID10 = 'CID-10 (OMS), capítulos J, H, M, L, C, F e Z';
const FONTE_CID11 = 'CID-11 (OMS), código QD85 (burnout, fenômeno ocupacional)';
const FONTE_IARC = 'IARC Monographs (OMS): classificação de carcinógenos em humanos';
const FONTE_AMIANTO = 'Lei 9.055/1995 (extração, industrialização e utilização do asbesto crisotila)';
const FONTE_CF = 'Constituição Federal de 1988, art. 5º, X, e art. 7º, XXVIII';

export const RESUMOS_MEDICINA: ResumoTema[] = [
  /* ---------- pneumoconioses ---------- */
  {
    temaId: 'pneumoconioses',
    titulo: 'Pneumoconioses: silicose, asbestose, PTC e silicotuberculose',
    resumo:
      'A banca cobra a distinção entre silicose, asbestose e PTC pelo agente e pelo padrão da lesão (nódulos, fibrose intersticial ou fibrose maciça), os CIDs do Anexo II do RPS, a silicotuberculose e a irreversibilidade da fibrose depois que a exposição cessa.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**Pneumoconioses** são doenças pulmonares causadas pelo acúmulo de **poeiras minerais inorgânicas** nos pulmões e pela reação do tecido a elas. Na maior parte dos casos a lesão é **fibrogênica**: a poeira provoca fibrose, e a fibrose é **irreversível**. A conduta é a mesma em todas: **retirar o trabalhador da exposição** (ou reduzi-la a níveis aceitáveis) e acompanhar a doença, porque ela tende a progredir mesmo depois que a exposição cessa.\n\nExistem também pneumoconioses **não fibrogênicas**, em que a poeira se deposita sem fibrose significativa (siderose pelo ferro, estanhose pelo estanho, baritose). Em prova, costumam aparecer como contraste: a alteração radiológica é mais discreta e a função pulmonar, em geral, menos comprometida.\n\nO diagnóstico combina **história ocupacional** (tipo, intensidade e tempo de exposição), **radiografia de tórax** lida pela classificação internacional da OIT, **tomografia de alta resolução** quando a radiografia não basta e **espirometria**. Pelo enquadramento legal, a doença é **profissional** quando decorre do trabalho típico da atividade e consta da relação do Anexo II do RPS (Lei 8.213/1991, art. 20, I), ou **do trabalho** quando decorre das condições especiais em que o trabalho é executado (art. 20, II). Como a sílica, o asbesto e o carvão têm CID próprio no anexo, a perícia costuma partir do agente para chegar ao código.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Pneumoconioses mais cobradas: agente, padrão e CID-10',
          colunas: ['Doença', 'Agente', 'Padrão característico', 'CID-10 (Anexo II do RPS)'],
          linhas: [
            [
              'Silicose',
              'Sílica livre cristalina (quartzo): jateamento de areia, mineração, cerâmica, fundição',
              'Nódulos silicóticos pequenos e arredondados, predomínio nos lobos superiores; linfonodos hilares calcificados em “casca de ovo”',
              'J62 (silicose: J62.8)',
            ],
            [
              'Asbestose',
              'Asbesto (amianto)',
              'Fibrose intersticial com predomínio nas bases pulmonares; placas pleurais calcificadas; corpos ferruginosos no escarro ou no tecido',
              'J61 na CID-10 padrão. O texto do anexo traz J60 na Lista A e J61 na Lista B: divergência a conferir',
            ],
            [
              'PTC (pneumoconiose do trabalhador do carvão)',
              'Carvão mineral, em geral com sílica associada',
              'Máculas (antracose) e, na forma grave, fibrose maciça progressiva nos lobos superiores',
              'J60',
            ],
            [
              'Silicotuberculose',
              'Sílica associada à infecção tuberculosa',
              'Silicose complicada pela TB; a radiografia pode mostrar massas confluentes e cavitação',
              'J65 (Lista B); J63.8 (Lista A)',
            ],
          ],
          nota: 'Em prova, a regra prática é agente → padrão → CID. A tuberculose é a complicação que a banca mais cobra na silicose.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Silicose:** nódulos silicóticos com centro hialino. A radiografia mostra opacidades pequenas e arredondadas nos lobos superiores. Linfonodos hilares calcificados em casca de ovo são achado típico.',
          '**Asbestose:** fibrose intersticial de bases. As placas pleurais são marcadores de exposição ao asbesto, em geral sem incapacidade por si mesmas.',
          '**PTC:** a forma grave é a fibrose maciça progressiva, que pode evoluir mesmo sem nova exposição. Quando o carvão vem associado à sílica, o quadro é mais grave.',
          '**Função pulmonar:** as fibroses costumam mostrar padrão restritivo na espirometria, com queda da capacidade vital e da capacidade pulmonar total.',
          '**Vigilância:** as doenças relacionadas ao trabalho entram na notificação compulsória ao SINAN e nos protocolos do Ministério da Saúde sobre silicose e pneumoconioses. Confirme a versão vigente antes de citá-los em prova.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Qual pneumoconiose?',
        enunciado:
          'Trabalhador de 52 anos, com 25 anos de jateamento de areia, tosse e dispneia aos esforços. Radiografia: pequenas opacidades nodulares difusas, com predomínio nos campos superiores e linfonodos hilares calcificados em casca de ovo. Qual o diagnóstico mais provável e o CID do anexo?',
        resolucao:
          'Silicose, pela exposição à **sílica livre cristalina** (jateamento de areia) e pelo padrão nodular de lobos superiores com calcificação linfonodal em casca de ovo. CID: **J62** (no anexo, J62.8). A conduta pericial inclui afastar a exposição e investigar **tuberculose**, porque a silicose aumenta muito o risco da doença.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a silicose é **irreversível** e pode progredir depois que a exposição cessa. (b) Asbestose tem predomínio nas **bases**; silicose, nos **lobos superiores**. (c) Placa pleural é marcador de exposição, não doença incapacitante por si. (d) Não confunda **J60** (carvão) com **J61** (asbesto): na CID-10 padrão, o asbesto é J61. (e) O texto do anexo traz códigos divergentes para asbestose e silicotuberculose entre a Lista A e a Lista B; a resposta deve seguir o texto literal da norma citada no enunciado. (f) Silicose e asbesto também aumentam o risco de câncer de pulmão, tema do capítulo de câncer ocupacional.',
      },
    ],
    fontes: [FONTE_DECRETO, FONTE_LDRT, FONTE_LEI8213, FONTE_CID10],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- pair ---------- */
  {
    temaId: 'pair',
    titulo: 'Perda auditiva induzida por ruído (PAIR) e audiometria ocupacional',
    resumo:
      'A banca cobra o quadro da PAIR (neurossensorial, em geral bilateral e simétrica, irreversível, com entalhe em 4 kHz), o limite de 85 dB(A) por 8 horas com taxa de troca de 5 dB da NR-15, a audiometria da NR-7, o CID H83.3 do Anexo II e a diferença para a presbiacusia.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **perda auditiva induzida por ruído (PAIR)** é uma lesão **neurossensorial**, da cóclea, causada pela exposição prolongada a ruído acima do limite de tolerância. O dano atinge sobretudo as **células ciliadas externas** do órgão de Corti. Por isso a perda é **irreversível**: afastar o trabalhador do ruído evita a progressão, mas não recupera o limiar. Ela é lenta e indolor, e o trabalhador costuma perceber a queda só quando já tem dificuldade para entender a fala em ambiente ruidoso.\n\nO limite do ruído contínuo está na **NR-15, Anexo 1**: **85 dB(A) por 8 horas**, com **taxa de troca de 5 dB**. Isso significa que, a cada 5 dB acima de 85, o tempo permitido cai pela metade. Outras normas técnicas usam taxa de 3 dB, e a diferença costuma cair em prova. O ruído de impacto tem regra própria no mesmo regulamento, e não se avalia pelo critério do ruído contínuo. O Anexo 1 está em processo de revisão, por isso o texto vigente deve ser conferido antes de citar qualquer número.\n\nO diagnóstico exige **audiometria tonal liminar** em cabine adequada, comparação com a **audiometria de referência** e exclusão de outras causas. A **NR-7** (PCMSO) torna a audiometria exame obrigatório para os expostos ao ruído, com periodicidade e critérios de alteração de limiar definidos no próprio programa. No Anexo II do RPS, a PAIR é **H83.3** (efeitos do ruído sobre o ouvido interno), com o ruído como agente (Quadro XXI).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'PAIR, presbiacusia e ototoxicidade química: o que diferencia',
          colunas: ['Característica', 'PAIR', 'Presbiacusia', 'Ototoxicidade química ou medicamentosa'],
          linhas: [
            [
              'Causa',
              'Ruído ocupacional acima do limite da NR-15',
              'Envelhecimento',
              'Solventes (tolueno, estireno), metais (chumbo, mercúrio), monóxido de carbono, alguns antibióticos como os aminoglicosídeos',
            ],
            [
              'Padrão audiométrico',
              'Entalhe em 4 kHz (podendo estar em 3 ou 6 kHz), com recuperação em 8 kHz',
              'Queda progressiva das altas frequências, sem entalhe',
              'Perda em altas frequências, que pode somar-se à perda pelo ruído',
            ],
            [
              'Simetria',
              'Em geral bilateral e simétrica',
              'Bilateral e simétrica',
              'Costuma ser bilateral, mas pode ser assimétrica',
            ],
            [
              'Conduta pericial',
              'Nexo com a exposição; a parcela da presbiacusia é descontada no cálculo',
              'Não é doença ocupacional; a correção pela idade é aplicada',
              'Investigar a exposição química e o histórico medicamentoso',
            ],
          ],
          nota: 'A correção pela idade segue a norma técnica ISO 1999, usada na prática pericial. Confirme a adoção no caso concreto.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Hierarquia de controle:** eliminar ou reduzir o ruído na fonte (enclausuramento, manutenção, troca de máquina) vem antes das medidas coletivas, e o protetor auricular, como EPI, é a última barreira. O EPI precisa ter Certificado de Aprovação (CA) válido (NR-6).',
          '**Audiometria:** de referência (basal) e de seguimento. Queda do limiar em relação à referência exige investigação e revisão da exposição. Os critérios de alteração estão no PCMSO (NR-7), que deve ser conferido na versão vigente.',
          '**Enquadramento:** a PAIR aparece na Lista A do Anexo II (agente ruído, CID H83.3), o que a aproxima de doença profissional com nexo presumido pelo agente, desde que a exposição esteja comprovada.',
          '**Comunicação:** a doença relacionada ao trabalho gera CAT (Lei 8.213/1991, art. 22). Notificação compulsória ao SINAN também é exigida, conforme a portaria vigente.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Entalhe em 4 kHz',
        enunciado:
          'Metalúrgico de 45 anos, com 18 anos perto de prensas com ruído estimado em 92 dB(A), 8 horas por dia, sem uso regular de protetor auricular. Audiometria: piora do limiar em 4 kHz em relação à referência admissional, com recuperação em 8 kHz e perda simétrica nas altas frequências. Sem tontura e sem zumbido persistente. Qual o diagnóstico mais provável e a primeira medida?',
        resolucao:
          'PAIR, pelo entalhe em 4 kHz com recuperação em 8 kHz, pela simetria e pela exposição acima de 85 dB(A) por 8 horas. A primeira medida é **eliminar ou reduzir a exposição na fonte** e adotar medidas coletivas. Fornecer protetor auricular não basta, porque ele vem por último na hierarquia. A perícia ainda deve afastar a **presbiacusia** pela idade e registrar a CAT.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) PAIR é **irreversível**; afastar o trabalhador evita a progressão, mas não recupera o limiar. (b) O entalhe em **4 kHz** é o padrão clássico; a presbiacusia não tem entalhe. (c) O limite da NR-15 é **85 dB(A) por 8 horas**, com taxa de troca de **5 dB**, e não 3 dB. (d) O protetor auricular é a **última** medida da hierarquia, não a primeira. (e) Ruído de impacto tem regra própria e não segue o critério do ruído contínuo. (f) Solventes, metais e alguns antibióticos são ototóxicos e podem somar-se ao ruído.',
      },
    ],
    fontes: [FONTE_NR15, FONTE_NR7, FONTE_NR6, FONTE_DECRETO, FONTE_LDRT, FONTE_LEI8213],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- ler-dort ---------- */
  {
    temaId: 'ler-dort',
    titulo: 'LER/DORT: conceito, diagnósticos mais cobrados e enquadramento',
    resumo:
      'A banca cobra a definição de LER/DORT como síndrome multifatorial sem exame confirmatório, os diagnósticos mais citados (tenossinovite de De Quervain, epicondilite, síndrome do túnel do carpo, síndrome do manguito rotador), os fatores de risco da NR-17 e o enquadramento previdenciário com NTEP, CAT e estabilidade.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          '**LER** (lesões por esforço repetitivo) e **DORT** (distúrbios osteomusculares relacionados ao trabalho) são termos usados no Brasil para um conjunto de quadros dolorosos de músculos, tendões, nervos e bolsas, associados a **movimentos repetitivos, posturas forçadas, força excessiva, vibração e pausas insuficientes**. DORT é o termo mais amplo e o adotado pelas normas. Não há exame que confirme a doença sozinho: o diagnóstico é **clínico-ocupacional**, feito com história detalhada das atividades, exame físico e exclusão de outras causas.\n\nA doença é **multifatorial**. Entram fatores individuais, biomecânicos e organizacionais, como ritmo imposto, metas de produtividade e pressão por tempo. Por isso, a prova cobra a análise do posto de trabalho, e não apenas o diagnóstico. Os quadros mais cobrados são as **tendinites e tenossinovites** (inclusive a **tenossinovite estiloide radial, de De Quervain**), as **epicondilites** lateral e medial, a **síndrome do túnel do carpo** (neuropatia do nervo mediano), a **síndrome do manguito rotador** e as **bursites**.\n\nNo Anexo II do RPS, o quadro osteomuscular aparece com códigos do capítulo M (M65, M70 a M79) e, nos nervos dos membros superiores, com G56 (Lista B, Grupo VI). Os fatores de risco são codificados como posturas forçadas e gestos repetitivos (Z57.8) e ritmo penoso (Z56.3). A perícia do INSS avalia o nexo caso a caso. Com nexo reconhecido, a empresa deve emitir a CAT (Lei 8.213/1991, art. 22), e o trabalhador tem estabilidade de 12 meses após a cessação do auxílio-doença acidentário (art. 118).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Quadros mais cobrados, código e fator de risco típico',
          colunas: ['Quadro', 'CID-10', 'Atividade típica', 'Ponto de atenção'],
          linhas: [
            [
              'Tenossinovite estiloide radial (De Quervain)',
              'M65.4',
              'Digitação, costura, uso repetitivo do polegar',
              'Dor no lado radial do punho, que piora com o movimento do polegar contra resistência',
            ],
            [
              'Epicondilite lateral e medial',
              'M77.1 (lateral); M77.0 (medial)',
              'Digitação, lavagem, movimentos repetidos de punho e antebraço',
              'A lateral é a mais comum; a medial está associada a flexão repetida',
            ],
            [
              'Síndrome do túnel do carpo',
              'G56.0',
              'Digitação, cortes, movimentos repetitivos de punho, vibração',
              'Neuropatia compressiva: confirmar com eletroneuromiografia quando houver dúvida',
            ],
            [
              'Síndrome do manguito rotador',
              'M75',
              'Trabalho com os braços acima da altura dos ombros, elevação repetida',
              'Tendinopatia por esforço, não lesão traumática',
            ],
            [
              'Bursite',
              'M70',
              'Apoio prolongado de cotovelo ou joelho',
              'Pode ter causa infecciosa ou traumática; excluir essas hipóteses',
            ],
          ],
          nota: 'Os códigos vêm do Anexo II (Lista B) e da CID-10. Confira no texto da norma citada na questão.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Fatores de risco citados nas normas:** repetitividade, força, posturas forçadas, vibração, pressão mecânica sobre estruturas, pausas insuficientes e ritmo imposto.',
          '**NR-17 (Ergonomia):** exige a análise ergonômica do trabalho (AET), que considera a organização do trabalho e as condições do posto. O Anexo II da NR-17 trata do teleatendimento e prevê pausas durante a jornada de digitação.',
          '**Diagnóstico:** clínico-ocupacional, com testes específicos para cada estrutura. Exames de imagem (ultrassom, ressonância) ajudam, e a eletroneuromiografia é indicada quando há suspeita de compressão nervosa. Nenhum exame é padrão-ouro isolado.',
          '**Previdência:** o NTEP (Lei 8.213/1991, art. 21-A) presume o nexo quando há associação estatística entre o CNAE da empresa e o CID. Quando o nexo é reconhecido, o benefício é auxílio-doença acidentário e, após alta com sequela, auxílio-acidente (art. 86).',
          '**Prevenção:** a medida mais eficaz é eliminar o gesto repetitivo e a postura forçada pela mudança do posto e da organização. Pausas e EPI vêm depois.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Dor no punho de digitadora',
        enunciado:
          'Digitadora de 38 anos, com 9 anos em teleatendimento, dor e formigamento no polegar, com despertar noturno. Teste de Phalen positivo e sinal de Tinel positivo no punho. Qual o diagnóstico mais provável, o CID no anexo e o próximo passo para confirmar?',
        resolucao:
          '**Síndrome do túnel do carpo**, neuropatia compressiva do nervo mediano, com provável componente ocupacional pelos gestos repetitivos de punho. CID **G56.0**. A perícia deve analisar tempo, ritmo, pausas e postura, excluir outras causas (diabetes, hipotireoidismo, gravidez) e confirmar com **eletroneuromiografia** quando houver dúvida. Não se trata de tenossinovite de De Quervain, cuja dor fica no lado radial do punho e piora com o polegar contra resistência.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) LER/DORT é **diagnóstico clínico-ocupacional**; nenhum exame sozinho o confirma. (b) De Quervain (**M65.4**) é tenossinovite; túnel do carpo (**G56.0**) é neuropatia compressiva. Não os troque. (c) A NR-17 cobra análise ergonômica e pausas, mas o nexo previdenciário é matéria da perícia do INSS (NTEP, art. 21-A). (d) Com nexo reconhecido, o trabalhador tem **estabilidade de 12 meses** após o auxílio-doença acidentário (art. 118). (e) Z57.8 e Z56.3 são códigos de fator de risco, complementares ao diagnóstico, e não substituem a doença.',
      },
    ],
    fontes: [FONTE_DECRETO, FONTE_LDRT, FONTE_NR17, FONTE_LEI8213, FONTE_CID10],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- dermatoses ---------- */
  {
    temaId: 'dermatoses',
    titulo: 'Dermatoses ocupacionais: dermatite de contato irritante e alérgica',
    resumo:
      'A banca cobra a diferença entre dermatite de contato irritante e alérgica (tipo de reação, latência e teste de contato), os principais agentes (cromo, cimento, látex, epóxi, hidrocarbonetos clorados), os CIDs L23 e L24 e o agente que afeta a pele no Anexo II.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'As **dermatoses ocupacionais** são doenças da pele causadas ou agravadas pelo trabalho. A mais frequente é a **dermatite de contato**, uma inflamação da pele provocada por um agente que entra em contato com ela. Ela se divide em **irritante**, a mais comum, que age diretamente sobre a pele, sem sensibilização prévia, e depende da dose e do tempo de exposição, e **alérgica**, que é uma resposta imunológica do **tipo IV**, retardada, e exige sensibilização prévia e exposição repetida.\n\nO quadro clínico é parecido nas duas formas (eritema, prurido, vesículas, ressecamento, fissuras), mas o padrão de distribuição, o tempo até o aparecimento e a melhora após o afastamento ajudam a diferenciar. Na irritante, a lesão aparece na área de maior contato, em horas ou dias, e melhora com o afastamento. Na alérgica, a lesão pode se espalhar e costuma aparecer após dias de exposição. O diagnóstico é confirmado pelo **teste de contato** (patch test), feito por especialista com leitura tardia, e um resultado positivo indica **sensibilização** ao alérgeno. Para evitar a recidiva, o trabalhador deve evitar o alérgeno, o que repercute na conduta trabalhista.\n\nNo Anexo II do RPS, as dermatoses são tratadas pelos **agentes que afetam a pele** (Quadro XXVII da tabela de agentes) e pelos códigos **L23** (dermatite alérgica de contato) e **L24** (dermatite de contato por irritantes), que aparecem na Lista A e na Lista B. O código L25 (dermatite não especificada) não consta no texto consultado do anexo.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Principais agentes de dermatose ocupacional',
          colunas: ['Agente', 'Tipo de dermatite', 'Atividade típica', 'Ponto de prova'],
          linhas: [
            [
              'Cromo hexavalente (cromatos)',
              'Alérgica, e também irritante',
              'Cromagem, curtume, cimento, pinturas',
              'Alergênio clássico; o cimento contém cromatos solúveis',
            ],
            [
              'Cimento',
              'Irritante e alérgica',
              'Construção civil, pedreiras, argamassa',
              'Combina irritação pela alcalinidade e alergia ao cromo',
            ],
            [
              'Látex (borracha natural)',
              'Urticária de contato tipo I (IgE) e alérgica',
              'Luvas, profissionais de saúde',
              'A urticária por proteína do látex é imediata, tipo I, diferente da reação tardia tipo IV',
            ],
            [
              'Epóxi e resinas',
              'Alérgica',
              'Pintura, colagem, náutica',
              'Reação tardia tipo IV; a sensibilização tende a ser duradoura',
            ],
            [
              'Solventes, óleos minerais e detergentes',
              'Irritante',
              'Metalurgia, limpeza, oficinas',
              'Irritação cumulativa, relacionada à dose; é a dermatite irritante mais comum',
            ],
            [
              'Hidrocarbonetos clorados (dioxinas, PCB)',
              'Cloracne (acneiforme)',
              'Indústria química, incineração',
              'Cloracne é marcador de exposição, não dermatite de contato',
            ],
            [
              'Radiação ultravioleta',
              'Fotodermatoses e câncer de pele',
              'Trabalho ao ar livre, soldagem',
              'Pode levar a carcinoma espinocelular (tema de câncer)',
            ],
          ],
          nota: 'Os agentes acima são os de maior cobrança. A lista completa está nos quadros do Anexo II.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Prevenção:** a hierarquia começa por eliminar ou substituir o agente (trocar um solvente por outro menos agressivo, por exemplo). Depois vêm as medidas coletivas, como sistema fechado e ventilação. Por último, o EPI, com luva adequada e CA válido.',
          '**Luvas:** a luva de látex pode induzir sensibilização. Para o trabalhador alérgico ao látex, a luva de nitrila é a alternativa, conforme o agente exposto (NR-6).',
          '**Teste de contato:** deve ser feito por especialista, fora da crise aguda e após suspender tratamentos que interferem no resultado. Positivo sem exposição atual não prova o nexo, porque a sensibilização pode vir de outra fonte.',
          '**Enquadramento:** L23 e L24 estão no Anexo II. A dermatose com agente da Lista A tem nexo presumido pelo agente; na Lista B, a relação com a atividade é verificada.',
          '**Vigilância:** dermatoses ocupacionais estão na lista de doenças relacionadas ao trabalho de notificação compulsória ao SINAN, conforme a portaria vigente.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Mãos do pedreiro',
        enunciado:
          'Pedreiro de 41 anos, com 15 anos de contato com argamassa e cimento. Lesões eczematosas nas mãos e nos antebraços que melhoram nos fins de semana e nas férias e voltam a piorar depois da retomada do trabalho. Qual o diagnóstico provável, a hipótese principal e o exame confirmatório?',
        resolucao:
          '**Dermatite de contato ocupacional**. A hipótese principal é **dermatite irritante** pelo cimento e pela argamassa, por alcalinidade e contato repetido. A alergia ao **cromo** do cimento deve ser investigada. O exame confirmatório é o **teste de contato** (patch test), feito por especialista fora da fase aguda. A conduta inclui reduzir o contato, com luva adequada e hidratação, e avaliar a substituição de materiais.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) a dermatite **irritante** é a mais comum e não exige sensibilização; a **alérgica** exige sensibilização prévia e é de tipo IV, retardada. (b) Urticária de contato por látex é tipo I, imediata, e não tipo IV. (c) **Cloracne** não é dermatite de contato; é marcador de dioxinas e PCB. (d) Teste de contato positivo indica sensibilização; o nexo exige a relação com a exposição de trabalho. (e) L23 e L24 estão no Anexo II; L25 não consta no texto consultado.',
      },
    ],
    fontes: [FONTE_DECRETO, FONTE_LDRT, FONTE_NR6, FONTE_CID10],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- cancer-ocupacional ---------- */
  {
    temaId: 'cancer-ocupacional',
    titulo: 'Câncer relacionado ao trabalho: agentes, nexo e enquadramento',
    resumo:
      'A banca cobra os cânceres de origem ocupacional mais citados (pulmão, mesotelioma, leucemia e pele), os agentes da Lista A e da Lista B do Anexo II, a classificação de carcinógenos da IARC e a diferença entre nexo presumido pelo agente e nexo que precisa ser demonstrado.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'O **câncer de origem ocupacional** é aquele cuja causa principal ou relevante decorre da exposição no trabalho. A **IARC** (Agência Internacional de Pesquisa em Câncer, da OMS) organiza os agentes em **grupo 1** (carcinogênicos comprovados em humanos), **grupo 2A** (provavelmente carcinogênicos) e **grupo 2B** (possivelmente carcinogênicos). Amianto, benzeno, sílica cristalina, cromo hexavalente, níquel e radiação ionizante estão no grupo 1, e essa é a classificação que a banca mais cobra.\n\nNo Anexo II do RPS, os cânceres aparecem no capítulo de neoplasias (Grupo II da Lista B) e em parte da Lista A, com agentes e códigos próprios da CID-10. Os principais são **C34** (brônquio e pulmão), **C45** (mesotelioma, ligado ao asbesto), **C91 a C95** (leucemias, com benzeno e radiação), **C44** (pele, por radiação ultravioleta e alcatrão) e **C30 a C31** (seios da face, por níquel).\n\nO **nexo** é o ponto central. Quando o agente e a doença estão na **Lista A**, como asbesto e mesotelioma, o nexo é presumido pelo agente. Quando estão só na **Lista B**, a relação precisa ser demonstrada pelo histórico de exposição, pelo tempo de latência e pela literatura. Mesmo assim, a previdência pode reconhecer o câncer como doença do trabalho com base no art. 20, § 2º, da Lei 8.213/1991, quando as condições de trabalho forem determinantes. O **NTEP** (art. 21-A) também pode operar quando há associação estatística entre CNAE e CID. O uso do asbesto crisotila é regulado pela Lei 9.055/1995, e sua situação jurídica atual deve ser conferida.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Câncer ocupacional: agente, órgão e CID-10',
          colunas: ['Agente', 'Câncer típico', 'CID-10 (Anexo II)', 'Atividade típica'],
          linhas: [
            [
              'Asbesto (amianto)',
              'Mesotelioma pleural e câncer de pulmão',
              'C45 e C34',
              'Mineração, construção, manutenção com juntas e isolantes de amianto',
            ],
            [
              'Sílica cristalina',
              'Câncer de pulmão',
              'C34',
              'Jateamento, mineração, cerâmica',
            ],
            [
              'Benzeno',
              'Leucemia mieloide aguda',
              'C92 (leucemias: C91 a C95)',
              'Petroquímica, refinarias, solventes, postos de combustível',
            ],
            [
              'Radiação ionizante',
              'Leucemias e câncer de pele',
              'C91 a C95; C44',
              'Radiologia, medicina nuclear, radiografia industrial',
            ],
            [
              'Cromo hexavalente e níquel',
              'Câncer de pulmão; seios paranasais (níquel)',
              'C34; C30 a C31',
              'Galvanoplastia, soldagem de aço inoxidável, refino de níquel',
            ],
            [
              'Radiação ultravioleta e alcatrão',
              'Carcinoma de pele',
              'C44',
              'Trabalho ao ar livre, asfalto, coqueria',
            ],
          ],
          nota: 'A tabela traz os agentes e códigos mais cobrados. Confira a lista completa no Anexo II antes de afirmar que um agente não é relacionado.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Latência:** o câncer ocupacional costuma aparecer anos ou décadas depois da exposição. No mesotelioma, o intervalo é muito longo. A ausência de sintomas durante a exposição não afasta o nexo.',
          '**Histórico de exposição:** o perito precisa de data de início, tempo, intensidade e medidas de controle. O **PPP** (Perfil Profissiográfico Previdenciário) é o documento que registra a exposição para a previdência (Lei 8.213/1991, art. 58).',
          '**Benzeno:** a NR-15, no Anexo 13-A, trata o benzeno com regras próprias de controle e monitoramento. O benzeno é leucemogênico, e não causa câncer de pulmão típico.',
          '**Vigilância:** o câncer relacionado ao trabalho é de notificação compulsória ao SINAN, conforme a portaria vigente, e a CAT deve ser emitida quando houver nexo.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Mesotelioma depois de três décadas',
        enunciado:
          'Ex-trabalhador de 68 anos, que atuou por 22 anos em manutenção de caldeiras com juntas de amianto, até 1994. Hoje tem dispneia e dor torácica. A tomografia mostra massa pleural e derrame. A biópsia confirma mesotelioma pleural. Qual o CID do quadro no Anexo II e qual o raciocínio sobre o nexo?',
        resolucao:
          '**C45**, mesotelioma. O agente **asbesto** está na **Lista A** para os códigos C45.0 a C45.2, o que dá nexo presumido pelo agente, desde que a exposição seja comprovada. O intervalo de mais de três décadas entre a última exposição e o diagnóstico é compatível com a latência longa do mesotelioma. O perito confere o histórico, a documentação de exposição (PPP ou laudos) e a ausência de outra causa.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) Lista A significa nexo presumido pelo agente; Lista B significa que a relação precisa ser demonstrada. (b) Asbesto causa câncer de pulmão **e** mesotelioma; o mesotelioma (C45) é o marcador típico da exposição. (c) Benzeno causa leucemia mieloide (C92), e não câncer de pulmão típico. (d) Câncer não é automaticamente acidente do trabalho: depende do nexo. (e) Grupo 1 da IARC é carcinógeno comprovado; grupo 2A é provável; grupo 2B é possível. Não confunda.',
      },
    ],
    fontes: [FONTE_DECRETO, FONTE_LDRT, FONTE_LEI8213, FONTE_IARC, FONTE_AMIANTO, FONTE_NR15, FONTE_CID10],
    atualizadoEm: ATUALIZADO,
  },

  /* ---------- saude-mental-trabalho ---------- */
  {
    temaId: 'saude-mental-trabalho',
    titulo: 'Saúde mental relacionada ao trabalho: burnout, assédio e transtornos',
    resumo:
      'A banca cobra o status do burnout (Z73.0 na CID-10 e QD85 na CID-11, como fenômeno ocupacional e não como doença), os transtornos mentais da LDRT (F43.1, Z56.6, Z73.0), a responsabilização civil e trabalhista por assédio moral e a inclusão dos riscos psicossociais na gestão de riscos da NR-1.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'A **saúde mental relacionada ao trabalho** reúne três situações: o **burnout**, os **transtornos mentais** causados ou agravados pelo trabalho (como o transtorno de estresse pós-traumático após acidente grave ou assalto, transtornos de adaptação, depressão e ansiedade) e as situações de **violência e assédio**. O ponto de partida é a história ocupacional: a perícia precisa saber que exigência, evento ou ambiente ocorreu, e quando.\n\nO **burnout** é uma síndrome resultante de estresse crônico no trabalho que não foi bem gerenciado. Tem três dimensões: **exaustão**, **distanciamento mental** do trabalho (cinismo ou despersonalização) e **redução da eficácia profissional**. Pela **CID-10** é o código **Z73.0** (esgotamento). Pela **CID-11**, da OMS, é o código **QD85**, classificado como **fenômeno ocupacional**, e não como condição médica. A OMS deixa claro que o termo se refere ao contexto do trabalho e não deve ser usado para descrever experiências de outros âmbitos. Burnout também pode vir junto com depressão ou ansiedade, que são diagnósticos separados.\n\nNo **assédio moral**, não existe tipo penal específico no Código Penal. A responsabilização é **civil e trabalhista**: o dano moral decorre da violação da honra e da dignidade (CF, art. 5º, X; Código Civil, arts. 186 e 927). Quando o dano decorre do trabalho, a Constituição prevê indenização a cargo do empregador, sem excluir a responsabilidade quando houver dolo ou culpa (CF, art. 7º, XXVIII). A Lei 14.457/2022 incluiu, na CLT, medidas de prevenção e enfrentamento de violência e assédio no trabalho, com participação da CIPA (confira o texto vigente).',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Transtornos mentais e burnout na LDRT e no Anexo II',
          colunas: ['Diagnóstico ou fator', 'CID-10', 'Situação típica', 'Ponto de prova'],
          linhas: [
            [
              'Estresse grave e transtorno de adaptação, incluindo TEPT',
              'F43 (TEPT: F43.1)',
              'Assalto, acidente grave ou violência no trabalho',
              'Aparece junto de Z56.6 (reação a acidente grave ou assalto no trabalho)',
            ],
            [
              'Burnout',
              'Z73.0 (CID-11: QD85)',
              'Sobrecarga, ritmo penoso, exigências excessivas',
              'Fenômeno ocupacional: a prova pode trocar o código pelo da CID-11',
            ],
            [
              'Problemas relacionados ao emprego',
              'Z56 (Z56.3: ritmo penoso; Z56.6)',
              'Ritmo penoso, sobrecarga, ameaça ao emprego',
              'Z56 é fator, e não doença; é usado como complemento de outros diagnósticos',
            ],
            [
              'Transtornos mentais por solventes',
              'F06, F07, F09, F32, F48.0 (Lista A)',
              'Exposição a solventes com efeito no sistema nervoso',
              'Mostra a ponte entre toxicologia e saúde mental',
            ],
          ],
          nota: 'Os códigos das linhas com Z são fatores de risco ocupacional, e não substituem o diagnóstico principal.',
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Nexo:** o transtorno mental ocupacional exige relação com a atividade. A perícia avalia a exposição (evento grave, assédio, sobrecarga, jornada), a temporalidade e o diagnóstico, como nas demais doenças.',
          '**Benefício:** com incapacidade e nexo reconhecido, o benefício é o auxílio-doença acidentário (espécie B91), e o trabalhador tem estabilidade de 12 meses após a cessação do benefício (Lei 8.213/1991, art. 118).',
          '**CAT:** a empresa deve emitir a CAT (art. 22). Na falta dela, a própria CAT pode ser formalizada pelo acidentado, pelos dependentes, pelo sindicato, pelo médico que o assistiu ou por autoridade pública.',
          '**Gestão de riscos:** a NR-1 (texto vigente) inclui os riscos psicossociais no gerenciamento de riscos ocupacionais, com medidas preventivas. A Política Nacional de Saúde do Trabalhador e da Trabalhadora (Portaria GM/MS 1.823/2012) orienta o SUS.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Burnout ou depressão?',
        enunciado:
          'Enfermeiro de UPA, 34 anos, com exaustão emocional, cinismo em relação aos pacientes e sensação de baixa eficácia há 8 meses, depois de uma escala com plantões dobrados e ameaça de demissão. Dorme mal. Sem ideação suicida. Sem humor deprimido persistente em outros contextos da vida. Qual a classificação mais adequada pela CID-11 e o próximo passo?',
        resolucao:
          '**Burnout**, código **QD85** da CID-11, fenômeno ocupacional com as três dimensões (exaustão, distanciamento e baixa eficácia) ligadas ao trabalho. Como o quadro se restringe ao trabalho, a classificação não é de transtorno depressivo. O próximo passo é avaliar o ambiente (escala, sobrecarga, ameaças), emitir a CAT e reavaliar outros diagnósticos. Se houver humor deprimido persistente em vários contextos, a hipótese muda para depressão, e a classificação deve ser refeita.',
      },
      {
        tipo: 'atencao',
        texto:
          'Pegadinhas: (a) burnout é **fenômeno ocupacional**: Z73.0 na CID-10 e QD85 na CID-11; não é diagnóstico para outros contextos da vida. (b) TEPT (F43.1) é transtorno mental; burnout é síndrome ocupacional. (c) Assédio moral não tem crime específico no Código Penal; a responsabilização é civil e trabalhista. (d) Z56 e Z73.0 são fatores ou códigos complementares, não substitutos do diagnóstico. (e) O transtorno mental relacionado ao trabalho gera CAT e a mesma análise de nexo das demais doenças.',
      },
    ],
    fontes: [FONTE_LDRT, FONTE_CID11, FONTE_CF, FONTE_NR1, FONTE_LEI8213],
    atualizadoEm: ATUALIZADO,
  },
];
