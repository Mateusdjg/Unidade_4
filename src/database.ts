import Database from 'better-sqlite3';
// O arquivo escola.db será criado na raiz do projeto,
// caso ainda não exista.
const db = new Database('biblioteca.db');
db.exec(`
CREATE TABLE IF NOT EXISTS livro (
id INTEGER PRIMARY KEY AUTOINCREMENT,
titulo TEXT NOT NULL,
autor TEXT NOT NULL,
ano_publicacao 
);
`);
console.log('Banco de dados conectado e tabela verificada!');
export default db;