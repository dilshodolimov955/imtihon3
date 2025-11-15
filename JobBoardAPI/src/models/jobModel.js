import db from "../db/knex.js";

export const createJob = async (job) => {
  return await db("jobs").insert(job).returning("*");
};

export const getAllJobs = async () => {
  return await db("jobs").select("*");
};

export const getJobById = async (id) => {
  return await db("jobs").where({ id }).first();
};

export const updateJob = async (id, data) => {
  return await db("jobs").where({ id }).update(data).returning("*");
};

export const deleteJob = async (id) => {
  return await db("jobs").where({ id }).del();
};
