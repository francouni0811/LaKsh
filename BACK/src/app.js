import express from "express";
import usuariosRoutes from "./routes/usuarios.routes.js";
import cuentasRoutes from "./routes/cuentas.routes.js";
import billeterasRoutes from "./routes/billeteras.routes.js";
import categoriasRoutes from "./routes/categorias.routes.js";
import suscripcionesRoutes from "./routes/suscripciones.routes.js";
import deudasRoutes from "./routes/deudas.routes.js";
import transaccionesRoutes from "./routes/transacciones.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";

const app = express();

app.use(express.json());
// desactivar cors para desarrollo -------------------------------------------
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/cuentas", cuentasRoutes);
app.use("/api/billeteras", billeterasRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/suscripciones", suscripcionesRoutes);
app.use("/api/deudas", deudasRoutes);
app.use("/api/transacciones", transaccionesRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
