# Matérias médicas: estado atual (03/12/2026)

Este documento resume o que foi feito na rodada de conteúdo médico, onde estão os dados, o que ficou de fora de propósito e o que ainda depende de decisão ou revisão. Os detalhes de cada prova estão em [`provas-medicina-catalogo.md`](provas-medicina-catalogo.md); o fluxo técnico, em [`scripts/provas-medicina/LEIAME.md`](../scripts/provas-medicina/LEIAME.md).

## O que está no app

- **Biblioteca → Medicina:** 23 disciplinas agrupadas em quatro eixos (clínica e urgência, SUS/epidemiologia/ética, perícia/previdência/trabalho, medicina legal). Cada atalho abre a página da disciplina, com temas, resumos, questões de prova comentadas e flashcards.
- **Criminalística** continua em Conhecimentos Básicos, como antes.
- **Números** (tabela completa na seção 7.1 do [guia de conteúdo](guia-de-conteudo.md)):
  - 120 resumos por tema;
  - 5.344 questões de prova aproveitadas, de 167 provas (mais 40 questões autorais de Criminalística);
  - 1.741 flashcards.

## De onde vieram as questões

- **258 provas** com transcrição completa foram analisadas. Vieram da FGV, do Cebraspe e de downloads manuais de concursos municipais, estaduais e federais (Clínico Geral, ESF, Perito, Legista e Médico do Trabalho).
- Cada questão tem a origem (banca, órgão, cargo, ano e número). No cartão aparece a tag "📋 Prova · banca · órgão · ano", e o Treino tem o filtro *Provas reais / Autorais*.
- O comentário de cada questão é próprio; o enunciado e as alternativas seguem como impressos.

## O que ficou de fora (regra, não esquecimento)

O emissor (`scripts/provas-medicina/emitir.ts`) deixa de fora, e lista no catálogo com o motivo:

1. **Gabarito apenas preliminar.** O plano aprovado só publica gabarito definitivo (pós-recursos). São cerca de 73 provas.
2. **Banca ou ano não confirmados** no caderno nem no gabarito. Nada é inferido de e-mail, de domínio nem do palpite do catálogo. Entre elas, P128 (a banca foi inferida e, por isso, saiu do banco).
3. **Alternativas repetidas, duplicatas** (mesmo texto em duas provas) e **questões ilegíveis**.
4. **Descartes do próprio transcritor:** anuladas, dependentes de imagem (ECG, radiografia, foto), desatualizadas (gabarito contradiz a diretriz atual) e fora do escopo (legislação municipal, conhecimentos gerais, português).
5. **Provas sem gabarito do município** baixado: não foram transcritas (ver lista abaixo).

## Decisões pendentes do usuário

1. **Preliminares:** liberar as provas com gabarito preliminar (com a marcação), ou manter fora até sair o definitivo. Hoje estão fora.
2. **Banca "Não identificada" e ano omitido:** aceitar essas provas no banco, ou manter fora. Hoje estão fora.
3. **Direitos autorais dos enunciados.** Os enunciados das questões de prova estão reproduzidos literalmente nos bancos (commits `92bad54` e seguintes). O guia de conteúdo (seção 4.1) proíbe copiar questão de prova oficial. Opções: manter, reescrever como autorais no estilo da banca, ou remover os enunciados literais antes de publicar.

## Pendências técnicas

- **Cebraspe:** C012 tem caderno e gabarito trocados (é de ortopedia, fora do currículo). C021 não tem código de cargo no caderno. C056 não foi transcrita.
- **Provas sem gabarito do município** (não transcritas): P046, P047, P048, P065, P079, P090, P104, P106, P112, P119, P120, P130, P133, P137, P151, P154, P155, P159, P170, P171, P173, P184, P192. Precisam do gabarito certo para entrar.
- **Palpites do catálogo** (`meta.json` de cada prova): muitos estão errados (outra cidade, outra banca ou outro ano). Afetam só o campo `fonte`, mas precisam ser corrigidos.
- **Anos sem confirmação:** algumas provas têm ano pelo nome do edital e não pela data de aplicação (ex.: C050, C051, C052, P121). Quem decide é o revisor.

## Riscos de conteúdo (revisão obrigatória antes de publicar)

- **Diretrizes clínicas citadas sem conferência online:** HAS, diabetes, IC, DRC, gota, sífilis, raiva, hanseníase e outras. Os resumos remetem à edição vigente, mas o revisor deve conferir cada número (doses, metas, intervalos).
- **Doutrina de medicina legal sem conferência:** manchas e marcas, testes laboratoriais, sinais de tanatologia e a subdivisão do puerpério.
- **Artigos de lei:** boa parte foi conferida no Planalto. Não foram conferidos: o Código de Ética Médica (cita capítulos e princípios, quase sem número de artigo), trechos da CLT e algumas portarias.
- **Divergências já encontradas, a confirmar:**
  - pena do art. 217-A (estupro de vulnerável): o texto do Planalto traz 10 a 18 anos; a memória dizia 8 a 15 anos;
  - Res. CFM 2.183/2018 (nexo causal), citada no currículo, pode ter partes revogadas pela Res. 2.297/2021;
  - a lista de CID do Decreto 3.048 tem divergência entre as Listas A e B (asbestose e silicotuberculose);
  - a Res. CFM 2.381/2024 foi conferida só por resumo secundário.
- **Modelo usado nos subagentes:** a rodada rodou com o modelo Haiku, que era o modelo da sessão. Para a revisão de conteúdo, recomenda-se um revisor com modelo mais forte ou humano.

## Como o conteúdo está organizado no repositório

- **Bancos:** `src/data/conteudo/bancos/<disciplina>/`
  - `questoes-prova*.ts`: questões de prova (geradas pelo emissor);
  - `resumos-medicina.ts` e `flashcards-medicina.ts`: resumos e flashcards escritos à mão;
  - `index.ts`: junta tudo em um `BancoConteudo`.
- **Transcrições (fora do git):** `.cache/provas-medicina/<id>/questoes.json`, com o caderno e o gabarito extraídos (`.txt` e PNG). São 258 pastas.
- **PDFs originais (fora do git):** `PROVAS MEDICINA/_auto` (baixados pelo robô), `_org` (organizados por prova) e `_manual` (baixados à mão).
- **Catálogo (versionado):** `docs/provas-medicina-catalogo.md`, gerado pelo emissor, com a situação de cada prova.

## Como retomar

1. Ler este documento e o catálogo.
2. Resolver as decisões pendentes (preliminares, banca/ano, direitos autorais).
3. Para incluir uma prova que ficou de fora: corrigir o `questoes.json` (ex.: banca ou ano confirmados), rodar `npx tsx scripts/provas-medicina/emitir.ts` e depois `npm run conteudo:validar -- <disciplina>`.
4. Para escrever resumos ou flashcards de um tema: ver a seção de resumos do [guia de conteúdo](guia-de-conteudo.md) e o formato em `criminalistica`.
