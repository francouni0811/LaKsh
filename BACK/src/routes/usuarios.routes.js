import { Router } from "express";
import {
  createUsuarioService,
  deleteUsuarioService,
  getUsuarioService,
  listUsuariosService,
  updateUsuarioService,
} from "../services/usuarios.service.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const usuarios = await listUsuariosService();
    res.json({ data: usuarios });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const usuario = await getUsuarioService(req.params.id);
    if (!usuario) {
      return res.status(404).json({ error: "usuario_no_encontrado" });
    }
    return res.json({ data: usuario });
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const usuario = await createUsuarioService(req.body);
    return res.status(201).json({ data: usuario });
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const usuario = await updateUsuarioService(req.params.id, req.body);
    if (!usuario) {
      return res.status(404).json({ error: "usuario_no_encontrado" });
    }
    return res.json({ data: usuario });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const usuario = await deleteUsuarioService(req.params.id);
    if (!usuario) {
      return res.status(404).json({ error: "usuario_no_encontrado" });
    }
    return res.json({ data: usuario });
  } catch (error) {
    return next(error);
  }
});

export default router;
