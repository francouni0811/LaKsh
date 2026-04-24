import prisma from "../db/prisma.js";

export async function listBilleteras() {
  return prisma.billetera.findMany();
}

export async function getBilleteraById(id) {
  return prisma.billetera.findUnique({ where: { id } });
}

export async function createBilleteraRepo(billetera) {
  return prisma.billetera.create({ data: billetera });
}

export async function updateBilleteraRepo(id, billetera) {
  const existing = await prisma.billetera.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  const { id: _id, creadoEn, ...data } = billetera;
  return prisma.billetera.update({ where: { id }, data });
}

export async function deleteBilleteraRepo(id) {
  const existing = await prisma.billetera.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  await prisma.billetera.delete({ where: { id } });
  return existing;
}
