const bcrypt = require('bcryptjs');
const db = require('./db'); // if your db file is called db.js
// If your db file is inside server.js, tell me - I will adjust

async function createAdmin() {
  const email = 'admin@ucu.ac.ug';
  const password = 'Admin123';
  const name = 'Admin';

  const hashed = await bcrypt.hash(password, 10);

  const sql = `INSERT INTO users (name, email, password, role) 
               VALUES (?, ?, ?, 'admin') 
               ON DUPLICATE KEY UPDATE password=?, role='admin'`;

  db.query(sql, [name, email, hashed, hashed], (err, result) => {
    if (err) {
      console.log('ERROR:', err);
      // If error says "Unknown column role" - we need to add role column first
      return;
    }
    console.log('✅ ADMIN CREATED!');
    console.log('Email:', email);
    console.log('Password:', password);
    process.exit();
  });
}
createAdmin();