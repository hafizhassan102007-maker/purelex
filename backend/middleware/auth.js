export const checkAdminAuth = (req, res, next) => {
  const adminPassword = req.headers['x-admin-password'];
  // Fallback to 'admin123' if not set in .env
  const expectedPassword = process.env.ADMIN_PASSWORD || 'admin123';
  
  if (adminPassword === expectedPassword) {
    next();
  } else {
    res.status(401).json({ message: 'Unauthorized. Invalid admin password.' });
  }
};
