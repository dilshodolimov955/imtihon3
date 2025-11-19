import { v4 as uuidv4 } from 'uuid';
import * as ReviewModel from "../models/reviewModel.js"

export const createReview = async (req, res, next) => {
  try {
    const { companyId, rating, comment } = req.body;
    
    if (!companyId || !rating) {
      return res.status(400).json({ message: 'companyId and rating are required' });
    }
    
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }
    
    const newReview = {
      id: uuidv4(),
      company_id: companyId,
      user_id: req.user.id,
      rating,
      comment: comment || null,
      status: 'pending',
    };
    
    const review = await ReviewModel.createReview(newReview);
    res.status(201).json({ reviewId: review[0].id, message: 'Review created' });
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
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json(review);
  } catch (err) {
    next(err);
  }
};

export const updateReview = async (req, res, next) => {
  try {
    const { rating, comment, status } = req.body;
    
    const updateData = {};
    if (rating) {
      if (rating < 1 || rating > 5) {
        return res.status(400).json({ message: 'Rating must be between 1 and 5' });
      }
      updateData.rating = rating;
    }
    if (comment) updateData.comment = comment;
    if (status) updateData.status = status;
    
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: 'At least one field must be provided for update' });
    }
    
    const review = await ReviewModel.updateReview(req.params.id, updateData);
    
    if (!review.length) {
      return res.status(404).json({ message: 'Review not found' });
    }
    
    res.json({ reviewId: review[0].id, message: 'Review updated' });
  } catch (err) {
    next(err);
  }
};

export const deleteReview = async (req, res, next) => {
  try {
    await ReviewModel.deleteReview(req.params.id);
    res.json({ message: 'Review deleted' });
  } catch (err) {
    next(err);
  }
};
