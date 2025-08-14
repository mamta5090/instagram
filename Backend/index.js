import express from 'express'
const app=express()
import dotenv from 'dotenv'
import connectDB from './config/db.js'
dotenv.config()
import cookieParser from 'cookie-parser';

import cors from 'cors'
import authRouter from './routes/auth.route.js'
import userRouter from './routes/user.route.js'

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
const PORT=process.env.PORT || 8000;


app.listen(PORT,()=>{
    connectDB()
    console.log(`server is running at http://localhost:${PORT}`)
})