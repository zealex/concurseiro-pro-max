# Provas de concurso: da prova em PDF ao banco do app

Fluxo para transformar provas reais de concurso (Clínico Geral, ESF, Plantonista, Perito, Legista, Médico do Trabalho) em questões dos bancos do app. As **específicas** vão para os bancos médicos; as **gerais** (Português, RLM, Matemática, Informática, legislação, conhecimentos gerais) vão para os bancos básicos. As regras editoriais estão em `docs/guia-de-conteudo.md`, seção 4.6.

## 1. Onde ficam os arquivos

| O quê | Onde | Versionado? |
|---|---|---|
| PDFs (caderno + gabarito definitivo) | `PROVAS MEDICINA/<origem>/<id>/` (origem: `_auto` ou `_manual`) | não (PDF de terceiros) |
| Texto extraído e imagens de páginas escaneadas | `.cache/provas-medicina/<id>/` | não |
| Transcrição revisada (específicas) | `.cache/provas-medicina/<id>/questoes.json` | não |
| Transcrição revisada (gerais + textos de apoio) | `.cache/provas-medicina/<id>/questoes-gerais.json` | não |
| Prompt dos subagentes das gerais | `scripts/provas-medicina/prompt-gerais.md` | sim |
| Ids permanentes das questões | `scripts/provas-medicina/ids.json` | **sim** |
| Catálogo (provas, aproveitamento, descartes) | `docs/provas-medicina-catalogo.md` | sim |
| Lista para baixar à mão | `docs/provas-medicina-pendentes.md` | sim |

Códigos de prova:
- `M###`: baixadas à mão (lista de pendentes);
- `F###`: FGV;
- `C###`: Cebraspe;
- `X###`: outras bancas baixadas pelo robô.

## 2. Passos

1. **Baixar.** O robô baixa só de sites que permitem (FGV, Cebraspe). O resto entra em `docs/provas-medicina-pendentes.md`, e o usuário baixa à mão. Nunca contorne captcha, 403 ou robots.txt.
2. **Extrair:** `npx tsx scripts/provas-medicina/extrair.ts`. Gera um `.txt` por PDF e um PNG de cada página sem texto.
3. **Transcrever** (subagentes, um lote de provas cada). Leia o caderno e o gabarito e grave `questoes.json` no formato abaixo. Só entram as questões de **conhecimentos específicos de Medicina**; Português, Informática, legislação municipal e afins ficam de fora. SUS, Ética Médica e Epidemiologia entram.
4. **Revisar** (subagente revisor por disciplina):
   - confere gabarito × caderno;
   - confere o gabarito contra a **diretriz vigente**;
   - confere o tema e melhora o comentário.
5. **Emitir:** `npx tsx scripts/provas-medicina/emitir.ts`. Gera `bancos/<disciplina>/questoes-prova*.ts` e `textos-prova.ts`, atualiza `ids.json` e o catálogo. Um banco que recebe questões pela primeira vez precisa importar `QUESTOES_PROVA` e `TEXTOS_PROVA` no `index.ts`.
6. **Validar:** `npm run conteudo:validar -- <disciplina>` e `npx vitest run`.

### Seções gerais (`questoes-gerais.json`)

- Transcritas por subagentes com o prompt `prompt-gerais.md`, que traz todas as regras (chave de gabarito provada pelas específicas, destaques com `**trecho**`, textos de apoio, `verificar` nas contas, temas `?novo:`).
- Mesmo formato do `questoes.json`, mais `prova.gabaritoArquivo`, a lista `textos` (`{ id, titulo?, autoria?, fonte?, texto }`) e, por questão, `textoId` e `verificar` (expressão aritmética).
- Os dois arquivos não podem repetir número e, juntos, cobrem do 1 ao último número da prova.
- **Conferir antes de emitir:** `npx tsx scripts/provas-medicina/conferir-gerais.ts [ids…]`. Verifica cabeçalho, cobertura sem buracos, regras do emissor, textos, `verificar` e a fidelidade (trincas de palavras do enunciado encontradas no caderno).
- **Textos longos não são redigitados:** o JSON guarda `trechos` (arquivo, linhas e coluna do `NN-prova.txt`) e o `trechos.ts` monta o texto na leitura. É mais fiel e evita que a API bloqueie a reprodução de textos protegidos. Pré-visualização: `npx tsx scripts/provas-medicina/trechos.ts <id> <arquivo> <de> <ate> [colIni] [colFim] [--linhas]`.
- Textos com 300 caracteres ou mais viram `TextoBase` (`tx-prova-<prova>-<t>`), deduplicados pelo conteúdo; os menores vão junto do enunciado.
- O cartão de questão mostra `**trecho**` em negrito sublinhado: é o "termo destacado" do caderno.

## 3. Formato de `questoes.json`

```json
{
  "prova": {
    "id": "F012",
    "banca": "FGV",
    "orgao": "Prefeitura de São José dos Campos/SP",
    "cargo": "Médico Clínico Geral",
    "ano": 2023,
    "estilo": "fgv",
    "fonte": "https://conhecimento.fgv.br/concursos/…"
  },
  "questoes": [
    {
      "numero": 31,
      "formato": "multipla",
      "enunciado": "Texto exatamente como impresso…",
      "alternativas": ["…", "…", "…", "…", "…"],
      "gabarito": "C",
      "temaId": "cm-diabetes",
      "dificuldade": 2,
      "comentario": "Comentário próprio: por que a C está certa e onde as demais erram, citando a diretriz.",
      "fundamento": "Lei 8.080/1990, art. 7º, II"
    },
    { "numero": 32, "formato": "multipla", "enunciado": "…", "alternativas": ["…"], "gabarito": "ANULADA", "descarte": "anulada" },
    { "numero": 40, "formato": "multipla", "enunciado": "Observe o ECG…", "alternativas": ["…"], "gabarito": "B", "descarte": "imagem" }
  ]
}
```

### Campos

- `estilo`: id da banca em `src/data/bancas.ts`, se existir (`fgv`, `cebraspe`, `fundatec`, `objetiva`, `fepese`, `furb`, `vunesp`, `aocp`, `ibfc`, `nc-ufpr`, `fauel`…). Se não existir, omita.
- `formato`: `certo-errado` nos itens do Cebraspe. Nesse caso, `gabarito` é `"C"` ou `"E"` e não há `alternativas`.
- `gabarito`: sempre o **definitivo** (pós-recursos). Se a banca **alterou** o gabarito, vale o novo. Questão anulada: `"ANULADA"` + `"descarte": "anulada"`.
- `descarte` (a questão não entra no app, mas conta no catálogo):
  - `anulada`;
  - `imagem`: depende de figura, ECG, foto, gráfico ou tabela em imagem que não dá para transcrever em texto;
  - `desatualizada`: o gabarito oficial contradiz a diretriz ou norma vigente. Explique em `motivo`;
  - `fora-do-escopo`: especialidade fora do currículo, ex.: prova de Cardiologia;
  - `ilegivel`: o PDF não permite reconstruir a questão com segurança.
- `temaId`: um id da lista de temas médicos (`npx tsx scripts/provas-medicina/listar-temas.ts`). Escolha o tema **mais específico**.
- `dificuldade`: 1 = direta (decoreba de conceito), 2 = aplica conceito a um caso, 3 = combina conceitos ou tem pegadinha.
- `comentario`: **próprio**, de 150 a 600 caracteres. Diga por que a correta está certa e, em uma frase, onde os distratores erram. Cite a fonte quando ajudar (diretriz, protocolo do MS, Res. CFM, artigo de lei). Nunca copie comentário de cursinho ou de site.
- `fundamento`: **obrigatório** em temas de SUS (`cf-saude`, `lei8080`, `lei8142`, `dec7508`, `pnab`, `redes-raps-pcd`, `renast-cerest`, `vigilancia-notificacao`, `sus-financiamento`, `sus-politicas`), Ética (`cem`, `documentos-medicos`, `bioetica`), Previdência, NRs e CP/CPP. Formato: `Lei 8.080/1990, art. 7º, II`, `Res. CFM 2.217/2018 (CEM), art. 73`, `Portaria GM/MS 2.436/2017 (PNAB)`.

### Transcrição fiel

- Enunciado e alternativas **como impressos**. Corrija só falhas de extração: hifenização de fim de linha, quebras no meio da frase, caracteres trocados pelo PDF (`ﬁ` → `fi`).
- Tire a letra da alternativa do texto: `"A) Metformina"` vira `"Metformina"`. A ordem fica a original.
- Junte o texto de apoio ao enunciado quando a questão depende dele, como um caso clínico comum a várias questões.
- Tabela simples que dá para escrever em linha ("Hb 9,2 g/dL; VCM 68 fL; ferritina 8 ng/mL") pode entrar. Figura não entra (`descarte: imagem`).
- Página escaneada: leia o PNG em `.cache/provas-medicina/<id>/` (ferramenta Read).
- Provas com vários tipos ou gabaritos (Tipo 1, Tipo 2…): use o gabarito do **mesmo tipo** do caderno transcrito.

## Estado e regras de emissão (03/12/2026)

Situação completa e pendências em [`docs/medicina-status.md`](../../docs/medicina-status.md). O que o emissor faz hoje:

- **Entra no banco:** só prova com gabarito definitivo (pós-recursos), banca e ano confirmados no caderno ou no gabarito, questão com gabarito válido e alternativas distintas.
- **Fica de fora (e aparece no catálogo com o motivo):** gabarito preliminar (marcar `"gabaritoPreliminar": true` no objeto `prova`); banca "Não identificada" ou ano nulo; alternativas repetidas; duplicatas, comparadas pelo texto inteiro (com o texto de apoio). A duplicata só é registrada para questão válida: uma cópia ilegível não barra a boa.
- **`ids.json` nunca perde entradas:** um id publicado não pode ser reaproveitado por outra questão.
- **Não infira** banca a partir de e-mail, de domínio ou do palpite do catálogo. Se não estiver escrita no caderno ou no gabarito, é "Não identificada".
- **Resumos e flashcards não são gerados aqui.** Eles são escritos à mão em `resumos-medicina.ts` e `flashcards-medicina.ts` de cada banco, e o `index.ts` precisa importá-los. Validar com `npm run conteudo:validar -- <disciplina>`.
- **Transcrições e PDFs não vão para o git** (`.cache/provas-medicina/` e `PROVAS MEDICINA/`). Só o catálogo e os bancos são versionados.
