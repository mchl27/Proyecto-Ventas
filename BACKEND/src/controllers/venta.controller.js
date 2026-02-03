import * as Venta from '../models/venta.model.js';

export const listar = async (req, res) => {
  try {
    const result = await Venta.getAll();
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const crear = async (req, res) => {
  try {
    await Venta.create(req.body);
    res.status(201).json({ message: 'Venta registrada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const editar = async (req, res) => {
  try {
    const { id } = req.params;
    await Venta.editar(id, req.body);
    res.status(200).json({ message: 'Venta actualizada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const eliminar = async (req, res) => {
  try {
    const { id } = req.params;
    await Venta.eliminar(id);
    res.status(200).json({ message: 'Venta eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
