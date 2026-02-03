import { pool } from '../config/db.js';

export const getAll = () => {
  return pool.query('SELECT * FROM producto ORDER BY id');
};

export const getById = (id) => {
  return pool.query('SELECT * FROM producto WHERE id = $1', [id]);
};

export const create = ({ nombre, precio, stock }) => {
  return pool.query(
    'INSERT INTO producto(nombre, precio, stock) VALUES($1, $2, $3)',
    [nombre, precio, stock]
  );
};

export const update = (id, { nombre, precio, stock }) => {
  return pool.query(
    'UPDATE producto SET nombre=$1, precio=$2, stock=$3 WHERE id=$4',
    [nombre, precio, stock, id]
  );
};

export const remove = (id) => {
  return pool.query('DELETE FROM producto WHERE id=$1', [id]);
};
