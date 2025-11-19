import db from "../db/knex.js";
import { v4 as uuidv4 } from "uuid";

export const createJob = async (req, res, next) => {
  try {
    const id = uuidv4();
    const { title, description, companyId, location, salaryRange, employmentType, requirements, status } = req.body;
    
    const job = {
      id,
      title,
      description,
      company_id: companyId,
      location,
      salary_range: salaryRange,
      employment_type: employmentType,
      requirements,
      status: status || 'open',
      posted_by: req.user.id,
    };
    
    await db("jobs").insert(job);
    res.status(201).json({ jobId: id, message: "Job listing created" });
  } catch (err) {
    next(err);
  }
};

export const getAllJobs = async (req, res, next) => {
  try {
    const jobs = await db("jobs").select("*");
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};

export const getJobById = async (req, res, next) => {
  try {
    const job = await db("jobs").where({ id: req.params.id }).first();
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    next(err);
  }
};

export const updateJob = async (req, res, next) => {
  try {
    const { title, description, companyId, location, salaryRange, employmentType, requirements, status } = req.body;
    
    const updateData = {
      title,
      description,
      company_id: companyId,
      location,
      salary_range: salaryRange,
      employment_type: employmentType,
      requirements,
      status,
      updated_at: new Date(),
    };
    
    const job = await db("jobs").where({ id: req.params.id }).update(updateData).returning("*");
    if (!job.length) return res.status(404).json({ message: "Job not found" });
    
    res.json({ jobId: req.params.id, message: "Job listing updated" });
  } catch (err) {
    next(err);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    const result = await db("jobs").where({ id: req.params.id }).del();
    if (!result) return res.status(404).json({ message: "Job not found" });
    
    res.json({ message: "Job listing deleted" });
  } catch (err) {
    next(err);
  }
};
