import express from 'express';
import { login, resetPassword, sendOtp, signOut, signUp, verifyOtp } from '../controllers/auth.controller.js';


const authRouter = express.Router();

authRouter.post("/signup", signUp);
authRouter.post("/signin", login);
authRouter.get("/logout", signOut);
authRouter.post("/sendOtp", sendOtp);
authRouter.post("/verifyOtp", verifyOtp);
authRouter.post("/resetPassword", resetPassword);

export default authRouter;
