import type { QuestaoTreino } from '../../../types';

/** Questões reais de provas de concurso (gabarito definitivo). Gerado por scripts/provas-medicina/emitir.ts — edite a transcrição, não este arquivo. */
export const QUESTOES_PROVA_04: QuestaoTreino[] = [
  {
    id: 'cm-urgencia-qprova-0188',
    temaId: 'cm-urgencia',
    formato: 'multipla',
    estilo: 'fgv',
    dificuldade: 1,
    enunciado: 'No exame de fundo de olho, o achado que, associado a determinada condição clínica, define uma emergência médica é:',
    alternativas: [
      'meningite bacteriana – edema de papila;',
      'hipertensão arterial – cruzamento artério venoso patológico;',
      'endocardite infecciosa – exsudato algodonoso;',
      'diabetes mellitus – manchas de roth;',
      'hipertensão arterial – surgimento de novos vasos na retina.',
    ],
    correta: 0,
    comentario: 'O edema de papila indica hipertensão intracraniana, e, na meningite bacteriana, configura emergência neurológica que exige antibiótico e investigação imediatos (A). O cruzamento arteriovenoso (B) é sinal crônico de hipertensão. O exsudato algodonoso (C) é infarto de fibras da retina, sem definir urgência por si. As manchas de Roth (D) aparecem na endocardite, não no diabetes. Os novos vasos (E) são retinopatia diabética proliferativa, que pede tratamento oftalmológico, não urgência clínica.',
    origem: { banca: 'FGV', orgao: 'Câmara Municipal do Recife/PE', cargo: 'Médico', ano: 2014, numero: 59 },
  },
  {
    id: 'cm-urgencia-qprova-0189',
    temaId: 'cm-urgencia',
    formato: 'multipla',
    dificuldade: 3,
    enunciado: 'Um médico da equipe do Consultório na Rua (CnaR), pautado pelos princípios da Política Nacional de Humanização (PNH), realiza uma rodada de visitas e encontra cinco pacientes com quadros clínicos agudos. A equipe deve definir a conduta imediata mais adequada para cada caso, considerando o contexto ambulatorial, o território e os recursos disponíveis. Pacientes avaliados: P1: Jovem de 25 anos, em tratamento quimioterápico para leucemia. Apresenta náuseas intensas, confusão leve (Glasgow 14), parestesias e diurese reduzida nas últimas 6 horas. P2: Homem de 65 anos, em situação de rua, com dor aguda intensa no hálux direito, eritema e edema local, sem trauma prévio. P3: Idosa de 82 anos, acamada, com DPOC avançada, febre (38,5 °C), taquipneia (FR 26 ipm) e estertores em base direita. P4: Paciente oncológico com alta carga tumoral, que fará o primeiro ciclo de quimioterapia em 48 h, assintomático, mas com hiperuricemia e hiperfosfatemia nos exames de rotina. P5: Mulher de 40 anos, com cefaleia intensa e visão turva súbita em olho esquerdo, vermelhidão ocular e náuseas, mas sem sinais neurológicos focais. Qual conduta é a mais adequada e prioritária para o paciente correspondente, dentro do contexto ambulatorial do CnaR?',
    alternativas: [
      'P1: Realizar hidratação venosa vigorosa e monitorização em leito de terapia intensiva, com monitorização de lesão renal aguda e distúrbios hidroeletrolíticos entre 4 a 6 horas.',
      'P2: Prescrever antibiótico oral empírico e agendar artrocentese em 48 h para afastar artrite séptica, mantendo uso de anti-inflamatório até a resolução do quadro.',
      'P3: Iniciar antibioticoterapia venosa de amplo espectro e oxigenoterapia contínua, postergando coleta de exames até melhora clínica e estabilidade hemodinâmica.',
      'P4: Manter apenas hidratação oral e acompanhamento expectante, sem necessidade de medidas preventivas metabólicas antes da quimioterapia agendada.',
      'P5: Iniciar analgesia oral, observar por 24 h e encaminhar para avaliação oftalmológica eletiva, uma vez que quadros de dor ocular aguda são geralmente autolimitados.',
    ],
    correta: 0,
    comentario: 'O paciente P1, em quimioterapia, com oligúria e confusão, tem risco de lesão renal aguda e de distúrbios eletrolíticos, o que exige hidratação vigorosa e monitorização imediata, com transferência para serviço de maior complexidade se houver instabilidade. As demais condutas são erradas: P2 não deve receber anti-inflamatório sem avaliação, P3 não pode ter coleta de exames postergada, P4 precisa de profilaxia metabólica antes da quimioterapia e P5 apresenta quadro compatível com glaucoma agudo, que é urgência oftalmológica.',
    origem: { banca: 'Instituto Ágata', orgao: 'Prefeitura de Terra Santa/PA', cargo: 'Médico Clínico Geral', ano: 2025, numero: 30 },
  },
];
