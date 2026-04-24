import prisma from "../db/prisma.js";

export async function listTransacciones() {
  return prisma.transaccion.findMany();
}

export async function getTransaccionById(id) {
  return prisma.transaccion.findUnique({ where: { id } });
}

export async function createTransaccionRepo(transaccion) {
  return prisma.transaccion.create({ data: transaccion });
}

export async function updateTransaccionRepo(id, transaccion) {
  const existing = await prisma.transaccion.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  const { id: _id, creadoEn, ...data } = transaccion;
  return prisma.transaccion.update({ where: { id }, data });
}

export async function deleteTransaccionRepo(id) {
  const existing = await prisma.transaccion.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  await prisma.transaccion.delete({ where: { id } });
  return existing;
}
