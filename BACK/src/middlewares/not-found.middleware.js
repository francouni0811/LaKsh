export function notFoundMiddleware(req, res) {
  res.status(404).json({ error: "ruta_no_encontrada" });
}
