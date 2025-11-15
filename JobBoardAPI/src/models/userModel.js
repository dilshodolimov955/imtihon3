import db from "../db/knex.js";

export const createUser = async (user) => {
  return await db("users").insert(user).returning("*");
};

export const getUserByEmail = async (email) => {
  return await db("users").where({ email }).first();
};

export const getUserById = async (id) => {
  return await db("users").where({ id }).first();
};

export const updateUser = async (id, data) => {
  return await db("users").where({ id }).update(data).returning("*");
};
