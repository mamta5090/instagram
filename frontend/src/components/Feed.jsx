import React from 'react';
import dp from '../assets/dp.webp';
import logo from '../assets/logo.png';
import { useSelector } from 'react-redux';
import { IoIosHeartEmpty } from "react-icons/io";
import StoryDp from './StoryDp';
import Nav from './Nav';
import Post from './Post';
import useGetAllPost from "../hooks/useGetAllPost";
import { LuMessageCircleMore } from "react-icons/lu";
import { useNavigate } from 'react-router-dom';

const Feed = () => {
  const navigate=useNavigate()
  const { userData } = useSelector(state => state.user);
 const { error } = useGetAllPost();

  const postData = useSelector(state => state.post.postData);


  return (
    <div className='lg:w-[50%] w-full bg-black min-h-[100vh] lg:h-[100vh] relative'>
      
      {/* Top Logo + Icon */}
      <div className='w-full flex items-center justify-between p-6 lg:hidden'>
        <img src={logo} alt="logo" className='w-[80px] h-[50px]' />
       <div className=' flex flex-row gap-[10px] cursor-pointer' onClick={()=>navigate('/messages')}>
         <LuMessageCircleMore className='text-white w-[25px] h-[25px] flex justify-end'/>
        <IoIosHeartEmpty className='text-white w-[25px] h-[25px]' />
       </div>
      </div>

      {/* Story Row */}
      <div className='flex w-full overflow-x-auto gap-[20px] items-center p-[20px] scrollbar-hide'>
        <StoryDp userName="Alice" />
        <StoryDp userName="Bob" />
        <StoryDp userName="Charlie" />
        <StoryDp userName="David" />
        <StoryDp userName="Emma" />
        <StoryDp userName="Frank" />
        <StoryDp userName="Grace" />
        <StoryDp userName="Helen" />
      </div>

      {/* Posts Section */}
      <div className='w-full min-h-[100vh] flex flex-col items-center gap-[20px] p-[10px] pt-[40px] bg-white rounded-t-[60px] relative pb-[20px]'>
        <Nav />
        {error && <p className="text-red-500">{error}</p>}

        {postData && postData.length > 0 ? (
          postData.map(post => <Post key={post._id} postData={post} />)
        ) : (
          <p>No posts found</p>
        )}

      </div>
    </div>
  );
};

export default Feed;
