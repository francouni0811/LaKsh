import crypto from "node:crypto";

export function createBilletera({
  usuarioId,
  nombre,
  tipo,
  entidad = null,
  ultimos4 = null,
  activa = true,
}) {
  return {
    id: crypto.randomUUID(),
    usuarioId,
    nombre: nombre.trim(),
    tipo,
    entidad,
    ultimos4,
    activa: Boolean(activa),
    creadoEn: new Date().toISOString(),
    actualizadoEn: new Date().toISOString(),
  };
}

export function updateBilletera(existing, { nombre, tipo, entidad, ultimos4, activa }) {
  return {
    ...existing,
    nombre: nombre !== undefined ? nombre.trim() : existing.nombre,
    tipo: tipo !== undefined ? tipo : existing.tipo,
    entidad: entidad !== undefined ? entidad : existing.entidad,
    ultimos4: ultimos4 !== undefined ? ultimos4 : existing.ultimos4,
    activa: activa !== undefined ? Boolean(activa) : existing.activa,
    actualizadoEn: new Date().toISOString(),
  };
}
