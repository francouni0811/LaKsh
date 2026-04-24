import prisma from "../db/prisma.js";

export async function listCuentas() {
  return prisma.cuenta.findMany();
}

export async function getCuentaById(id) {
  return prisma.cuenta.findUnique({ where: { id } });
}

export async function createCuentaRepo(cuenta) {
  return prisma.cuenta.create({ data: cuenta });
}

export async function updateCuentaRepo(id, cuenta) {
  const existing = await prisma.cuenta.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  const { id: _id, creadoEn, ...data } = cuenta;
  return prisma.cuenta.update({ where: { id }, data });
}

export async function deleteCuentaRepo(id) {
  const existing = await prisma.cuenta.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  await prisma.cuenta.delete({ where: { id } });
  return existing;
}
