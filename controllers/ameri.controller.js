import Ameri from "../models/ameri.model.js";
import mongoose from "mongoose";

export const getAllAmeri = async (req, res) => {
  console.log("👕 Obtener toda la ropa Ameri");
  try {
    const productos = await Ameri.find({}, { __v: 0 });
    if (productos.length === 0) {
      return res.status(404).json({ msg: "No hay ropa registrada" });
    }
    return res.status(200).json({ producciones: productos });
  } catch {
    return res.status(500).json({ msg: "Error GET" });
  }
};

export const postAmeri = async (req, res) => {
  console.log("➕ Agregar prenda Ameri");
  const body = req.body;
  const nueva = new Ameri(body);
  try {
    const err = nueva.validateSync();
    if (err) {
      const errores = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ errores });
    }
    await nueva.save();
    return res.status(201).json({ msg: "Prenda agregada", produccion: nueva });
  } catch {
    return res.status(500).json({ msg: "Error POST" });
  }
};

export const putAmeri = async (req, res) => {
  console.log("✏️ Actualizar prenda");
  const id = req.params.id;
  const body = req.body;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "ID inválido" });
    }
    const prod = await Ameri.findByIdAndUpdate(id, body, { new: true, runValidators: true });
    if (!prod) return res.status(404).json({ msg: "No existe" });
    return res.status(200).json({ msg: "Actualizado", produccion: prod });
  } catch {
    return res.status(500).json({ msg: "Error PUT" });
  }
};

export const deleteAmeri = async (req, res) => {
  console.log("🗑️ Eliminar prenda");
  const id = req.params.id;
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "ID inválido" });
    }
    const prod = await Ameri.findByIdAndDelete(id);
    if (!prod) return res.status(404).json({ msg: "No existe" });
    return res.status(200).json({ msg: "Eliminado", produccion: prod });
  } catch {
    return res.status(500).json({ msg: "Error DELETE" });
  }
};
