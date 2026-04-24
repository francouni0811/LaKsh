import { Router } from "express";
import {
  createSuscripcionService,
  deleteSuscripcionService,
  getSuscripcionService,
  listSuscripcionesService,
  updateSuscripcionService,
} from "../services/suscripciones.service.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const suscripciones = await listSuscripcionesService();
    res.json({ data: suscripciones });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const suscripcion = await getSuscripcionService(req.params.id);
    if (!suscripcion) {
      return res.status(404).json({ error: "suscripcion_no_encontrada" });
    }
    return res.json({ data: suscripcion });
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const suscripcion = await createSuscripcionService(req.body);
    return res.status(201).json({ data: suscripcion });
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const suscripcion = await updateSuscripcionService(req.params.id, req.body);
    if (!suscripcion) {
      return res.status(404).json({ error: "suscripcion_no_encontrada" });
    }
    return res.json({ data: suscripcion });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const suscripcion = await deleteSuscripcionService(req.params.id);
    if (!suscripcion) {
      return res.status(404).json({ error: "suscripcion_no_encontrada" });
    }
    return res.json({ data: suscripcion });
  } catch (error) {
    return next(error);
  }
});

export default router;
