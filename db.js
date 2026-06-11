const knex = require('knex');

// Usamos sqlite3 para simular o banco de dados localmente
// sem a necessidade do professor instalar o MySQL.
// O arquivo database.sqlite será criado na mesma pasta.
const db = knex({
  client: 'sqlite3',
  connection: {
    filename: './database.sqlite'
  },
  useNullAsDefault: true // Necessário para SQLite no Knex
});

// Inicialização da tabela e dados de exemplo
async function inicializarBanco() {
  try {
    const tableExists = await db.schema.hasTable('livros');
    if (!tableExists) {
      console.log('Tabela "livros" não encontrada. Criando...');
      await db.schema.createTable('livros', (table) => {
        table.increments('id').primary(); // 1
        table.string('titulo').notNullable(); // 2
        table.string('autor').notNullable(); // 3
        table.string('genero').notNullable(); // 4
        table.integer('ano_publicacao').notNullable(); // 5
      });

      console.log('Inserindo 10 registros iniciais...');
      await db('livros').insert([
        { titulo: '1984', autor: 'George Orwell', genero: 'Ficção Científica', ano_publicacao: 1949 },
        { titulo: 'Dom Quixote', autor: 'Miguel de Cervantes', genero: 'Romance', ano_publicacao: 1605 },
        { titulo: 'O Senhor dos Anéis', autor: 'J.R.R. Tolkien', genero: 'Fantasia', ano_publicacao: 1954 },
        { titulo: 'A Revolução dos Bichos', autor: 'George Orwell', genero: 'Fábula', ano_publicacao: 1945 },
        { titulo: 'O Pequeno Príncipe', autor: 'Antoine de Saint-Exupéry', genero: 'Infantil', ano_publicacao: 1943 },
        { titulo: 'Harry Potter e a Pedra Filosofal', autor: 'J.K. Rowling', genero: 'Fantasia', ano_publicacao: 1997 },
        { titulo: 'Cem Anos de Solidão', autor: 'Gabriel García Márquez', genero: 'Realismo Mágico', ano_publicacao: 1967 },
        { titulo: 'A Menina que Roubava Livros', autor: 'Markus Zusak', genero: 'Ficção Histórica', ano_publicacao: 2005 },
        { titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', genero: 'Romance', ano_publicacao: 1881 },
        { titulo: 'O Hobbit', autor: 'J.R.R. Tolkien', genero: 'Fantasia', ano_publicacao: 1937 }
      ]);
      console.log('Banco de dados simulado (SQLite) inicializado com sucesso!');
    } else {
      console.log('Banco de dados já estava inicializado.');
    }
  } catch (err) {
    console.error('Erro ao inicializar o banco:', err);
  }
}

inicializarBanco();

module.exports = db;
