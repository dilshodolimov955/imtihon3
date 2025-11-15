import { v4 as uuidv4 } from "uuid";
import * as JobModel from "../models/job.model.js";

export const createJob = async (req, res, next) => {
  try {
    const newJob = { id: uuidv4(), ...req.body };
    const job = await JobModel.createJob(newJob);
    res.status(201).json({ jobId: job[0].id, message: "Job listing created" });
  } catch (err) {
    next(err);
  }
};

export const getAllJobs = async (req, res, next) => {
  try {
    const jobs = await JobModel.getAllJobs();
    res.json(jobs);
  } catch (err) {
    next(err);
  }
};

export const getJobById = async (req, res, next) => {
  try {
    const job = await JobModel.getJobById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    next(err);
  }
};

export const updateJob = async (req, res, next) => {
  try {
    const job = await JobModel.updateJob(req.params.id, req.body);
    res.json({ jobId: job[0].id, message: "Job listing updated" });
  } catch (err) {
    next(err);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    await JobModel.deleteJob(req.params.id);
    res.json({ message: "Job listing deleted" });
  } catch (err) {
    next(err);
  }
};
