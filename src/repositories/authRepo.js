const pool = require('../config/db');

async function register({ id, name, email, password_hash }) {
  const sql = `
    INSERT INTO users (id, name, email, password_hash)
    VALUES (?, ?, ?, ?)`;
  await pool.query(sql, [id, name, email, password_hash]);
  return { id, name, email };
}

async function findUserByEmail(email){
    const sql = `SELECT id,name,email,password_hash,created_at FROM users WHERE email = ?`;
    const [row] = await pool.query(sql,[email]);
    return row[0];
}

async function findUserById(id){
    const sql = `SELECT id,name,email,created_at FROM users WHERE id = ?`;
    const [row] = await pool.query(sql,[id]);
    return row[0];
}
module.exports = {register,findUserByEmail,findUserById};
