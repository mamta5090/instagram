import express from 'express'
import isAuth from '../middleware/isAuth.js';
import { getCurrentUser, suggestedUsers,editProfile, getProfile } from '../controllers/user.controller.js';
import { upload } from '../middleware/multer.js';

const userRouter=express.Router();

userRouter.get("/current",isAuth,getCurrentUser);
userRouter.get("/suggested",isAuth,suggestedUsers);
userRouter.post("/editprofile",isAuth,upload.single("profileImage"),editProfile)
userRouter.get("/getProfile/:userName",isAuth,getProfile)

export default userRouter