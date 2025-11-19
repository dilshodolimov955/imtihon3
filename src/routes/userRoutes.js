import express from 'express';
import authMiddleware from "../middlewares/auth.Middleware.js"

const router = express.Router();

router.get('/profile', authMiddleware, (req, res) => {
  res.json({ message: 'User profile', userId: req.user.id });
});

export default router;
