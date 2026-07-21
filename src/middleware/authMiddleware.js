module.exports = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (token === process.env.API_TOKEN) return next();
  res.status(401).json({ error: 'Token inválido o ausente' });
};