const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'ucu_lost_found'
});

const emailToTest = 'test123@gmail.com';
const passwordYouType = '12345678'; // <-- change this to what you type at Login

db.query('SELECT * FROM users WHERE email = ?', [emailToTest], async (err, res) => {
  if (err) { console.log(err); return; }
  if (res.length === 0) { console.log('USER NOT FOUND'); return; }
  const user = res[0];
  console.log('Found user:', user.email);
  console.log('Stored hash:', user.password);
  const ok = await bcrypt.compare(passwordYouType, user.password);
  console.log('Does "12345678" match? ->', ok);
  db.end();
});
