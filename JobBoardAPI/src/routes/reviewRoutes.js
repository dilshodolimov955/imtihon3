import express from "express";
import * as ReviewController from "../controllers/review.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, ReviewController.createReview);
router.get("/", ReviewController.getAllReviews);
router.get("/:id", ReviewController.getReviewById);
router.put("/:id", authMiddleware, ReviewController.updateReview);
router.delete("/:id", authMiddleware, ReviewController.deleteReview);
router.delete("")
export default router;
