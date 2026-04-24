import {
  createSuscripcionRepo,
  deleteSuscripcionRepo,
  getSuscripcionById,
  listSuscripciones,
  updateSuscripcionRepo,
} from "../repos/suscripciones.repo.js";
import { createSuscripcion, updateSuscripcion } from "../models/suscripcion.model.js";

const frecuencias = ["mensual", "trimestral", "semestral", "anual"];

function validateSuscripcionInput(payload, { partial = false } = {}) {
  const errors = [];

  if (!partial || payload.usuarioId !== undefined) {
    if (typeof payload.usuarioId !== "string" || payload.usuarioId.trim().length === 0) {
      errors.push("usuarioId es obligatorio");
    }
  }

  if (!partial || payload.nombre !== undefined) {
    if (typeof payload.nombre !== "string" || payload.nombre.trim().length === 0) {
      errors.push("nombre es obligatorio");
    }
  }

  if (!partial || payload.monto !== undefined) {
    if (typeof payload.monto !== "number" || payload.monto <= 0) {
      errors.push("monto debe ser mayor a 0");
    }
  }

  if (!partial || payload.frecuencia !== undefined) {
    if (payload.frecuencia !== undefined && !frecuencias.includes(payload.frecuencia)) {
      errors.push("frecuencia invalida");
    }
  }

  if (!partial || payload.proximoCobro !== undefined) {
    if (payload.proximoCobro !== undefined && String(payload.proximoCobro).trim().length === 0) {
      errors.push("proximoCobro es obligatorio");
    }
  }

  if (payload.recordatorioDiasAntes !== undefined) {
    if (!Number.isInteger(payload.recordatorioDiasAntes) || payload.recordatorioDiasAntes < 0) {
      errors.push("recordatorioDiasAntes invalido");
    }
  }

  return errors;
}

export async function listSuscripcionesService() {
  return listSuscripciones();
}

export async function getSuscripcionService(id) {
  return getSuscripcionById(id);
}

export async function createSuscripcionService(payload) {
  const errors = validateSuscripcionInput(payload, { partial: false });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const suscripcion = createSuscripcion(payload);
  return createSuscripcionRepo(suscripcion);
}

export async function updateSuscripcionService(id, payload) {
  const existing = await getSuscripcionById(id);
  if (!existing) {
    return null;
  }

  const errors = validateSuscripcionInput(payload, { partial: true });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const updated = updateSuscripcion(existing, payload);
  return updateSuscripcionRepo(id, updated);
}

export async function deleteSuscripcionService(id) {
  return deleteSuscripcionRepo(id);
}
