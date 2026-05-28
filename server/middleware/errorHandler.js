/**
 * Central Express error-handling middleware.
 * Must be registered LAST — after all routes — so errors bubble up correctly.
 *
 * @param {Error}    err  - The error object (may carry .statusCode)
 * @param {object}   req  - Express request
 * @param {object}   res  - Express response
 * @param {Function} next - Express next (required for 4-param signature)
 */
const errorHandler = (err, req, res, next) => {
  const isDevelopment = process.env.NODE_ENV === 'development';

  if (isDevelopment) {
    console.error(err.stack);
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: isDevelopment ? err.stack : undefined,
  });
};

module.exports = errorHandler;
