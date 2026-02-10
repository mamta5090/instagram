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
        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        if (username) {
            const sameUserWithUsername = await User.findOne({ username });
            if (sameUserWithUsername && sameUserWithUsername._id.toString() !== req.userId) {
                return res.status(400).json({ message: "Username is already taken" });
            }
        }
        if (req.file) {
            const uploadedUrl = await uploadOnCloudinary(req.file.path);
            if (uploadedUrl) {
                user.profileImage = uploadedUrl;
            } else {
                return res.status(500).json({ message: "Failed to upload image to Cloudinary" });
            }
        }
        user.name = name || user.name;
        user.username = username || user.username;
        user.bio = bio || user.bio;
        user.profession = profession || user.profession;
        user.gender = gender || user.gender;
        await user.save();
        const updatedUser = user.toObject();
        delete updatedUser.password;
        return res.status(200).json(updatedUser);
    } catch (error) {
        console.error("Edit Profile Error:", error);
        return res.status(500).json({ message: `Server Error: ${error.message}` });
    }
};


export const getProfile = async (req, res) => {
    try {
        const { username } = req.params;
  const user = await User.findOne({ username }).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

