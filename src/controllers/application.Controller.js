import { v4 as uuidv4 } from 'uuid';
import * as ApplicationModel from "../models/applicationModel.js"

export const createApplication = async (req, res, next) => {
  try {
    const { jobId, resumeUrl, coverLetter } = req.body;
    
    if (!jobId || !resumeUrl) {
      return res.status(400).json({ message: 'jobId and resumeUrl are required' });
    }
    
    const newApplication = {
      id: uuidv4(),
      job_id: jobId,
      user_id: req.user.id,
      resume_url: resumeUrl,
      cover_letter: coverLetter || null,
      status: 'submitted',
    };
    
    const application = await ApplicationModel.createApplication(newApplication);
    res.status(201).json({
      applicationId: application[0].id,
      message: 'Application created',
    });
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
    const application = await ApplicationModel.getApplicationById(
      req.params.id,
    );
    if (!application)
      return res.status(404).json({ message: 'Application not found' });
    res.json(application);
  } catch (err) {
    next(err);
  }
};

export const updateApplication = async (req, res, next) => {
  try {
    const { resumeUrl, coverLetter, status } = req.body;
    
    const updateData = {};
    if (resumeUrl) updateData.resume_url = resumeUrl;
    if (coverLetter) updateData.cover_letter = coverLetter;
    if (status) updateData.status = status;
    
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: 'At least one field must be provided for update' });
    }
    
    const application = await ApplicationModel.updateApplication(
      req.params.id,
      updateData,
    );
    
    if (!application.length) {
      return res.status(404).json({ message: 'Application not found' });
    }
    
    res.json({
      applicationId: application[0].id,
      message: 'Application updated',
    });
  } catch (err) {
    next(err);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    await ApplicationModel.deleteApplication(req.params.id);
    res.json({ message: 'Application deleted' });
  } catch (err) {
    next(err);
  }
};
