import { Router } from "express";
import {
  createDeudaService,
  deleteDeudaService,
  getDeudaService,
  listDeudasService,
  updateDeudaService,
} from "../services/deudas.service.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const deudas = await listDeudasService();
    res.json({ data: deudas });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const deuda = await getDeudaService(req.params.id);
    if (!deuda) {
      return res.status(404).json({ error: "deuda_no_encontrada" });
    }
    return res.json({ data: deuda });
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const deuda = await createDeudaService(req.body);
    return res.status(201).json({ data: deuda });
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const deuda = await updateDeudaService(req.params.id, req.body);
    if (!deuda) {
      return res.status(404).json({ error: "deuda_no_encontrada" });
    }
    return res.json({ data: deuda });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const deuda = await deleteDeudaService(req.params.id);
    if (!deuda) {
      return res.status(404).json({ error: "deuda_no_encontrada" });
    }
    return res.json({ data: deuda });
  } catch (error) {
    return next(error);
  }
});

export default router;
