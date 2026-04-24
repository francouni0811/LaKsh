import crypto from "node:crypto";

export function createCategoria({ usuarioId = null, nombre, tipo = "gasto", esDefault = false }) {
  return {
    id: crypto.randomUUID(),
    usuarioId,
    nombre: nombre.trim(),
    tipo,
    esDefault: Boolean(esDefault),
    creadoEn: new Date().toISOString(),
    actualizadoEn: new Date().toISOString(),
  };
}

export function updateCategoria(existing, { nombre, tipo, esDefault }) {
  return {
    ...existing,
    nombre: nombre !== undefined ? nombre.trim() : existing.nombre,
    tipo: tipo !== undefined ? tipo : existing.tipo,
    esDefault: esDefault !== undefined ? Boolean(esDefault) : existing.esDefault,
    actualizadoEn: new Date().toISOString(),
  };
}
