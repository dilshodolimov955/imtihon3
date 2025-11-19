import db from '../db/knex.js';

export const createApplication = async (application) => {
  return await db('applications').insert(application).returning('*');
};

export const getAllApplications = async () => {
  return await db('applications').select('*');
};

export const getApplicationById = async (id) => {
  return await db('applications').where({ id }).first();
};

export const updateApplication = async (id, data) => {
  return await db('applications').where({ id }).update(data).returning('*');
};

export const deleteApplication = async (id) => {
  return await db('applications').where({ id }).del();
};


