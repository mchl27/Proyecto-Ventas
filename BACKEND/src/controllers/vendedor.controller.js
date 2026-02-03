import * as Vendedor from '../models/vendedor.model.js';

export const listar = async (req, res) => {
  try {
    const result = await Vendedor.getAll();
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const crear = async (req, res) => {
  try {
    await Vendedor.create(req.body);
    res.status(201).json({ message: 'Vendedor creado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const editar = async (req, res) => {
  try {
    const { id } = req.params;
    await Vendedor.editar(id, req.body);
    res.status(200).json({ message: 'Vendedor editado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    await Vendedor.eliminar(id);
    res.status(200).json({ message: 'Vendedor eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
