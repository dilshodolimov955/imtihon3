import db from '../db/knex.js';

export const createReview = async (review) => {
  return await db('reviews').insert(review).returning('*');
};

export const getAllReviews = async () => {
  return await db('reviews').select('*');
};

export const getReviewById = async (id) => {
  return await db('reviews').where({ id }).first();
};

export const updateReview = async (id, data) => {
  return await db('reviews').where({ id }).update(data).returning('*');
};

export const deleteReview = async (id) => {
  return await db('reviews').where({ id }).del();
};
