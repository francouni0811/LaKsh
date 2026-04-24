import crypto from "node:crypto";

export function createTransaccion({
  usuarioId,
  cuentaId,
  billeteraId,
  categoriaId = null,
  suscripcionId = null,
  deudaId = null,
  tipo,
  monto,
  descripcion = null,
  fecha = new Date().toISOString(),
  estado = "confirmada",
  esProyectada = false,
  origen = "manual",
}) {
  return {
    id: crypto.randomUUID(),
    usuarioId,
    cuentaId,
    billeteraId,
    categoriaId,
    suscripcionId,
    deudaId,
    tipo,
    monto,
    descripcion,
    fecha,
    estado,
    esProyectada: Boolean(esProyectada),
    origen,
    creadoEn: new Date().toISOString(),
    actualizadoEn: new Date().toISOString(),
  };
}

export function updateTransaccion(existing, payload) {
  return {
    ...existing,
    cuentaId: payload.cuentaId !== undefined ? payload.cuentaId : existing.cuentaId,
    billeteraId: payload.billeteraId !== undefined ? payload.billeteraId : existing.billeteraId,
    categoriaId: payload.categoriaId !== undefined ? payload.categoriaId : existing.categoriaId,
    suscripcionId:
      payload.suscripcionId !== undefined ? payload.suscripcionId : existing.suscripcionId,
    deudaId: payload.deudaId !== undefined ? payload.deudaId : existing.deudaId,
    tipo: payload.tipo !== undefined ? payload.tipo : existing.tipo,
    monto: payload.monto !== undefined ? payload.monto : existing.monto,
    descripcion: payload.descripcion !== undefined ? payload.descripcion : existing.descripcion,
    fecha: payload.fecha !== undefined ? payload.fecha : existing.fecha,
    estado: payload.estado !== undefined ? payload.estado : existing.estado,
    esProyectada:
      payload.esProyectada !== undefined ? Boolean(payload.esProyectada) : existing.esProyectada,
    origen: payload.origen !== undefined ? payload.origen : existing.origen,
    actualizadoEn: new Date().toISOString(),
  };
}
