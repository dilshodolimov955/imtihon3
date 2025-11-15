import express from "express";
import * as CompanyController from "../controllers/company.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware(["admin","recruiter"]), CompanyController.createCompany);
router.get("/", CompanyController.getAllCompanies);
router.get("/:id", CompanyController.getCompanyById);
router.put("/:id", authMiddleware, roleMiddleware(["admin","recruiter"]), CompanyController.updateCompany);
router.delete("/:id", authMiddleware, roleMiddleware(["admin"]), CompanyController.deleteCompany);

export default router;
