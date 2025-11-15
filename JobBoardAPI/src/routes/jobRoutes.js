import express from "express";
import * as JobController from "../controllers/job.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware(["admin","recruiter"]), JobController.createJob);
router.get("/", JobController.getAllJobs);
router.get("/:id", JobController.getJobById);
router.put("/:id", authMiddleware, roleMiddleware(["admin","recruiter"]), JobController.updateJob);
router.delete("/:id", authMiddleware, roleMiddleware(["admin","recruiter"]), JobController.deleteJob);

export default router;
