// uploadOnCloudinary.js
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (filePath) => {
  try {
    if (!filePath) return null;

    // ensure file exists
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }

    // upload file
    const result = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto",
      folder: "profiles", // optional: keep uploads organized
    });

    // safely delete local file after upload
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (unlinkErr) {
      console.error("Failed to delete local file:", unlinkErr);
    }

    return result.secure_url;
  } catch (error) {
    // log full stack for debugging
    console.error("Cloudinary Upload Error:", error.stack || error);
    return null;
  }
};

export default uploadOnCloudinary;
