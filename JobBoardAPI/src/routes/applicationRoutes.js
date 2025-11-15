import express from "express";
import * as ApplicationController from "../controllers/application.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, ApplicationController.createApplication);
router.get("/", authMiddleware, ApplicationController.getAllApplications);
router.get("/:id", authMiddleware, ApplicationController.getApplicationById);
router.put("/:id", authMiddleware, ApplicationController.updateApplication);
router.delete("/:id", authMiddleware, ApplicationController.deleteApplication);

export default router;
