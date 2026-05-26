const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  const status = err.status || err.statusCode || 500;

  const userMessages = {
    400: 'The request could not be processed. Please check your input.',
    401: 'Authentication required. Please sign in to continue.',
    403: 'You do not have permission to perform this action.',
    404: 'The requested resource was not found.',
    413: 'The file you uploaded is too large. Please try a smaller image.',
    429: 'Too many requests. Please wait a moment before trying again.',
    500: 'Something went wrong on our end. Please try again shortly.',
  };

  res.status(status).json({
    error: userMessages[status] || err.message || 'An unexpected error occurred.',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
};

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = { errorHandler, asyncHandler };
