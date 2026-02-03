import { pool } from '../config/db.js';

export const getAll = () => pool.query('SELECT * FROM vendedor ORDER BY id');

export const create = (data) =>
  pool.query(
    'INSERT INTO vendedor(nombre, email, telefono) VALUES($1,$2,$3)',
    [data.nombre, data.email, data.telefono]
  );
  
export const editar = (id, { nombre, email, telefono }) => {
  return pool.query(
    'UPDATE vendedor SET nombre=$1, email=$2 WHERE id=$3',
    [nombre, email, id]
  );
};

export const eliminar = (id) => {
  return pool.query(
    'DELETE FROM vendedor WHERE id=$1',
    [id]
  );
};