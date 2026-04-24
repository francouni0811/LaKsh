import {
  createTransaccionRepo,
  deleteTransaccionRepo,
  getTransaccionById,
  listTransacciones,
  updateTransaccionRepo,
} from "../repos/transacciones.repo.js";
import { createTransaccion, updateTransaccion } from "../models/transaccion.model.js";

const tiposTransaccion = ["ingreso", "gasto", "ajuste"];
const estadosTransaccion = ["pendiente", "confirmada", "cancelada"];
const origenes = ["manual", "suscripcion", "deuda", "sistema", "ajuste"];

function validateTransaccionRelations(payload) {
  const errors = [];
  const hasSuscripcion = payload.suscripcionId !== undefined && payload.suscripcionId !== null;
  const hasDeuda = payload.deudaId !== undefined && payload.deudaId !== null;

  if (hasSuscripcion && hasDeuda) {
    errors.push("no se puede mezclar suscripcion y deuda en la misma transaccion");
  }

  if (payload.origen === "suscripcion" && !hasSuscripcion) {
    errors.push("origen suscripcion requiere suscripcionId");
  }

  if (payload.origen === "deuda" && !hasDeuda) {
    errors.push("origen deuda requiere deudaId");
  }

  if (
    ["manual", "sistema", "ajuste"].includes(payload.origen) &&
    (hasSuscripcion || hasDeuda)
  ) {
    errors.push("origen manual/sistema/ajuste no debe tener suscripcionId ni deudaId");
  }

  return errors;
}

function validateTransaccionInput(payload, { partial = false } = {}) {
  const errors = [];

  if (!partial || payload.usuarioId !== undefined) {
    if (typeof payload.usuarioId !== "string" || payload.usuarioId.trim().length === 0) {
      errors.push("usuarioId es obligatorio");
    }
  }

  if (!partial || payload.cuentaId !== undefined) {
    if (typeof payload.cuentaId !== "string" || payload.cuentaId.trim().length === 0) {
      errors.push("cuentaId es obligatorio");
    }
  }

  if (!partial || payload.billeteraId !== undefined) {
    if (typeof payload.billeteraId !== "string" || payload.billeteraId.trim().length === 0) {
      errors.push("billeteraId es obligatorio");
    }
  }

  if (!partial || payload.tipo !== undefined) {
    if (payload.tipo !== undefined && !tiposTransaccion.includes(payload.tipo)) {
      errors.push("tipo invalido");
    }
  }

  if (!partial || payload.monto !== undefined) {
    if (typeof payload.monto !== "number" || payload.monto <= 0) {
      errors.push("monto debe ser mayor a 0");
    }
  }

  if (!partial || payload.estado !== undefined) {
    if (payload.estado !== undefined && !estadosTransaccion.includes(payload.estado)) {
      errors.push("estado invalido");
    }
  }

  if (!partial || payload.origen !== undefined) {
    if (payload.origen !== undefined && !origenes.includes(payload.origen)) {
      errors.push("origen invalido");
    }
  }

  errors.push(...validateTransaccionRelations(payload));

  return errors;
}

export async function listTransaccionesService() {
  return listTransacciones();
}

export async function getTransaccionService(id) {
  return getTransaccionById(id);
}

export async function createTransaccionService(payload) {
  const errors = validateTransaccionInput(payload, { partial: false });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const transaccion = createTransaccion(payload);
  return createTransaccionRepo(transaccion);
}

export async function updateTransaccionService(id, payload) {
  const existing = await getTransaccionById(id);
  if (!existing) {
    return null;
  }

  const errors = validateTransaccionInput(payload, { partial: true });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const updated = updateTransaccion(existing, payload);
  return updateTransaccionRepo(id, updated);
}

export async function deleteTransaccionService(id) {
  return deleteTransaccionRepo(id);
}
