import db from '../db/knex.js';

export const createCompany = async (company) => {
  return await db('companies').insert(company).returning('*');
};

export const getAllCompanies = async () => {
  return await db('companies').select('*');
};

export const getCompanyById = async (id) => {
  return await db('companies').where({ id }).first();
};

export const updateCompany = async (id, data) => {
  return await db('companies').where({ id }).update(data).returning('*');
};

export const deleteCompany = async (id) => {
  return await db('companies').where({ id }).del();
};
