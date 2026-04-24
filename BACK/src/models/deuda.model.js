import crypto from "node:crypto";

export function createDeuda({
  usuarioId,
  cuentaId = null,
  billeteraId = null,
  categoriaId = null,
  tipo,
  personaOEntidad,
  descripcion = null,
  montoTotal,
  montoPagado = 0,
  fechaVencimiento = null,
  estado = "pendiente",
  notas = null,
}) {
  return {
    id: crypto.randomUUID(),
    usuarioId,
    cuentaId,
    billeteraId,
    categoriaId,
    tipo,
    personaOEntidad: personaOEntidad.trim(),
    descripcion,
    montoTotal,
    montoPagado,
    fechaVencimiento,
    estado,
    notas,
    creadoEn: new Date().toISOString(),
    actualizadoEn: new Date().toISOString(),
  };
}

export function updateDeuda(existing, payload) {
  return {
    ...existing,
    cuentaId: payload.cuentaId !== undefined ? payload.cuentaId : existing.cuentaId,
    billeteraId: payload.billeteraId !== undefined ? payload.billeteraId : existing.billeteraId,
    categoriaId: payload.categoriaId !== undefined ? payload.categoriaId : existing.categoriaId,
    tipo: payload.tipo !== undefined ? payload.tipo : existing.tipo,
    personaOEntidad:
      payload.personaOEntidad !== undefined
        ? payload.personaOEntidad.trim()
        : existing.personaOEntidad,
    descripcion: payload.descripcion !== undefined ? payload.descripcion : existing.descripcion,
    montoTotal: payload.montoTotal !== undefined ? payload.montoTotal : existing.montoTotal,
    montoPagado: payload.montoPagado !== undefined ? payload.montoPagado : existing.montoPagado,
    fechaVencimiento:
      payload.fechaVencimiento !== undefined
        ? payload.fechaVencimiento
        : existing.fechaVencimiento,
    estado: payload.estado !== undefined ? payload.estado : existing.estado,
    notas: payload.notas !== undefined ? payload.notas : existing.notas,
    actualizadoEn: new Date().toISOString(),
  };
}
