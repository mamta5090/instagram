import React from "react";
import dp from "../assets/dp.webp"; 

const Post = ({ postData }) => {
  if (!postData) return null;

  return (
    <div className="w-[90%] min-h-[450px] flex flex-col gap-[10px] bg-white items-center shadow-2xl shadow-[#00000058] rounded-2xl">
      <div className="w-full h-[80px] flex justify-between items-center px-[10px]">
        <div className="flex items-center gap-[10px]">
          <div className="w-[40px] h-[40px] md:w-[40px] md:h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden">
          <img
            src={postData.author?.profileImage || dp}
            alt="profile"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-[200px] font-semibold truncate">{postData.author.userName}</div>
        </div>
      </div>
    </div>
  );
};

export default Post;
