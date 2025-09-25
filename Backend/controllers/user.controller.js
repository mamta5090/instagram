import express from 'express'
import User from '../models/user.model.js'
import { upload } from '../middleware/multer.js';
import uploadOnCloudinary from '../config/cloudinary.js';


export const getCurrentUser = async (req, res) => {
    try {
        const userId = req.userId;
              const user = await User.findById(userId)
        if (!user) {
            return res.status(400).json({ message: "user not found" });
        }
        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ message: `get current user error ${error.message}` }); 
    }
}

export const suggestedUsers=async(req,res)=>{
    try {
        const users=await User.find({
            _id:{$ne:req.userId}
        }).select("-password")
        return res.status(200).json(users)
    } catch (error) {
         return res.status(500).json({ message: `get suggested user ${error.message}` }); 
    }
}

export const editProfile = async (req, res) => {
    try {
        const { name, username, bio, profession, gender } = req.body;

        const user = await User.findById(req.userId).select("-password");
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const sameUserWithUsername = await User.findOne({ username }).select("-password");
        if (sameUserWithUsername && sameUserWithUsername._id.toString() !== req.userId) {
            return res.status(400).json({ message: "Username is already taken" });
        }

        let profileImage = user.profileImage;
        if (req.file) {
            profileImage =uploadOnCloudinary(req.file.path);
        }

        user.name = name;
        user.username = username;
        user.profileImage = profileImage;
        user.bio = bio;
        user.profession = profession;
        user.gender = gender;

        await user.save();

        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ message: `Edit profile error: ${error.message}` });
    }
};


export const getProfile=async(req,res)=>{
     try {
    const { userName } = req.params;
    const user = await User.findOne({ userName });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
}