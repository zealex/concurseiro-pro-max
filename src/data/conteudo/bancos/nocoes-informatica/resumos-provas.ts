import type { ResumoTema } from '../../../types';

/** Resumos das provas reais (matéria geral): temas novos e bloco "Como cai nas provas". */
export const RESUMOS_PROVA: ResumoTema[] = [
  /* ---------------------------------------------------------------- */
  {
    temaId: 'inf-banco-dados',
    titulo: 'Banco de dados: conceitos e modelagem',
    resumo:
      'A banca cobra o conceito de banco de dados e a modelagem básica: tabelas, chave primária, chave estrangeira, relacionamentos e a regra de não repetir dados. Nas provas analisadas o tema aparece pouco, mas é cobrado de forma conceitual, e um erro de lado do relacionamento basta para errar o item.',
    blocos: [
      {
        tipo: 'texto',
        texto:
          'Um **banco de dados** é uma coleção organizada de informações, armazenada para ser consultada, atualizada e relacionada. Um bom projeto dá acesso a informações **atualizadas e precisas** e evita **dados repetidos**, porque a repetição **desperdiça espaço** e aumenta a chance de **erros e inconsistências**.\n\n' +
          'Cada assunto vira uma **tabela** (por exemplo, Clientes ou Pedidos), organizada em **linhas** (registros) e **colunas** (campos), em formato parecido com o de uma planilha. Cada tabela deve ter uma **chave primária**: a coluna que identifica **de forma única** cada linha. A chave primária **não aceita valores duplicados**.\n\n' +
          'Para ligar tabelas, usa-se a **chave estrangeira**, que é a chave primária de outra tabela, referenciada na tabela atual. Assim, a modelagem registra cada relação entre os assuntos sem repetir os dados de um lado no outro.',
      },
      {
        tipo: 'tabela',
        tabela: {
          titulo: 'Conceitos de modelagem (Microsoft Support, Database design basics)',
          colunas: ['Conceito', 'Regra', 'Exemplo', 'Pegadinha'],
          linhas: [
            ['Chave primária', 'Identifica cada linha de forma única', 'Código do cliente na tabela Clientes', 'Não aceita valores duplicados'],
            ['Chave estrangeira', 'É a chave primária de outra tabela, referenciada aqui', 'Código do cliente na tabela Pedidos', 'Aponta para outra tabela; não é a chave da própria tabela'],
            ['Um para muitos', 'A chave primária do lado “um” é copiada para o lado “muitos”', 'Um cliente, vários pedidos', 'A chave estrangeira fica no lado “muitos”'],
            ['Muitos para muitos', 'Exige uma terceira tabela (de junção), que vira duas relações um para muitos', 'Alunos e disciplinas, por meio de uma tabela de matrícula', 'Sem a tabela de junção, o modelo não está correto'],
          ],
        },
      },
      {
        tipo: 'lista',
        itens: [
          '**Dados repetidos** são desaconselhados: desperdiçam espaço e geram erros e inconsistências.',
          '**Um assunto, uma tabela**: produtos, pedidos e clientes ficam em tabelas separadas, ligadas por chaves.',
          '**Chave primária** serve para identificar, não para guardar informação: o número do pedido identifica a linha, mesmo que o valor do pedido mude.',
        ],
      },
      {
        tipo: 'exemplo',
        titulo: 'Estilo banca (informática)',
        enunciado:
          'Item: “Para representar um relacionamento um para muitos entre Clientes (lado um) e Pedidos (lado muitos), a chave primária de Clientes é copiada para Pedidos, onde passa a ser chave estrangeira.”',
        resolucao:
          '**Certo.** A regra é copiar a chave primária do lado “um” para o lado “muitos”, onde ela vira chave estrangeira. Colocar a chave do lado errado produz o modelo errado, e é isso que a banca testa.',
      },
      {
        tipo: 'exemplo',
        titulo: 'Estilo banca (informática)',
        enunciado:
          'Item: “Em um banco de dados, a repetição de dados é recomendada, pois facilita a consulta e não gera inconsistências.”',
        resolucao:
          '**Errado.** A repetição desperdiça espaço e aumenta a probabilidade de erros e inconsistências. O bom projeto evita dados repetidos.',
      },
      {
        tipo: 'atencao',
        texto:
          '**Chave primária não aceita repetição; chave estrangeira aponta para outra tabela.** Na relação um para muitos, a chave vai para o lado **muitos**, e não para o lado **um**. Na relação muitos para muitos, a **tabela de junção** é obrigatória. Não confunda a chave primária, que identifica a linha, com a chave estrangeira, que referencia outra tabela.',
      },
    ],
    fontes: [
      'Microsoft Support — Database design basics (Access, em inglês): https://support.microsoft.com/en-us/office/database-design-basics-eb2159cf-1e30-401a-8084-bd4f9c9ca1f5',
    ],
    atualizadoEm: '2026-12-11',
  },
];
