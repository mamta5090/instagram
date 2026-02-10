import express from 'express';
const app=express();
import dotenv from 'dotenv';
//import connectDB from './config/db.js'
//import connectDB from './config/db.js'
import connectDB from './db.js';

dotenv.config()
import cookieParser from 'cookie-parser';

import cors from 'cors'
import authRouter from './routes/auth.route.js'
import userRouter from './routes/user.route.js'
import postRouter from './routes/post.route.js'
import storyRouter from './routes/story.route.js'
import messageRouter from './routes/message.route.js'
import loopRouter from './routes/loop.route.js'

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.get("/",(req,res)=>{
    res.send("server is running")
})

app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/post",postRouter)
app.use("/api/story",storyRouter)
app.use("/api/message",messageRouter)
app.use("/api/loop",loopRouter)

const PORT=process.env.PORT || 8000;


app.listen(PORT,()=>{
    connectDB()
    console.log(`server is running at http://localhost:${PORT}`)
})