import crypto from "node:crypto";

export function createUsuario({ nombre, email, hashContrasena }) {
  return {
    id: crypto.randomUUID(),
    nombre: nombre.trim(),
    email: email.trim().toLowerCase(),
    hashContrasena,
    creadoEn: new Date().toISOString(),
    actualizadoEn: new Date().toISOString(),
  };
}

export function updateUsuario(existing, { nombre, email, hashContrasena }) {
  return {
    ...existing,
    nombre: nombre !== undefined ? nombre.trim() : existing.nombre,
    email: email !== undefined ? email.trim().toLowerCase() : existing.email,
    hashContrasena:
      hashContrasena !== undefined ? hashContrasena : existing.hashContrasena,
    actualizadoEn: new Date().toISOString(),
  };
}
