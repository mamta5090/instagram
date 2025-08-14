import sendMail from "../config/mail.js";
import genToken from "../config/token.js";
import User from "../models/user.model.js"
import bcrypt from 'bcrypt'


export const signUp=async(req,res)=>{
    try {
        const {name,email,password,userName}=req.body;
        const findByEmail=await User.findOne({email})
         if (!name || !userName || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
        if(findByEmail){
            return res.status(400).json({message:"Email already exits"})
        }
        const findByUserName=await User.findOne({userName})
            if(findByEmail){
                return res.status(400).json({message:"username is already exits"})
            }

            if(password.length<6){
                 return res.status(400).json({message:"password must be 6 character"})
            }
            const hashedPassword=await bcrypt.hash("password",10)
            const user=await User.create({
                name,
                userName,
                email,
                password:hashedPassword
            })
console.log(user)
            const token=await genToken(user._id)
            res.cookie("token",token,{
                httpOnly:true,
                maxAge:10*365*24*60*60*1000   ,        //10 year
                secure:false,
                sameSite:"Strict"
            })
            return res.status(201).json(user)
        
    } catch (error) {
        console.error(error);
        return res.status(500).json({message:"failed to signUp"})
    }
}

export const login = async (req, res) => {
    try {
        const { userName, password } = req.body;

        // Check if fields are provided
        if (!userName || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        // Find user by username
        const user = await User.findOne({ userName });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect password" });
        }

        // Generate token
        const token = await genToken(user._id);

        // Set cookie
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 10 * 365 * 24 * 60 * 60 * 1000, // 10 years
            secure: false,
            sameSite: "Strict"
        });

        return res.status(200).json(user);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Failed to sign in" });
    }
};




export const signOut = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
    });

    return res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to logout" });
  }
};


export const sendOtp=async(req,res)=>{
    try {
        const {email}=req.body
        const user =await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"User not found"})
        }
       const otp = Math.floor(100000 + Math.random() * 900000);
        user.resetOtp=otp,
       user.otpExpires = new Date(Date.now() + 5 * 60 * 1000); 
        user.isOtpVerified=false
        await user.save()
        await sendMail(email,otp)
        return res.status(200).json({message:"email successfully send"})
    } catch (error) {
        return res.status(500).json({message:`send otp error ${error}`})
    }
}

export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user || user.resetOtp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "invalid expired otp" });
    }
    user.isOtpVerified = true;
    user.resetOtp = undefined;
    user.otpExpires = undefined;
    await user.save();
    return res.status(200).json({ success: true, message: "OTP verified" });
  } catch (error) {
    return res.status(500).json({ message: `verify otp error ${error}` });
  }
}



export const resetPassword=async(req,res)=>{
    try {
        const {email,password}=req.body;
        const user=await User.findOne({email})
        if(!user || !user.isOtpVerified){
            return res.status(400).json({message:"otp verification required"})
        }
        const hashedPassword=await bcrypt.hash(password,10)
        user.password=hashedPassword
        user.isOtpVerified=false
        await user.save()

        return res.status(200).json({message:"password reset successfully"})

    } catch (error) {
         return res.status(500).json({message:`verify reset error ${error}`})
    }
}
