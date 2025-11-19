import { v4 as uuidv4 } from 'uuid';
import * as CompanyModel from "../models/companyModel.js"

export const createCompany = async (req, res, next) => {
  try {
    const newCompany = { id: uuidv4(), ...req.body };
    const company = await CompanyModel.createCompany(newCompany);
    res
      .status(201)
      .json({ companyId: company[0].id, message: 'Company created' });
  } catch (err) {
    next(err);
  }
};

export const getAllCompanies = async (req, res, next) => {
  try {
    const companies = await CompanyModel.getAllCompanies();
    res.json(companies);
  } catch (err) {
    next(err);
  }
};

export const getCompanyById = async (req, res, next) => {
  try {
    const company = await CompanyModel.getCompanyById(req.params.id);
    if (!company) return res.status(404).json({ message: 'Company not found' });
    res.json(company);
  } catch (err) {
    next(err);
  }
};

export const updateCompany = async (req, res, next) => {
  try {
    const company = await CompanyModel.updateCompany(req.params.id, req.body);
    res.json({ companyId: company[0].id, message: 'Company updated' });
  } catch (err) {
    next(err);
  }
};

export const deleteCompany = async (req, res, next) => {
  try {
    await CompanyModel.deleteCompany(req.params.id);
    res.json({ message: 'Company deleted' });
  } catch (err) {
    next(err);
  }
};
