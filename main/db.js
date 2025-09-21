const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const { ipcMain } = require('electron');

const dbPath = path.join(__dirname, 'todo.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS todos (
    id TEXT PRIMARY KEY,
    text TEXT,
    completed INTEGER,
    date TEXT
  )`);
});

ipcMain.handle('getTodos', async () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM todos', (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
});

ipcMain.handle('addTodo', async (event, todo) => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO todos (id, text, completed, date) VALUES (?, ?, ?, ?)',
      [todo.id, todo.text, todo.completed ? 1 : 0, todo.date],
      err => {
        if (err) reject(err);
        else resolve(true);
      }
    );
  });
});

ipcMain.handle('updateTodo', async (event, todo) => {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE todos SET text = ?, completed = ?, date = ? WHERE id = ?',
      [todo.text, todo.completed ? 1 : 0, todo.date, todo.id],
      err => {
        if (err) reject(err);
        else resolve(true);
      }
    );
  });
});

ipcMain.handle('removeTodo', async (event, id) => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM todos WHERE id = ?', [id], err => {
      if (err) reject(err);
      else resolve(true);
    });
  });
});

module.exports = db;
