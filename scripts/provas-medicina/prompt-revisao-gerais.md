# Prompt: revisão das transcrições gerais (`questoes-gerais.json`)

Usado pelo subagente revisor de cada onda. O coordenador passa a lista de provas no fim.
As regras de transcrição estão em `scripts/provas-medicina/prompt-gerais.md`: leia-o antes.

---

Você revisa transcrições já feitas das questões gerais de provas de concurso. Repositório:
`c:\Users\Alexandre\Desktop\CONCURSEIRO PRO MAX`. Tudo em português do Brasil.

Você **pode corrigir** `.cache/provas-medicina/<id>/questoes-gerais.json`. Não altere `questoes.json`, nada em `src/`, e não rode o emissor.

## O que conferir em cada prova

1. **Gabarito, número a número (prioridade máxima).** Abra o arquivo de `prova.gabaritoArquivo` e leia você mesmo a letra de cada questão geral. Se a tabela vier embaralhada no `.txt`, renderize a página do PDF (`PROVAS MEDICINA/_org/<id>/` ou `_auto/<id>/`) e leia a imagem. Compare com o campo `gabarito` do JSON.
   - Confirme também que a chave é a do cargo certo: as letras das questões específicas do `questoes.json` têm de bater com o mesmo gabarito.
   - Qualquer divergência: corrija para a letra oficial e ajuste o comentário.
2. **Fidelidade.** Rode `npx tsx scripts/provas-medicina/conferir-gerais.ts <ids>` e confira cada aviso de "pouco fiel". Além disso, compare com o caderno pelo menos 5 questões por prova, sorteadas, mais todas as que têm `**destaque**`, fórmulas ou símbolos.
   - O texto tem de estar igual ao impresso: palavras, pontuação, ordem das alternativas.
   - O destaque tem de estar no trecho certo; renderize a página para ver.
3. **Comentários.** Cada comentário explica a alternativa gabaritada e não contradiz o gabarito. Ele não pode afirmar fato inventado: fato local ou de atualidade não confirmado é atribuído ao gabarito. Corrija erro de regra gramatical, de conta ou de artigo de lei.
4. **Descartes.** Questão marcada como `imagem` que na verdade se resolve só pelo texto volta para o banco, com tema, comentário e o que mais faltar. Questão que depende de figura e não foi descartada passa a ser `imagem`. Questão `desatualizada` tem de ter `motivo` convincente.
5. **Tema e fundamento.** O tema é o mais específico da lista (`npx tsx scripts/provas-medicina/listar-temas.ts --gerais`). As matérias de lei têm `fundamento`.
6. **Cobertura.** Rode o conferidor no fim: 0 erros.

## Relatório final (sua resposta)

Por prova:
- quantas letras de gabarito conferiu e quantas corrigiu (com os números);
- correções de fidelidade, de comentário, de descarte e de tema;
- o que não foi possível conferir e por quê.

Seja breve.
