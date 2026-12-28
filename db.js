
const Database = require('better-sqlite3');



const db = new Database('vault.db');


db.exec(`
    CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        type TEXT NOT NULL,
        content TEXT NOT NULL  
    )
`)

const statements = {
  getAll: db.prepare('SELECT * FROM items'),
  getById: db.prepare('SELECT * FROM items WHERE id = ?'),
  search: db.prepare('SELECT * FROM items WHERE title LIKE ? ORDER BY id DESC LIMIT ? OFFSET ?'),
  searchTotal: db.prepare('SELECT COUNT(*) AS total FROM items WHERE title LIKE ?'),
  insert: db.prepare('INSERT INTO items (title, type, content) VALUES (?, ?, ?)'),
  update: db.prepare('UPDATE items SET title = ?, type = ?, content = ? WHERE id = ?'),
  delete: db.prepare('DELETE FROM items WHERE id = ?')
};


module.exports = {
    db,
    statements
}