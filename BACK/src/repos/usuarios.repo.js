import prisma from "../db/prisma.js";

export async function listUsuarios() {
  return prisma.usuario.findMany();
}

export async function getUsuarioById(id) {
  return prisma.usuario.findUnique({ where: { id } });
}

export async function createUsuarioRepo(usuario) {
  return prisma.usuario.create({ data: usuario });
}

export async function updateUsuarioRepo(id, usuario) {
  const existing = await prisma.usuario.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  const { id: _id, creadoEn, ...data } = usuario;
  return prisma.usuario.update({ where: { id }, data });
}

export async function deleteUsuarioRepo(id) {
  const existing = await prisma.usuario.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  await prisma.usuario.delete({ where: { id } });
  return existing;
}
