import express from 'express'
import isAuth from '../middleware/isAuth.js';
import messageRouter from './auth.route.js';
import { upload } from '../middleware/multer.js';
import { getAllMessages, getPrevUserChats, sendMessage } from '../controllers/message.controller.js';

const postRouter=express.Router();

messageRouter.post("/send/:receiverId",isAuth,upload.single("media"),sendMessage);
messageRouter.get("/getAll/:receiverId",isAuth,getAllMessages);
messageRouter.get("/prevChats",isAuth,getPrevUserChats)

export default messageRouter