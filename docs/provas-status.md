# Provas reais: status e pendências

Situação em **dez./2026**. O catálogo das provas analisadas fica em [`provas-medicina-catalogo.md`](provas-medicina-catalogo.md) (gerado pelo emissor). As regras de conteúdo estão em [`guia-de-conteudo.md`](guia-de-conteudo.md) §4.6.

## Números

Validados com `npm run conteudo:validar` (0 erros; 44 avisos de cobertura).

| Escopo | Questões | Flashcards | Textos-base |
|---|---|---|---|
| Matérias médicas (24 bancos) | 5.344 de prova | 1.741 | — |
| Matérias gerais (14 bancos, total do validador) | 5.255 de prova | ver `validar` | 178 (português) |

Nota: o catálogo da rodada 3 registra 3.835 questões gerais publicadas, de 4.879 transcritas (commit `a8fc8e8`). A soma do validador por banco é maior, porque inclui questões de prova que já estavam nos bancos gerais antes desta rodada. A origem exata dessa diferença ainda não foi conferida.

## Resumos e flashcards complementares (dez./2026)

- **Resumos novos** para temas que só existiam nas provas (62 no total, em 10 bancos). Ficam em `resumos-provas.ts` de cada banco.
- **Bloco "Como cai nas provas"** nos resumos existentes e nos novos com pelo menos 3 questões de prova. Ficam como último bloco de tipo `atencao`.
- **Flashcards complementares** em `flashcards-provas.ts`, com ids que seguem a numeração do tema.

## Pendências de conteúdo (decisões do usuário)

1. **Textos protegidos.** Entram literais em `textos-prova.ts`, com autoria e fonte do caderno. Há risco de direito autoral em:
   - P037 q8–9 ("Canção da América");
   - P075 T1 e T2 (crônicas, caderno escaneado);
   - P158 q8 ("Imagine", estrofe);
   - P108 ("Chão de Giz", Zé Ramalho);
   - P118 (poema de Corsaletti);
   - P124 ("Angélica", Chico Buarque);
   - P029 q2 (poema de Drummond);
   - P138 T1 (conto de Cortázar, digitado do PNG);
   - P113 q4 (trecho de "Telefone mudo", na alternativa D).

   Decisão pendente: ocultar essas questões ou manter.
2. **Gabarito contestado.** Cerca de 40 questões estão ocultas como `gabarito-contestado`. Falta revisar uma a uma, para decidir quais voltam (com nota de gabarito discutível) e quais ficam ocultas.
3. **Lacunas de transcrição:**
   - P147 (criminalística, q31–40) e P148 (criminalística, q41–55): fora do escopo das gerais, não transcritas;
   - P024 q25–26 (estatutos, legislação geral);
   - P074 (banca e ano não identificados);
   - P091, P102, P115, P181: sem caderno de gerais;
   - P070 (Cuiabá) e P174 (Recife): sem gabarito definitivo.
4. **P092 q23–25**: estão como `fora-do-escopo`, mas são questões de língua estrangeira, que estão no escopo. Reclassificar ou transcrever.
5. **Temas sem questões de prova suficientes.** Ficam com menos de 4 questões no validador: alguns temas de Constitucional, Penal, Legislação e Regionais. A cobertura vai crescer só com novas provas ou autorais.

## Pontos a conferir antes de publicar (fatos)

Revisão de fatos feita em dez./2026 com fontes oficiais. Ficaram para conferência manual:

- **Constitucional:** art. 144 conforme a EC 142/2026 (estrutura conferida no texto do Planalto; a numeração dos §§ 5º-A, 8º-A e 8º-B deve ser conferida no texto integral). Art. 28 do CPP (ADI 6298): estado atual não confirmado. Art. 223, § 5º, não usado.
- **Legislação geral:** blocos "Como cai" de Maria da Penha, Igualdade Racial, LBI e CADH (art. 11) não conferidos na fonte. Percentuais de tarifa de esgoto e Decreto 18.251/1994 (Compesa): não lidos. Interdição (CPC 753) e Decreto 11.200/2022: não usados.
- **Servidor e Administrativo:** Tema 940 confirmado só no ponto da ação de regresso; Súmula 635 por fontes secundárias. Contagens nas citações "analisadas" não foram verificadas. Departamentalização tem fonte genérica.
- **Regionais e Conhecimentos gerais:** PDFs do IBGE de Teresina e Vila Bela ilegíveis para a ferramenta (mantidos com a fonte). Ilha do Bananal segue "apontada como", sem página oficial. Nenhuma data de conferência foi escrita nos cartões de Atualidades.
- **Matemática:** IEZZI v. 4 confirmado por ficha de biblioteca (não pela edição). A questão `mat-equacoes-f08` foi corrigida (enunciado e resposta). Restam 92 questões de prova sem `verificar()` em temas de cálculo, a checar: o validador não as aponta como erro, mas o guia exige verificação nas contas.
- **Português:** os blocos de `lp-vicios-linguagem` e `lp-funcoes-linguagem` seguem as regras da gramática citada no banco, sem consulta direta ao livro.

## Fora desta rodada

- Temas `sus-*` sem resumo nem flashcards (`sus-historia`, `sus-sistemas-informacao`, `sus-determinantes-sociais`, `sus-vigilancia-sanitaria`): são do banco médico `sus`, e a rodada de gerais não os trata.
- Limpeza de arquivos temporários de subagentes, que aguardam confirmação do usuário.
