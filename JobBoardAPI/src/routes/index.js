import express from 'express';
import authRoutes from './auth.js';
import userRoutes from './users.js';
import jobRoutes from './jobs.js';
import companyRoutes from './companies.js';
import applicationRoutes from './applications.js';
import reviewRoutes from './reviews.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/jobs', jobRoutes);
router.use('/companies', companyRoutes);
router.use('/applications', applicationRoutes);
router.use('/reviews', reviewRoutes);

export default router;
