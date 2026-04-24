import { Router } from "express";
import {
  createCategoriaService,
  deleteCategoriaService,
  getCategoriaService,
  listCategoriasService,
  updateCategoriaService,
} from "../services/categorias.service.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const categorias = await listCategoriasService();
    res.json({ data: categorias });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const categoria = await getCategoriaService(req.params.id);
    if (!categoria) {
      return res.status(404).json({ error: "categoria_no_encontrada" });
    }
    return res.json({ data: categoria });
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const categoria = await createCategoriaService(req.body);
    return res.status(201).json({ data: categoria });
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const categoria = await updateCategoriaService(req.params.id, req.body);
    if (!categoria) {
      return res.status(404).json({ error: "categoria_no_encontrada" });
    }
    return res.json({ data: categoria });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const categoria = await deleteCategoriaService(req.params.id);
    if (!categoria) {
      return res.status(404).json({ error: "categoria_no_encontrada" });
    }
    return res.json({ data: categoria });
  } catch (error) {
    return next(error);
  }
});

export default router;
