import Database from 'better-sqlite3';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

async function main() {
  const terminal = createInterface({ input, output });

  const db = new Database('biblioteca.db');
  db.exec(`
    CREATE TABLE IF NOT EXISTS livros (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      autor TEXT NOT NULL,
      ano_publicacao INTEGER NOT NULL CHECK (ano_publicacao > 0),
      quantidade INTEGER NOT NULL CHECK (quantidade >= 0),
      UNIQUE(titulo, autor)
    );
  `);

  try {
    const inserir = db.prepare(`
      INSERT INTO livros (titulo, autor, ano_publicacao, quantidade)
      VALUES (?, ?, ?, ?)
    `);

    for (let i = 1; i <= 3; i++) {
      console.log(`\n--- Cadastro de livros ${i} de 3 ---`);
      const titulo = (await terminal.question('Título: ')).trim();
      const autor = (await terminal.question('Autor: ')).trim();
      const anoTXT = (await terminal.question('Ano publicação: ')).trim();
      const quantidadeTXT = (await terminal.question('Quantidade: ')).trim();

      const anoPublicacao = Number(anoTXT);
      const quantidade = Number(quantidadeTXT);

      if (!titulo || !autor) {
        console.log('Erro: título ou autor não podem ficar vazio.');
        continue;
      }

      if (!Number.isInteger(anoPublicacao) || anoPublicacao <= 0) {
        console.log('Erro: ano de publicação deve ser um número inteiro e positivo.');
        continue;
      }

      if (!Number.isInteger(quantidade) || quantidade < 0) {
        console.log('Erro: quantidade deve ser um número inteiro maior ou igual a zero.');
        continue;
      }

      try {
        inserir.run(titulo, autor, anoPublicacao, quantidade);
        console.log('Livro cadastrado com sucesso!');
      } catch {
        console.log('Erro ao cadastrar: já existe um livro com esse mesmo título e autor.');
      }
    }

    const livros = db.prepare('SELECT * FROM livros ORDER BY titulo').all();
    console.log('\nTodos os livros cadastrados (ordenados por título):');
    console.table(livros);
  } finally {
    terminal.close();
    db.close();
  }
}

main().catch((erro) => {
  console.error('Ocorreu um erro inesperado:', erro);
});