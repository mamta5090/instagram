import React, { useState } from "react";
import dp from "../assets/dp.webp";
import { IoIosHeartEmpty, IoIosHeart } from "react-icons/io";
import { LuMessageCircleMore } from "react-icons/lu";
import { FiBookmark } from "react-icons/fi";
import { FaBookmark } from "react-icons/fa6";
import { IoMdSend } from "react-icons/io";
import axios from "axios";
import VideoPlayer from "./VideoPlayer";

const Post = ({ postData }) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(postData?.likes?.length || 0);
  const [saved, setSaved] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(postData?.comments || []);
  const [showComments, setShowComments] = useState(false);

  if (!postData) return null;

  const handleLike = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/post/like/${postData._id}`,
        { withCredentials: true }
      );
      setLiked(!liked);
      setLikesCount(res.data.likes.length);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSave = async () => {
    try {
      await axios.get(
        `http://localhost:8000/api/post/saved/${postData._id}`,
        { withCredentials: true }
      );
      setSaved(!saved);
    } catch (error) {
      console.log(error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      const res = await axios.post(
        `http://localhost:8000/api/post/comment/${postData._id}`,
        { message: commentText },
        { withCredentials: true }
      );
      setComments(res.data.comments);
      setCommentText("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-[90%] flex flex-col gap-[10px] bg-white shadow-2xl shadow-[#00000058] rounded-2xl pb-[10px]">
      {/* Author header */}
      <div className="w-full h-[60px] flex justify-between items-center px-[10px]">
        <div className="flex items-center gap-[10px]">
          <div className="w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden">
            <img
              src={postData.author?.profileImage || dp}
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="font-semibold truncate">{postData.author?.userName}</div>
        </div>
      </div>

      {/* Media */}
      <div className="w-full max-h-[500px] overflow-hidden bg-black">
        {postData.mediaType === "image" ? (
          <img
            src={postData.media}
            alt="post"
            className="w-full h-full object-contain max-h-[500px]"
          />
        ) : (
          <VideoPlayer media={postData.media} />
        )}
      </div>

      {/* Action buttons */}
      <div className="flex justify-between items-center px-[10px]">
        <div className="flex gap-[15px]">
          <div className="cursor-pointer" onClick={handleLike}>
            {liked ? (
              <IoIosHeart className="w-[25px] h-[25px] text-red-500" />
            ) : (
              <IoIosHeartEmpty className="w-[25px] h-[25px]" />
            )}
          </div>
          <div className="cursor-pointer" onClick={() => setShowComments(!showComments)}>
            <LuMessageCircleMore className="w-[25px] h-[25px]" />
          </div>
          <div className="cursor-pointer">
            <IoMdSend className="w-[25px] h-[25px]" />
          </div>
        </div>
        <div className="cursor-pointer" onClick={handleSave}>
          {saved ? (
            <FaBookmark className="w-[22px] h-[22px]" />
          ) : (
            <FiBookmark className="w-[22px] h-[22px]" />
          )}
        </div>
      </div>

      {/* Likes */}
      {likesCount > 0 && (
        <div className="px-[10px] font-semibold text-sm">
          {likesCount} {likesCount === 1 ? "like" : "likes"}
        </div>
      )}

      {/* Caption */}
      {postData.caption && (
        <div className="px-[10px]">
          <span className="font-semibold">{postData.author?.userName}</span>{" "}
          <span className="text-gray-700">{postData.caption}</span>
        </div>
      )}

      {/* Comments toggle */}
      {comments.length > 0 && (
        <div className="px-[10px]">
          <button
            className="text-gray-500 text-sm cursor-pointer"
            onClick={() => setShowComments(!showComments)}
          >
            View all {comments.length} comments
          </button>
        </div>
      )}

      {/* Comments list */}
      {showComments && comments.length > 0 && (
        <div className="px-[10px] flex flex-col gap-[5px] max-h-[150px] overflow-y-auto">
          {comments.map((c, idx) => (
            <div key={idx} className="text-sm">
              <span className="font-semibold">{c.author?.userName || "user"}</span>{" "}
              <span>{c.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Comment input */}
      <form onSubmit={handleComment} className="flex items-center gap-[10px] px-[10px] pt-[5px] border-t border-gray-200">
        <input
          type="text"
          placeholder="Add a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          className="flex-1 outline-none text-sm py-[8px]"
        />
        <button
          type="submit"
          className="text-blue-500 font-semibold text-sm cursor-pointer disabled:opacity-50"
          disabled={!commentText.trim()}
        >
          Post
        </button>
      </form>
    </div>
  );
};

export default Post;
