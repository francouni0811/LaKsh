import { Router } from "express";
import {
  createTransaccionService,
  deleteTransaccionService,
  getTransaccionService,
  listTransaccionesService,
  updateTransaccionService,
} from "../services/transacciones.service.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const transacciones = await listTransaccionesService();
    res.json({ data: transacciones });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const transaccion = await getTransaccionService(req.params.id);
    if (!transaccion) {
      return res.status(404).json({ error: "transaccion_no_encontrada" });
    }
    return res.json({ data: transaccion });
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const transaccion = await createTransaccionService(req.body);
    return res.status(201).json({ data: transaccion });
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const transaccion = await updateTransaccionService(req.params.id, req.body);
    if (!transaccion) {
      return res.status(404).json({ error: "transaccion_no_encontrada" });
    }
    return res.json({ data: transaccion });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const transaccion = await deleteTransaccionService(req.params.id);
    if (!transaccion) {
      return res.status(404).json({ error: "transaccion_no_encontrada" });
    }
    return res.json({ data: transaccion });
  } catch (error) {
    return next(error);
  }
});

export default router;
