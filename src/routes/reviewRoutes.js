import express from 'express';
import * as ReviewController from "../controllers/review.Controller.js";;
import authMiddleware from '../middlewares/auth.Middleware.js';
import roleMiddleware from '../middlewares/role.Middleware.js'; 
const router = express.Router();

router.post('/', authMiddleware, ReviewController.createReview);
router.get('/', ReviewController.getAllReviews);
router.get('/:id', ReviewController.getReviewById);
router.put('/:id', authMiddleware, ReviewController.updateReview);
router.delete('/:id', authMiddleware, ReviewController.deleteReview);

export default router;
