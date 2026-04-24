import prisma from "../db/prisma.js";

export async function listSuscripciones() {
  return prisma.suscripcion.findMany();
}

export async function getSuscripcionById(id) {
  return prisma.suscripcion.findUnique({ where: { id } });
}

export async function createSuscripcionRepo(suscripcion) {
  return prisma.suscripcion.create({ data: suscripcion });
}

export async function updateSuscripcionRepo(id, suscripcion) {
  const existing = await prisma.suscripcion.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  const { id: _id, creadoEn, ...data } = suscripcion;
  return prisma.suscripcion.update({ where: { id }, data });
}

export async function deleteSuscripcionRepo(id) {
  const existing = await prisma.suscripcion.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  await prisma.suscripcion.delete({ where: { id } });
  return existing;
}
