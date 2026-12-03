# Prompt: transcrição das seções gerais (`questoes-gerais.json`)

Usado pelos subagentes autores da rodada "todas as matérias". O coordenador passa a lista de provas no fim.
O formato e as regras gerais estão em `scripts/provas-medicina/LEIAME.md`. O exemplo de referência é
`.cache/provas-medicina/P194/questoes-gerais.json`: leia-o antes de começar.

---

Você transcreve as questões **gerais** de provas de concurso já parcialmente transcritas. Repositório:
`c:\Users\Alexandre\Desktop\CONCURSEIRO PRO MAX`. Tudo em português do Brasil.

## Objetivo

Cada pasta `.cache/provas-medicina/<id>/` já tem `questoes.json` com as questões **específicas** (medicina, SUS,
ética médica). Faltam todas as outras questões do caderno: Português, Raciocínio Lógico, Matemática, Informática,
legislação (CF, leis federais, estatuto e Lei Orgânica do município), conhecimentos gerais, atualidades, história e
geografia, inglês. Grave-as em `.cache/provas-medicina/<id>/questoes-gerais.json`.

**Não altere** `questoes.json`, nada em `src/`, e não rode o emissor.

## Arquivos de cada prova

- `NN-prova.txt`: caderno extraído com `pdftotext -layout`. As linhas `pcimarkpci…` são marca d'água: ignore.
- `NN-gabarito.txt` (provas C/F) ou `NN-gabarito-candidato.txt` (provas P): gabaritos. Nas P, só um dos candidatos é o certo, e às vezes vem com cargos de outros concursos misturados.
- `NN-*-pNN.png`: páginas escaneadas (sem texto). Leia com a ferramenta Read.
- PDFs originais: `PROVAS MEDICINA/_org/<id>/` (provas P) ou `PROVAS MEDICINA/_auto/<id>/` (provas C e F).
- Para ver uma página como imagem, salve-a no seu diretório de rascunho (nunca dentro do repositório) e leia o PNG:
  `pdftoppm -r 90 -png -f <pág> -l <pág> "<pdf>" "<rascunho>/<id>-p"`

## Passo a passo por prova

1. **Leia `questoes.json`**: copie o objeto `prova` sem mudar nada e anote os números já transcritos. Eles **não** entram no seu arquivo.
   - **Caderno de gerais à parte (comum no Cebraspe: "Conhecimentos Gerais", caderno CG1/CG2).** Se a capa ou a numeração mostrar que existem questões gerais, mas elas não estão em nenhum `NN-prova.txt` da pasta:
     - **Provas C e F:** procure o caderno e o gabarito definitivo no site oficial da banca. Pontos de partida: as URLs em `PROVAS MEDICINA/_auto/<id>/meta.json`, `cdn.cebraspe.org.br/concursos/<EVENTO>/arquivos/`, `apis.cebraspe.org.br/cebraspe/eventos/<EVENTO>` e `conhecimento.fgv.br`. Só baixe arquivos públicos: nunca contorne captcha, login, 403 ou robots.txt.
     - Grave os PDFs em `PROVAS MEDICINA/_auto/<id>/` com o próximo número livre (`06-prova.pdf`, `07-gabarito.pdf`). Extraia com `pdftotext -layout -enc UTF-8 <pdf> .cache/provas-medicina/<id>/<mesmo-nome>.txt`. Acrescente as URLs à lista `arquivos` do `meta.json`. Esses são os **únicos** arquivos novos permitidos fora do seu rascunho.
     - **Provas P** (baixadas à mão do PCI): não baixe nada. Registre "caderno de gerais ausente" no relatório e pule a prova.
     - Se nada for encontrado, não crie `questoes-gerais.json` e registre no relatório.
2. **Ache a chave de gabarito certa**: o mesmo cargo, o mesmo tipo de caderno e a versão definitiva (ou "oficial" pós-recursos), igual à usada na transcrição específica.
   - **Prova obrigatória:** as letras que você lê para os números específicos têm de bater com os `gabarito` do `questoes.json`. Se não baterem, a chave está errada.
   - Quando as gerais têm caderno e gabarito próprios, a prova é dupla: o gabarito das específicas do mesmo cargo bate com o `questoes.json`, e o documento oficial liga o caderno de gerais a esse cargo (ex.: "cargos 1 a 18"). Explique isso no relatório.
   - Tabelas de gabarito costumam sair embaralhadas no `.txt` (colunas misturadas entre cargos). Nesse caso, renderize a página do PDF e leia a imagem. **Nunca** deduza a letra pela "resposta certa"; o gabarito é sempre o oficial.
   - Grave o nome do arquivo usado em `prova.gabaritoArquivo`.
   - Se a banca alterou o gabarito, vale o novo. Questão anulada: `"gabarito": "ANULADA", "descarte": "anulada"`.
3. **Transcreva todas as demais questões.** Juntos, os dois arquivos cobrem do número 1 ao último, sem buracos.
4. **Rode o conferidor** e corrija até zerar os erros:
   `npx tsx scripts/provas-medicina/conferir-gerais.ts <id> [<id>…]`
   - Avisos de "pouco fiel ao caderno" exigem conferência. Se a página for escaneada e a transcrição veio do PNG, o aviso é esperado; diga isso no relatório.

## Transcrição fiel (regra principal)

- Enunciado, alternativas e textos **exatamente como impressos**: mesmas palavras, pontuação, aspas, maiúsculas, "[...]" e "(adaptado)".
- Corrija só falhas de extração: hifenização de fim de linha ("verifica-\ndas" → "verificadas"), quebras no meio da frase e ligaduras (`ﬁ` → `fi`).
- Tire a letra da alternativa: `"(A) Sujeito."` vira `"Sujeito."`. Mantenha a ordem original.
- Itens I, II, III e lacunas `( )` de V/F ficam no enunciado, um por linha (`\n`), como no exemplo P194.
- **Destaques.** O `.txt` perde negrito, sublinhado e itálico.
  - **Obrigatório:** sempre que o enunciado ou as alternativas falarem em termo "destacado", "sublinhado", "grifado", "em negrito" ou "em itálico", renderize a página, veja qual é o trecho e marque-o com `**trecho**` (exemplo: P194 questões 3, 5, 7 e 9). Sem descobrir o destaque, a questão é `ilegivel`.
  - **Opcional:** palavras de comando enfatizadas ("INCORRETA", "EXCETO", "à exceção de") podem levar `**` se você as viu na página renderizada.
  - **Não use** `**` em título de obra, estrangeirismo em itálico nem alternativa inteira em negrito.
- **Símbolos que somem na extração** (°, ², ³, √, frações empilhadas, setas, ≤, ≥): em questão com unidades, contas ou fórmulas, renderize a página e restaure o símbolo. Frações viram `22/43`. Fórmulas desenhadas viram uma linha legível (`IMC = massa(kg) ÷ [altura(m) · altura(m)]`). Tabela pequena pode ser escrita em linhas no enunciado.
- **Figura, gráfico, mapa, print de tela ou tabela que não cabe em texto:** `"descarte": "imagem"`, com `motivo`. Ainda assim, transcreva o enunciado e o gabarito.
  - Se a figura é só ilustrativa e o texto impresso basta para resolver, a questão fica, sem acrescentar descrição: o enunciado continua sendo só o texto impresso.
- Página escaneada: transcreva do PNG.

### Textos de apoio

- `textos` é **só para texto compartilhado** por duas ou mais questões. Citação, trecho ou frase que pertence a uma única questão fica no enunciado, como impressa, com a linha de autoria (P194 q21; F005 q1).
- Texto usado por várias questões (Português, inglês, um caso compartilhado) vai **uma vez** em `textos`:
  `{ "id": "T1", "titulo"?, "autoria"?, "fonte"?, "texto" }`. As questões apontam com `"textoId": "T1"`.
- **Não redigite textos longos.** Para todo texto de apoio com mais de ~400 caracteres, use `trechos` no lugar de `texto`. O script copia o trecho direto do caderno: é mais fiel e evita bloqueio da API ao reproduzir textos protegidos.
  1. Ache as linhas do texto no `NN-prova.txt` (números de linha da ferramenta Read). No layout em duas colunas, ache também a coluna de corte.
  2. Pré-visualize: `npx tsx scripts/provas-medicina/trechos.ts <id> <arquivo> <de> <ate> [colIni] [colFim] [--linhas]`. Exemplo: `npx tsx scripts/provas-medicina/trechos.ts C005 03-prova.txt 25 58 0 68` monta o texto da coluna esquerda das linhas 25–58.
  3. Grave no JSON: `"trechos": [{ "arquivo": "03-prova.txt", "de": 25, "ate": 58, "col": [0, 68] }]`. Use vários trechos para pular rodapé de página ou para seguir o texto na outra coluna ou página.
  4. Opcionais: `"quebras": "linhas"` preserva cada linha (texto com linhas numeradas citadas nas questões). `"substituir": [["bem- estar", "bem-estar"]]` faz correções pontuais de extração.
  - A linha de fonte ("Internet: <…> (com adaptações).") fica fora dos trechos, digitada em `fonte`.
  - Não repita o texto no seu relatório.
  - Página escaneada (sem texto no `.txt`): aí sim, digite o texto em `texto`.
- O texto final tem parágrafos separados por `\n\n`. Glossário ou notas de rodapé do texto ficam no fim do próprio texto.
- `titulo`: o título impresso, se houver. `autoria`: o autor ou veículo. `fonte`: a linha de referência ("Disponível em: … Acesso em: …", "(adaptado)"), como impressa.
- Se as questões citam **linhas** do texto ("linha 12", "l. 5"), preserve as quebras de linha originais (`\n`) e os números de linha impressos na margem, para que a referência funcione.
- Texto compartilhado curto (menos de 300 caracteres) também vai em `textos`: o emissor o junta ao enunciado de cada questão.
- Tirinha ou charge cuja compreensão depende do desenho: `descarte: imagem`.
- Certo/Errado (Cebraspe): cada item é uma questão (`"formato": "certo-errado"`, `"gabarito": "C"` ou `"E"`). O comando do bloco ("Julgue os itens a seguir…") vai no início do enunciado, seguido de `\n` e do item. Se o bloco tem texto, use `textoId`.

## Campos de cada questão

- `numero`, `formato` (`multipla` ou `certo-errado`), `enunciado`, `alternativas` (múltipla: 4 ou 5), `gabarito`.
- `temaId`: o tema **mais específico**. Lista: `npx tsx scripts/provas-medicina/listar-temas.ts --gerais`.
  - Questões de saúde, SUS, Lei 8.080 ou ética médica que apareçam nas seções gerais usam os temas médicos (`listar-temas.ts` sem argumento).
  - Legislação municipal (Lei Orgânica, estatuto do município): `srv-municipal`.
  - Norma própria do órgão ou entidade do concurso (lei orgânica do MP, regimento de tribunal, estatuto de estatal, resolução de agência reguladora) e estatuto de servidor de estado fora do Sul: `srv-orgao`.
  - Constituição Estadual: o tema de Direito Constitucional do assunto cobrado (ex.: `dc-administracao-publica`), com fundamento `Constituição do Estado de <UF>, art. N`.
  - História e geografia regionais (matéria "História e Geografia regionais"), sempre com a UF ou região no nome do tema:
    - Sul: `reg-pr-*`, `reg-sc-*`, `reg-rs-*`;
    - Norte: `reg-to-*` (Tocantins), `cg-amazonia-geografia` e `cg-amazonia-historia` (Amazônia e Rondônia);
    - qualquer UF: `reg-municipio` (Lei Orgânica, história e dados do município do edital).
    - Estado não listado acima: `?novo:reg-<uf>-<assunto>|<UF> · <Região>: <assunto>`, com o nome no mesmo padrão ("Nordeste · Bahia: história"). O coordenador cria.
  - Atualidades: `cg-*`. Ética, moral e filosofia: `cg-etica-filosofia`.
  - Se nenhum tema serve, use `"?novo:<id-sugerido>|<nome do tema>"` (ex.: `"?novo:cg-historia-brasil|História do Brasil"`). O coordenador cria o tema ou reclassifica.
- `dificuldade`: 1 = direta, 2 = aplica uma regra, 3 = combina regras ou tem pegadinha.
- `comentario` **próprio**, de 150 a 600 caracteres:
  - por que a correta está certa e, em uma frase, onde os distratores erram;
  - cite a regra gramatical, o artigo de lei ou a conta;
  - nunca copie comentário de cursinho ou site.
  - **Fatos locais e atualidades que você não consegue confirmar:** atribua ao gabarito ("pelo gabarito, a afirmativa I é verdadeira…"). Não invente dados.
  - **Gabarito discutível** (comum em Português): explique o raciocínio da banca e registre a outra leitura com honestidade, como na P194 questão 5.
- `fundamento`: **obrigatório** em questões de Direito Constitucional, Administrativo, Penal, Servidor, Ética no serviço público, Legislação Geral e SUS. Exemplos:
  - `CF/88, art. 37, II`, `Lei 8.112/1990, art. 20`;
  - `Lei Orgânica do Município de Gaspar, art. 12`, `Lei Complementar Estadual 95/1997 (ES), art. 20`, `Resolução ARPB 2/2010, art. 5º`;
  - se o artigo não estiver no enunciado nem for conhecido: `<norma> (dispositivo cobrado no enunciado)`;
  - questão de doutrina (atributos do ato, sistemas de governo): a base legal mais próxima (`CF/88, art. 76`) ou `Doutrina: <conceito>`.
- `verificar`: em toda questão de **conta** cuja resposta é **um único número**, uma expressão aritmética que dá o valor da alternativa correta. Omita quando a resposta é uma fração, uma faixa ("entre 3,9 e 4,5") ou um texto; nesse caso, mostre a conta no comentário. Use só números, `+ - * / ** ( ) %` e `Math.round/floor/ceil/sqrt/pow/abs/max/min`.
  - Exemplos: `"(1.2*1.1*0.95*0.9-1)*100"`, `"Math.round(1439471/210000000*10000)"`.
  - O conferidor compara o resultado com o número da alternativa gabaritada. Se não bater, revise a conta e o gabarito, nunca o contrário.
- `descarte` + `motivo` (a questão não entra no app, mas conta no catálogo):
  - `anulada`;
  - `imagem`;
  - `desatualizada`: o gabarito oficial ficou errado por mudança de lei, norma ou fato (lei revogada que a questão trata como vigente, "atual presidente…", reforma ortográfica). Explique em `motivo`. Questão que cita expressamente uma versão de software antiga continua válida.
  - `ilegivel`: o caderno não permite reconstruir a questão com segurança.

## Relatório final (sua resposta)

Para cada prova:
- gabarito usado e como foi provado;
- quantas questões transcreveu e por matéria;
- descartes por motivo;
- temas `?novo` sugeridos;
- dúvidas de gabarito ou de fidelidade;
- avisos do conferidor que restaram, com a justificativa.

Seja breve.
