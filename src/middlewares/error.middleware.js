export const notFoundHandler = (req, res, next) => {
res.status(404).json({ message: 'Route not found' });
};


export const generalErrorHandler = (err, req, res, next) => {
console.error(err);
if (res.headersSent) return next(err);


// custom error shape could be used; by default, map to 500
const status = err.status || 500;
const message = err.message || 'Internal server error';
res.status(status).json({ message });
};