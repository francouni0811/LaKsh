export function errorMiddleware(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const payload = {
    error: err.message || "internal_error",
  };

  if (err.details) {
    payload.details = err.details;
  }

  res.status(statusCode).json(payload);
}
