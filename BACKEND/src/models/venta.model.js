import { pool } from '../config/db.js';

export const getAll = () => {
  return pool.query(`
    SELECT 
      v.id,
      p.nombre AS producto,
      ven.nombre AS vendedor,
      v.cantidad,
      v.fecha
    FROM venta v
    JOIN producto p ON v.producto_id = p.id
    JOIN vendedor ven ON v.vendedor_id = ven.id
    ORDER BY v.id
  `);
};

export const create = async (data) => {
  const producto = await pool.query('SELECT precio FROM producto WHERE id=$1', [data.producto_id]);
  const precio = producto.rows[0].precio;
  const total = data.cantidad * precio;

  return pool.query(
    'INSERT INTO venta (producto_id, vendedor_id, cantidad, total) VALUES ($1,$2,$3,$4)',
    [data.producto_id, data.vendedor_id, data.cantidad, total]
  );
};

export const editar = (id, { producto_id, vendedor_id, cantidad }) => {
  return pool.query(
    'UPDATE venta SET producto_id=$1, vendedor_id=$2, cantidad=$3 WHERE id=$4',
    [producto_id, vendedor_id, cantidad, id]
  );
};

export const eliminar = (id) => {
  return pool.query(
    'DELETE FROM venta WHERE id=$1',
    [id]
  );
};
