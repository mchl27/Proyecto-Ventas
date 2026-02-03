import * as Producto from '../models/producto.model.js';

// GET
export const listar = async (req, res) => {
  try {
    const result = await Producto.getAll();
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST
export const crear = async (req, res) => {
  try {
    await Producto.create(req.body);
    res.status(201).json({ message: 'Producto creado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT
export const editar = async (req, res) => {
  try {
    const { id } = req.params;
    await Producto.update(id, req.body); // <-- cambiar editar por update
    res.status(200).json({ message: 'Producto editado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE
export const eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    await Producto.remove(id); // <-- cambiar eliminar por remove
    res.status(200).json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
