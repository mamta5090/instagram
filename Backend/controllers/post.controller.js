import uploadOnCloudinary from "../config/cloudinary.js";
import Post from '../models/post.model.js'
import User from '../models/user.model.js'

export const uploadPost = async (req, res) => {
  try {
    const { mediaType, caption } = req.body;
    if (!req.file) {
      return res.status(400).json({ message: "media is required" });
    }
    const media = await uploadOnCloudinary(req.file.path);
    const post = await Post.create({
      caption,
      media,
      mediaType,
      author: req.userId
    });
    await User.findByIdAndUpdate(req.userId, { $push: { posts: post._id } });
    const populatedPost = await Post.findById(post._id).populate(
      "author",
      "name userName profileImage"
    );
    return res.status(201).json(populatedPost);
  } catch (error) {
    console.error("uploadPost error:", error); 
    return res.status(500).json({ message: `uploadPost error: ${error.message}` });
  }
};


export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find({})
      .sort({ createdAt: -1 }) 
      .populate("author", "name userName profileImage");
    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({ message: `getAllPosts error ${error.message}` });
  }
};

export const like = async (req, res) => { // Added req, res
  try {
    const { postId } = req.params;
    const post = await Post.findById(postId);
    if (!post) return res.status(400).json({ message: "post not found" });

    const alreadyLiked = post.likes.some(id => id.toString() === req.userId.toString());
    
    if (alreadyLiked) {
      post.likes = post.likes.filter(id => id.toString() !== req.userId.toString());
    } else {
      post.likes.push(req.userId);
    }
    
    await post.save();
    await post.populate("author", "name userName profileImage"); // Added await
    return res.status(200).json(post);
  } catch (error) {
    return res.status(500).json({ message: `likepost error ${error.message}` });
  }
};

export const comment = async (req, res) => { // Added req, res
  try {
    const { message } = req.body;
    const { postId } = req.params;
    const post = await Post.findById(postId);
    
    if (!post) return res.status(400).json({ message: "post not found" });

    post.comments.push({ author: req.userId, message });
    await post.save();
    
    // Proper population after saving
    await post.populate([
      { path: "author", select: "name userName profileImage" },
      { path: "comments.author", select: "name userName profileImage" }
    ]);

    return res.status(200).json(post);
  } catch (error) {
    return res.status(500).json({ message: `comment error ${error.message}` });
  }
};

export const saved = async (req, res) => {
    try {
        const { postId } = req.params;
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(400).json({ message: "post not found" });
        }
        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(400).json({ message: "user not found" });
        }
        const alreadySaved = user.saved.some(id => id.toString() === postId.toString());

        if (alreadySaved) {
            user.saved = user.saved.filter(id => id.toString() !== postId.toString());
        } else {
            user.saved.push(postId);
        }
        await user.save();
        await user.populate("saved");
        return res.status(200).json(post);
    } catch (error) {
        return res.status(500).json({ message: `saved error ${error}` });
    }
}