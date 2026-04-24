import crypto from "node:crypto";

export function createSuscripcion({
  usuarioId,
  cuentaId = null,
  billeteraId = null,
  categoriaId = null,
  nombre,
  descripcion = null,
  monto,
  moneda = "ARS",
  frecuencia,
  proximoCobro,
  activa = true,
  recordatorioDiasAntes = 3,
}) {
  return {
    id: crypto.randomUUID(),
    usuarioId,
    cuentaId,
    billeteraId,
    categoriaId,
    nombre: nombre.trim(),
    descripcion,
    monto,
    moneda,
    frecuencia,
    proximoCobro,
    activa: Boolean(activa),
    recordatorioDiasAntes,
    creadoEn: new Date().toISOString(),
    actualizadoEn: new Date().toISOString(),
  };
}

export function updateSuscripcion(existing, payload) {
  return {
    ...existing,
    cuentaId: payload.cuentaId !== undefined ? payload.cuentaId : existing.cuentaId,
    billeteraId: payload.billeteraId !== undefined ? payload.billeteraId : existing.billeteraId,
    categoriaId: payload.categoriaId !== undefined ? payload.categoriaId : existing.categoriaId,
    nombre: payload.nombre !== undefined ? payload.nombre.trim() : existing.nombre,
    descripcion: payload.descripcion !== undefined ? payload.descripcion : existing.descripcion,
    monto: payload.monto !== undefined ? payload.monto : existing.monto,
    moneda: payload.moneda !== undefined ? payload.moneda : existing.moneda,
    frecuencia: payload.frecuencia !== undefined ? payload.frecuencia : existing.frecuencia,
    proximoCobro: payload.proximoCobro !== undefined ? payload.proximoCobro : existing.proximoCobro,
    activa: payload.activa !== undefined ? Boolean(payload.activa) : existing.activa,
    recordatorioDiasAntes:
      payload.recordatorioDiasAntes !== undefined
        ? payload.recordatorioDiasAntes
        : existing.recordatorioDiasAntes,
    actualizadoEn: new Date().toISOString(),
  };
}
