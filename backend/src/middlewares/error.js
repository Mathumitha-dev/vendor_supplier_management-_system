export const notFound = (req, res, next) => {
  const err = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(err);
};

export const errorHandler = (err, req, res, _next) => {
  const code = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(code);
  console.error(err);
  res.render('layout', {
    body: `<div class="container"><h2>Error</h2><pre>${err.message}</pre></div>`
  });
};
