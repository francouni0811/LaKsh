import {
  createUsuarioRepo,
  deleteUsuarioRepo,
  getUsuarioById,
  listUsuarios,
  updateUsuarioRepo,
} from "../repos/usuarios.repo.js";
import { createUsuario, updateUsuario } from "../models/usuario.model.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateUsuarioInput(payload, { partial = false } = {}) {
  const errors = [];

  if (!partial || payload.nombre !== undefined) {
    if (typeof payload.nombre !== "string" || payload.nombre.trim().length === 0) {
      errors.push("nombre es obligatorio");
    }
  }

  if (!partial || payload.email !== undefined) {
    if (typeof payload.email !== "string" || payload.email.trim().length === 0) {
      errors.push("email es obligatorio");
    } else if (!emailRegex.test(payload.email.trim())) {
      errors.push("email invalido");
    }
  }

  if (!partial || payload.hashContrasena !== undefined) {
    if (
      typeof payload.hashContrasena !== "string" ||
      payload.hashContrasena.trim().length === 0
    ) {
      errors.push("hashContrasena es obligatorio");
    }
  }

  return errors;
}

export async function listUsuariosService() {
  return listUsuarios();
}

export async function getUsuarioService(id) {
  return getUsuarioById(id);
}

export async function createUsuarioService(payload) {
  const errors = validateUsuarioInput(payload, { partial: false });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const usuario = createUsuario(payload);
  return createUsuarioRepo(usuario);
}

export async function updateUsuarioService(id, payload) {
  const existing = await getUsuarioById(id);
  if (!existing) {
    return null;
  }

  const errors = validateUsuarioInput(payload, { partial: true });
  if (errors.length > 0) {
    const error = new Error("validation_error");
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }

  const updated = updateUsuario(existing, payload);
  return updateUsuarioRepo(id, updated);
}

export async function deleteUsuarioService(id) {
  return deleteUsuarioRepo(id);
}
