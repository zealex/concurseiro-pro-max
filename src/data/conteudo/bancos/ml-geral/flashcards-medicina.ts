import type { Flashcard } from '../../../types';

export const FLASHCARDS_MEDICINA: Flashcard[] = [
  /* ---------- intro-ml ---------- */
  { id: 'intro-ml-f01', temaId: 'intro-ml', frente: 'Quem é o perito oficial?', verso: 'Profissional com diploma de curso superior, em órgão oficial de perícia. Faz o exame de corpo de delito.', fonte: 'CPP, art. 159, caput' },
  { id: 'intro-ml-f02', temaId: 'intro-ml', frente: 'Na falta de perito oficial, quem faz o exame?', verso: 'Duas pessoas idôneas, com diploma de curso superior, preferencialmente na área específica.', fonte: 'CPP, art. 159, § 1º' },
  { id: 'intro-ml-f03', temaId: 'intro-ml', frente: 'Qual o prazo para o laudo pericial?', verso: '10 dias, prorrogável em casos excepcionais a pedido dos peritos.', fonte: 'CPP, art. 160, parágrafo único' },
  { id: 'intro-ml-f04', temaId: 'intro-ml', frente: 'Quando a autópsia pode ser feita?', verso: 'Pelo menos 6 horas após o óbito. Os peritos podem antecipar pelos sinais evidentes de morte, declarando no auto.', fonte: 'CPP, art. 162' },
  { id: 'intro-ml-f05', temaId: 'intro-ml', frente: 'Quem é o assistente técnico e quando atua?', verso: 'Indicado pela parte e admitido pelo juiz. Só atua depois de concluídos o exame e o laudo oficial.', fonte: 'CPP, art. 159, § 4º' },
  { id: 'intro-ml-f06', temaId: 'intro-ml', frente: 'Quem pode formular quesitos no processo?', verso: 'MP, assistente de acusação, ofendido, querelante e acusado.', fonte: 'CPP, art. 159, § 3º' },
  { id: 'intro-ml-f07', temaId: 'intro-ml', frente: 'Em perícia complexa, quantos peritos oficiais podem atuar?', verso: 'Mais de um, quando a perícia abrange mais de uma área do conhecimento especializado.', fonte: 'CPP, art. 159, § 7º' },
  { id: 'intro-ml-f08', temaId: 'intro-ml', frente: 'Quem está impedido de ser perito?', verso: 'Quem tem interdição de direito dos incisos I e IV do art. 69 do CP, e quem já depôs ou opinou como consultor técnico no processo.', fonte: 'CPP, art. 279' },
  { id: 'intro-ml-f09', temaId: 'intro-ml', frente: 'As regras de suspeição dos juízes valem para os peritos?', verso: 'Sim, no que couber.', fonte: 'CPP, art. 280' },
  { id: 'intro-ml-f10', temaId: 'intro-ml', frente: 'Perito não oficial está sujeito à disciplina judiciária?', verso: 'Sim. Mesmo não oficial, está sujeito à disciplina judiciária.', fonte: 'CPP, art. 275' },
  { id: 'intro-ml-f11', temaId: 'intro-ml', frente: 'O perito nomeado pode recusar o encargo?', verso: 'Deve aceitar, salvo escusa atendível. A recusa injustificada sujeita à multa.', fonte: 'CPP, art. 277' },
  { id: 'intro-ml-f12', temaId: 'intro-ml', frente: 'Quando o exame de corpo de delito é indispensável?', verso: 'Quando a infração deixa vestígios. A confissão do acusado não o supre.', fonte: 'CPP, art. 158' },
  { id: 'intro-ml-f13', temaId: 'intro-ml', frente: 'Se os vestígios desapareceram, o que pode suprir o exame?', verso: 'A prova testemunhal.', fonte: 'CPP, art. 167' },
  { id: 'intro-ml-f14', temaId: 'intro-ml', frente: 'Qual a antecedência mínima para pedir a oitiva dos peritos?', verso: '10 dias, com o mandado e os quesitos encaminhados antes.', fonte: 'CPP, art. 159, § 5º, I' },
  { id: 'intro-ml-f15', temaId: 'intro-ml', frente: 'Qual a diferença entre perito oficial e assistente técnico?', verso: 'O perito oficial examina e faz o laudo. O assistente é indicado pela parte e só atua após o laudo oficial e a admissão pelo juiz.', fonte: 'CPP, art. 159' },

  /* ---------- documentos-ml ---------- */
  { id: 'documentos-ml-f01', temaId: 'documentos-ml', frente: 'Qual resolução do CFM regula os documentos médicos hoje?', verso: 'Resolução CFM 2.381/2024, que substituiu a 1.658/2002. Documentos médicos têm presunção de veracidade.', fonte: 'Resolução CFM 2.381/2024' },
  { id: 'documentos-ml-f02', temaId: 'documentos-ml', frente: 'Dar atestado falso no exercício da profissão é crime? Qual pena?', verso: 'Sim: falsidade de atestado médico, com detenção de um mês a um ano.', fonte: 'CP, art. 302' },
  { id: 'documentos-ml-f03', temaId: 'documentos-ml', frente: 'Pode-se atestar sem ter examinado o paciente?', verso: 'Não. O atestado só pode ser emitido sobre ato profissional praticado. Caso contrário, é infração ética e pode ser falsidade.', fonte: 'Resolução CFM 2.381/2024' },
  { id: 'documentos-ml-f04', temaId: 'documentos-ml', frente: 'O diagnóstico deve constar sempre no atestado?', verso: 'Não. Só quando necessário para a finalidade, por causa do sigilo.', fonte: 'Resolução CFM 2.381/2024' },
  { id: 'documentos-ml-f05', temaId: 'documentos-ml', frente: 'Qual a função do auto de corpo de delito no exame complementar?', verso: 'O exame complementar considera o auto para suprir a deficiência ou retificá-lo.', fonte: 'CPP, art. 168, § 1º' },
  { id: 'documentos-ml-f06', temaId: 'documentos-ml', frente: 'Quando o exame complementar pode classificar a incapacidade do art. 129, § 1º, I, do CP?', verso: 'Só após 30 dias da data do crime, e não da data do primeiro exame.', fonte: 'CPP, art. 168, § 2º' },
  { id: 'documentos-ml-f07', temaId: 'documentos-ml', frente: 'O que o laudo pericial deve conter?', verso: 'Descrição minuciosa do examinado e resposta aos quesitos. Prazo de 10 dias, prorrogável.', fonte: 'CPP, art. 160' },
  { id: 'documentos-ml-f08', temaId: 'documentos-ml', frente: 'Quando o parecer do assistente técnico é apresentado?', verso: 'No prazo fixado pelo juiz, ou o assistente é ouvido em audiência.', fonte: 'CPP, art. 159, § 5º, II' },
  { id: 'documentos-ml-f09', temaId: 'documentos-ml', frente: 'Quanto tempo o prontuário deve ter de guarda para poder ser eliminado?', verso: '20 anos a partir do último registro. A eliminação é faculdade, não dever.', fonte: 'Lei 13.787/2018, art. 6º' },
  { id: 'documentos-ml-f10', temaId: 'documentos-ml', frente: 'A digitalização do prontuário deve garantir o quê?', verso: 'Integridade, autenticidade e confidencialidade do documento digital.', fonte: 'Lei 13.787/2018, art. 2º' },
  { id: 'documentos-ml-f11', temaId: 'documentos-ml', frente: 'Ao eliminar um prontuário, o que se deve registrar?', verso: 'Identificação do paciente, número do prontuário, data do último registro e método de eliminação.', fonte: 'Lei 13.787/2018' },
  { id: 'documentos-ml-f12', temaId: 'documentos-ml', frente: 'Quem emite a declaração de óbito em morte violenta ou suspeita?', verso: 'Em regra, o serviço de perícia oficial, e não o médico assistente. Conferir a norma local.' },
  { id: 'documentos-ml-f13', temaId: 'documentos-ml', frente: 'Atestado e laudo têm a mesma finalidade?', verso: 'Não. O atestado comprova afastamento ou acompanhamento. O laudo é a resposta técnica ao juízo, com quesitos.' },

  /* ---------- etica-pericia ---------- */
  { id: 'etica-pericia-f01', temaId: 'etica-pericia', frente: 'O médico pode periciar o próprio paciente?', verso: 'Não. O CEM veda ser perito ou auditor do próprio paciente.', fonte: 'CEM, art. 93' },
  { id: 'etica-pericia-f02', temaId: 'etica-pericia', frente: 'Qual a diferença entre o médico-perito e o médico assistente?', verso: 'O assistente tem vínculo terapêutico. O perito tem vínculo com o juízo e deve agir com imparcialidade.' },
  { id: 'etica-pericia-f03', temaId: 'etica-pericia', frente: 'O que o CEM diz sobre o sigilo profissional?', verso: 'O médico não deve revelar o que conhece em razão da profissão, com ressalvas por justa causa e dever legal.', fonte: 'CEM, art. 73' },
  { id: 'etica-pericia-f04', temaId: 'etica-pericia', frente: 'Qual o crime de violação do segredo profissional e a pena?', verso: 'Revelar, sem justa causa, segredo de que se tem ciência pela profissão, com possível dano. Detenção de três meses a um ano, ou multa.', fonte: 'CP, art. 154' },
  { id: 'etica-pericia-f05', temaId: 'etica-pericia', frente: 'O sigilo impede o perito de comunicar o resultado ao juízo?', verso: 'Não. Comunicar ao juízo é a finalidade da perícia, mas restrita ao necessário para responder aos quesitos.' },
  { id: 'etica-pericia-f06', temaId: 'etica-pericia', frente: 'O que é o princípio da pertinência no laudo?', verso: 'O laudo traz só o que responde aos quesitos. Informação alheia à questão periciada é exposição indevida.' },
  { id: 'etica-pericia-f07', temaId: 'etica-pericia', frente: 'Dados de saúde são sensíveis pela LGPD?', verso: 'Sim. A LGPD trata o dado referente à saúde como dado pessoal sensível.', fonte: 'Lei 13.709/2018, art. 5º, II' },
  { id: 'etica-pericia-f08', temaId: 'etica-pericia', frente: 'O que o perito deve informar ao examinado?', verso: 'A finalidade do exame e quem receberá o laudo. É boa prática e respeito à pessoa examinada.' },
  { id: 'etica-pericia-f09', temaId: 'etica-pericia', frente: 'Aceitar perícia em paciente próprio gera qual problema?', verso: 'Conflito de interesses: a relação terapêutica compromete a imparcialidade. O correto é alegar escusa atendível.', fonte: 'CEM, art. 93; CPP, art. 277' },
  { id: 'etica-pericia-f10', temaId: 'etica-pericia', frente: 'O que é escusa atendível para o perito?', verso: 'Motivo legítimo para não aceitar o encargo pericial. Recusa sem motivo sujeita à multa.', fonte: 'CPP, art. 277' },
  { id: 'etica-pericia-f11', temaId: 'etica-pericia', frente: 'Quem é o destinatário do laudo pericial?', verso: 'O juízo, que o recebe para decidir. O laudo não é documento de assistência ao examinado.' },
];
