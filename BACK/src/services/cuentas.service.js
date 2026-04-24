import {
  createCuentaRepo,
  deleteCuentaRepo,
  getCuentaById,
  listCuentas,
  updateCuentaRepo,
} from "../repos/cuentas.repo.js";
import { createCuenta, updateCuenta } from "../models/cuenta.model.js";

const tiposCuenta = ["personal", "trabajo", "viaje", "ahorro", "grupo", "otro"];

function validateCuentaInput(payload, { partial = false } = {}) {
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

  if (!partial || payload.tipo !== undefined) {
    if (payload.tipo !== undefined && !tiposCuenta.includes(payload.tipo)) {
      errors.push("tipo invalido");
    }
  }

  return errors;
}

export async function listCuentasService() {
  return listCuentas();
}

export async function getCuentaService(id) {
  return getCuentaById(id);
}

export async function createCuentaService(payload) {
  const errors = validateCuentaInput(payload, { partial: false });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const cuenta = createCuenta(payload);
  return createCuentaRepo(cuenta);
}

export async function updateCuentaService(id, payload) {
  const existing = await getCuentaById(id);
  if (!existing) {
    return null;
  }

  const errors = validateCuentaInput(payload, { partial: true });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const updated = updateCuenta(existing, payload);
  return updateCuentaRepo(id, updated);
}

export async function deleteCuentaService(id) {
  return deleteCuentaRepo(id);
}
