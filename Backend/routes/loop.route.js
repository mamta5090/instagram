import express from 'express'
import isAuth from '../middleware/isAuth.js';
import { upload } from '../middleware/multer.js';
//import { comment, getAllLoops,like,uploadLoop} from '../controllers/loop.controller.js';
import authRouter from './auth.route.js';
import { like, uploadLoop } from '../controllers/loop.controller.js';

const loopRouter=express.Router();

loopRouter.post("/api/auth",isAuth,upload.single("media"),uploadLoop);
//loopRouter.get("/getAll",isAuth,getAllLoops);
loopRouter.get("/like/:loopId",isAuth,like);
//loopRouter.post("/comment",isAuth,comment);

export default loopRouter
