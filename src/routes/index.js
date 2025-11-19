import express from 'express';
import authRoutes from "./authRoutes.js"
import userRoutes from "./userRoutes.js"
import jobRoutes from "./jobRoutes.js"
import companyRoutes from "./companyRoutes.js"
import applicationRoutes from "./applicationRoutes.js"
import reviewRoutes from "./reviewRoutes.js"

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/jobs', jobRoutes);
router.use('/companies', companyRoutes);
router.use('/applications', applicationRoutes);
router.use('/reviews', reviewRoutes);

export default router;
