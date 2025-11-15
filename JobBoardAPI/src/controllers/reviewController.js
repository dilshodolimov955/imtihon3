import { v4 as uuidv4 } from "uuid";
import * as ReviewModel from "../models/review.model.js";

export const createReview = async (req, res, next) => {
  try {
    const newReview = { 
      id: uuidv4(), 
      user_id: req.user.id,  
      ...req.body 
    };
    const review = await ReviewModel.createReview(newReview);
    res.status(201).json({ reviewId: review[0].id, message: "Review created" });
  } catch (err) {
    next(err);
  }
};

export const getAllReviews = async (req, res, next) => {
  try {
    const reviews = await ReviewModel.getAllReviews();
    res.json(reviews);
  } catch (err) {
    next(err);
  }
};

export const getReviewById = async (req, res, next) => {
  try {
    const review = await ReviewModel.getReviewById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    res.json(review);
  } catch (err) {
    next(err);
  }
};

export const updateReview = async (req, res, next) => {
  try {
    const review = await ReviewModel.updateReview(req.params.id, req.body);
    res.json({ reviewId: review[0].id, message: "Review updated" });
  } catch (err) {
    next(err);
  }
};

export const deleteReview = async (req, res, next) => {
  try {
    await ReviewModel.deleteReview(req.params.id);
    res.json({ message: "Review deleted" });
  } catch (err) {
    next(err);
  }
};
