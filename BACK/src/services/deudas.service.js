import {
  createDeudaRepo,
  deleteDeudaRepo,
  getDeudaById,
  listDeudas,
  updateDeudaRepo,
} from "../repos/deudas.repo.js";
import { createDeuda, updateDeuda } from "../models/deuda.model.js";

const tiposDeuda = ["por_pagar", "por_cobrar"];
const estadosDeuda = ["pendiente", "pagada", "vencida", "cancelada"];

function validateDeudaInput(payload, { partial = false } = {}) {
  const errors = [];

  if (!partial || payload.usuarioId !== undefined) {
    if (typeof payload.usuarioId !== "string" || payload.usuarioId.trim().length === 0) {
      errors.push("usuarioId es obligatorio");
    }
  }

  if (!partial || payload.tipo !== undefined) {
    if (payload.tipo !== undefined && !tiposDeuda.includes(payload.tipo)) {
      errors.push("tipo invalido");
    }
  }

  if (!partial || payload.personaOEntidad !== undefined) {
    if (typeof payload.personaOEntidad !== "string" || payload.personaOEntidad.trim().length === 0) {
      errors.push("personaOEntidad es obligatorio");
    }
  }

  if (!partial || payload.montoTotal !== undefined) {
    if (typeof payload.montoTotal !== "number" || payload.montoTotal <= 0) {
      errors.push("montoTotal debe ser mayor a 0");
    }
  }

  if (payload.montoPagado !== undefined) {
    if (typeof payload.montoPagado !== "number" || payload.montoPagado < 0) {
      errors.push("montoPagado invalido");
    }
    if (
      payload.montoTotal !== undefined &&
      typeof payload.montoTotal === "number" &&
      payload.montoPagado > payload.montoTotal
    ) {
      errors.push("montoPagado no puede superar montoTotal");
    }
  }

  if (!partial || payload.estado !== undefined) {
    if (payload.estado !== undefined && !estadosDeuda.includes(payload.estado)) {
      errors.push("estado invalido");
    }
  }

  return errors;
}

export async function listDeudasService() {
  return listDeudas();
}

export async function getDeudaService(id) {
  return getDeudaById(id);
}

export async function createDeudaService(payload) {
  const errors = validateDeudaInput(payload, { partial: false });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const deuda = createDeuda(payload);
  return createDeudaRepo(deuda);
}

export async function updateDeudaService(id, payload) {
  const existing = await getDeudaById(id);
  if (!existing) {
    return null;
  }

  const errors = validateDeudaInput(payload, { partial: true });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const updated = updateDeuda(existing, payload);
  return updateDeudaRepo(id, updated);
}

export async function deleteDeudaService(id) {
  return deleteDeudaRepo(id);
}
