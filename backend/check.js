const mysql = require('mysql2');
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'ucu_lost_found'
});

db.query('DESCRIBE users', (err, res) => {
  if (err) { console.log('ERROR:', err.message); return; }
  console.log('--- USERS TABLE ---');
  console.log(res);
  db.query('SELECT email, LENGTH(password) as len FROM users', (err2, res2) => {
    console.log('--- USERS + PASSWORD LENGTH ---');
    console.log(res2);
    db.query('ALTER TABLE users MODIFY password VARCHAR(255)', (err3) => {
      if (err3) console.log('ALTER ERROR:', err3.message);
      else console.log('FIXED! password column is now VARCHAR(255)');
      db.end();
    });
  });
});