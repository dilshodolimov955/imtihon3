import express from 'express';
import * as AuthController from "../controllers/auth.Controller.js"
import authMiddleware from "../middlewares/auth.Middleware.js"

const authRouter = express.Router();

authRouter.post('/signup', AuthController.signup);
authRouter.post('/signin', AuthController.signin);
authRouter.post('/verifyOTP', AuthController.verifyOtp);
authRouter.post('/refreshToken', AuthController.refreshToken);
authRouter.get('/me', authMiddleware, AuthController.getMe);
authRouter.get('/logout', authMiddleware, AuthController.logout);

export default authRouter;