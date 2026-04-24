import prisma from "../db/prisma.js";

export async function listDeudas() {
  return prisma.deuda.findMany();
}

export async function getDeudaById(id) {
  return prisma.deuda.findUnique({ where: { id } });
}

export async function createDeudaRepo(deuda) {
  return prisma.deuda.create({ data: deuda });
}

export async function updateDeudaRepo(id, deuda) {
  const existing = await prisma.deuda.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  const { id: _id, creadoEn, ...data } = deuda;
  return prisma.deuda.update({ where: { id }, data });
}

export async function deleteDeudaRepo(id) {
  const existing = await prisma.deuda.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  await prisma.deuda.delete({ where: { id } });
  return existing;
}
