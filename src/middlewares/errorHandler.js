/**
 * Centralised error handler.  If any middleware or controller throws an
 * exception or passes an error to `next()`, this handler formats the
 * response and prevents unhandled errors from crashing the server.
 */
function errorHandler(err, req, res, _next) {
  console.error(err); // log full error for diagnostics
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  res.status(status).json({ message });
}

module.exports = errorHandler;