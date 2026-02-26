const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "lilie",
  database: "mini_messageboard",
  password: process.env.DATABASE_PASSWORD,
  port: 5432,
});

async function getMessages() {
  const { rows } = await pool.query("SELECT * FROM messages ORDER BY added DESC");
  return rows;
}

async function addMessage(text, username) {
  await pool.query(
    "INSERT INTO messages (text, username) VALUES ($1, $2)",
    [text, username]
  );
}

async function getMessageById(id) {
  const { rows } = await pool.query("SELECT * FROM messages WHERE id = $1", [id]);
  return rows[0];
}

module.exports = { getMessages, addMessage, getMessageById };
