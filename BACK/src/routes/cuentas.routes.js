import { Router } from "express";
import {
  createCuentaService,
  deleteCuentaService,
  getCuentaService,
  listCuentasService,
  updateCuentaService,
} from "../services/cuentas.service.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const cuentas = await listCuentasService();
    res.json({ data: cuentas });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const cuenta = await getCuentaService(req.params.id);
    if (!cuenta) {
      return res.status(404).json({ error: "cuenta_no_encontrada" });
    }
    return res.json({ data: cuenta });
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const cuenta = await createCuentaService(req.body);
    return res.status(201).json({ data: cuenta });
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const cuenta = await updateCuentaService(req.params.id, req.body);
    if (!cuenta) {
      return res.status(404).json({ error: "cuenta_no_encontrada" });
    }
    return res.json({ data: cuenta });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const cuenta = await deleteCuentaService(req.params.id);
    if (!cuenta) {
      return res.status(404).json({ error: "cuenta_no_encontrada" });
    }
    return res.json({ data: cuenta });
  } catch (error) {
    return next(error);
  }
});

export default router;
