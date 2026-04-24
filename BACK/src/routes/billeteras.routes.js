import { Router } from "express";
import {
  createBilleteraService,
  deleteBilleteraService,
  getBilleteraService,
  listBilleterasService,
  updateBilleteraService,
} from "../services/billeteras.service.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const billeteras = await listBilleterasService();
    res.json({ data: billeteras });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const billetera = await getBilleteraService(req.params.id);
    if (!billetera) {
      return res.status(404).json({ error: "billetera_no_encontrada" });
    }
    return res.json({ data: billetera });
  } catch (error) {
    return next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const billetera = await createBilleteraService(req.body);
    return res.status(201).json({ data: billetera });
  } catch (error) {
    return next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const billetera = await updateBilleteraService(req.params.id, req.body);
    if (!billetera) {
      return res.status(404).json({ error: "billetera_no_encontrada" });
    }
    return res.json({ data: billetera });
  } catch (error) {
    return next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const billetera = await deleteBilleteraService(req.params.id);
    if (!billetera) {
      return res.status(404).json({ error: "billetera_no_encontrada" });
    }
    return res.json({ data: billetera });
  } catch (error) {
    return next(error);
  }
});

export default router;
