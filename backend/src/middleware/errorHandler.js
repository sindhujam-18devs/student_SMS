export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const status = error.status || 500;
  const response = {
    success: false,
    message: status === 500 ? 'An unexpected server error occurred' : error.message,
  };

  if (process.env.NODE_ENV !== 'production') {
    response.details = error.message;
  }

  console.error(error);
  return res.status(status).json(response);
}
