import crypto from "node:crypto";

export function createCuenta({ usuarioId, nombre, tipo = "personal", descripcion = null }) {
  return {
    id: crypto.randomUUID(),
    usuarioId,
    nombre: nombre.trim(),
    tipo,
    descripcion,
    creadoEn: new Date().toISOString(),
    actualizadoEn: new Date().toISOString(),
  };
}

export function updateCuenta(existing, { nombre, tipo, descripcion }) {
  return {
    ...existing,
    nombre: nombre !== undefined ? nombre.trim() : existing.nombre,
    tipo: tipo !== undefined ? tipo : existing.tipo,
    descripcion: descripcion !== undefined ? descripcion : existing.descripcion,
    actualizadoEn: new Date().toISOString(),
  };
}
