import prisma from "../db/prisma.js";

export async function listCategorias() {
  return prisma.categoria.findMany();
}

export async function getCategoriaById(id) {
  return prisma.categoria.findUnique({ where: { id } });
}

export async function createCategoriaRepo(categoria) {
  return prisma.categoria.create({ data: categoria });
}

export async function updateCategoriaRepo(id, categoria) {
  const existing = await prisma.categoria.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  const { id: _id, creadoEn, ...data } = categoria;
  return prisma.categoria.update({ where: { id }, data });
}

export async function deleteCategoriaRepo(id) {
  const existing = await prisma.categoria.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  await prisma.categoria.delete({ where: { id } });
  return existing;
}
