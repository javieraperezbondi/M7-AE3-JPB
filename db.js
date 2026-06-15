const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_DATABASE,
});
const createActor = async (name, birthdate, nationality) => {

  const query = `
    INSERT INTO actors (name, birthdate, nationality)
    VALUES ($1, $2, $3)
    RETURNING *;
  `;

  const values = [name, birthdate, nationality];

  const result = await pool.query(query, values);

  return result.rows[0];
};
const updateActor = async (id, birthdate) => {

  const query = `
    UPDATE actors
    SET birthdate = $1
    WHERE id = $2
    RETURNING *;
  `;

  const values = [birthdate, id];

  const result = await pool.query(query, values);

  return result.rows[0];
};
const deleteActor = async (id) => {

  const query = `
    DELETE FROM actors
    WHERE id = $1
    RETURNING *;
  `;

  const result = await pool.query(query, [id]);

  return result.rows[0];
};

module.exports = {
  pool,
  createActor,
  updateActor,
  deleteActor
};