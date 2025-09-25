import React from 'react';

const Post = ({ postData }) => {
  if (!postData) return null; 

  return (
    <div className="w-full p-4 bg-gray-100 rounded-lg shadow-md">
      {/* Caption */}
      <p className="text-black text-[16px] font-medium">
        {postData.caption || "No caption"}
      </p>
    </div>
  );
};

export default Post;
