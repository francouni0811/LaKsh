import {
  createCategoriaRepo,
  deleteCategoriaRepo,
  getCategoriaById,
  listCategorias,
  updateCategoriaRepo,
} from "../repos/categorias.repo.js";
import { createCategoria, updateCategoria } from "../models/categoria.model.js";

const tiposCategoria = ["gasto", "ingreso"];

function validateCategoriaInput(payload, { partial = false } = {}) {
  const errors = [];

  if (!partial || payload.nombre !== undefined) {
    if (typeof payload.nombre !== "string" || payload.nombre.trim().length === 0) {
      errors.push("nombre es obligatorio");
    }
  }

  if (!partial || payload.tipo !== undefined) {
    if (payload.tipo !== undefined && !tiposCategoria.includes(payload.tipo)) {
      errors.push("tipo invalido");
    }
  }

  if (payload.usuarioId !== undefined && payload.usuarioId !== null) {
    if (typeof payload.usuarioId !== "string" || payload.usuarioId.trim().length === 0) {
      errors.push("usuarioId invalido");
    }
  }

  return errors;
}

export async function listCategoriasService() {
  return listCategorias();
}

export async function getCategoriaService(id) {
  return getCategoriaById(id);
}

export async function createCategoriaService(payload) {
  const errors = validateCategoriaInput(payload, { partial: false });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const categoria = createCategoria(payload);
  return createCategoriaRepo(categoria);
}

export async function updateCategoriaService(id, payload) {
  const existing = await getCategoriaById(id);
  if (!existing) {
    return null;
  }

  const errors = validateCategoriaInput(payload, { partial: true });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const updated = updateCategoria(existing, payload);
  return updateCategoriaRepo(id, updated);
}

export async function deleteCategoriaService(id) {
  return deleteCategoriaRepo(id);
}
