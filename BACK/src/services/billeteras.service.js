import {
  createBilleteraRepo,
  deleteBilleteraRepo,
  getBilleteraById,
  listBilleteras,
  updateBilleteraRepo,
} from "../repos/billeteras.repo.js";
import { createBilletera, updateBilletera } from "../models/billetera.model.js";

const tiposBilletera = [
  "efectivo",
  "tarjeta_debito",
  "tarjeta_credito",
  "cuenta_bancaria",
  "mercado_pago",
  "otro",
];

function validateBilleteraInput(payload, { partial = false } = {}) {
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
    if (payload.tipo !== undefined && !tiposBilletera.includes(payload.tipo)) {
      errors.push("tipo invalido");
    }
  }

  if (payload.ultimos4 !== undefined && payload.ultimos4 !== null) {
    if (!/^\d{4}$/.test(String(payload.ultimos4))) {
      errors.push("ultimos4 invalido");
    }
  }

  return errors;
}

export async function listBilleterasService() {
  return listBilleteras();
}

export async function getBilleteraService(id) {
  return getBilleteraById(id);
}

export async function createBilleteraService(payload) {
  const errors = validateBilleteraInput(payload, { partial: false });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const billetera = createBilletera(payload);
  return createBilleteraRepo(billetera);
}

export async function updateBilleteraService(id, payload) {
  const existing = await getBilleteraById(id);
  if (!existing) {
    return null;
  }

  const errors = validateBilleteraInput(payload, { partial: true });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const updated = updateBilletera(existing, payload);
  return updateBilleteraRepo(id, updated);
}

export async function deleteBilleteraService(id) {
  return deleteBilleteraRepo(id);
}
