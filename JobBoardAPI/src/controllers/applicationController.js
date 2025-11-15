import { v4 as uuidv4 } from "uuid";
import * as ApplicationModel from "../models/application.model.js";

export const createApplication = async (req, res, next) => {
  try {
    const newApplication = { 
      id: uuidv4(), 
      user_id: req.user.id,  
      ...req.body 
    };
    const application = await ApplicationModel.createApplication(newApplication);
    res.status(201).json({ applicationId: application[0].id, message: "Application created" });
  } catch (err) {
    next(err);
  }
};

export const getAllApplications = async (req, res, next) => {
  try {
    const applications = await ApplicationModel.getAllApplications();
    res.json(applications);
  } catch (err) {
    next(err);
  }
};

export const getApplicationById = async (req, res, next) => {
  try {
    const application = await ApplicationModel.getApplicationById(req.params.id);
    if (!application) return res.status(404).json({ message: "Application not found" });
    res.json(application);
  } catch (err) {
    next(err);
  }
};

export const updateApplication = async (req, res, next) => {
  try {
    const application = await ApplicationModel.updateApplication(req.params.id, req.body);
    res.json({ applicationId: application[0].id, message: "Application updated" });
  } catch (err) {
    next(err);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    await ApplicationModel.deleteApplication(req.params.id);
    res.json({ message: "Application deleted" });
  } catch (err) {
    next(err);
  }
};
