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
  const { error, loading } = useGetAllPost();

  const postData = useSelector(state => state.post.postData);


  return (
    <div className='lg:w-[50%] w-full bg-black min-h-[100vh] lg:h-[100vh] relative overflow-y-auto scrollbar-hide'>
      
      {/* Top Logo + Icon */}
      <div className='w-full flex items-center justify-between p-6 lg:hidden'>
        <img src={logo} alt="logo" className='w-[80px] h-[50px]' />
       <div className=' flex flex-row gap-[10px] cursor-pointer' onClick={()=>navigate('/messages')}>
         <LuMessageCircleMore className='text-white w-[25px] h-[25px] flex justify-end'/>
        <IoIosHeartEmpty className='text-white w-[25px] h-[25px]' />
       </div>
      </div>

      {/* Story Row */}
      <div className='flex w-full overflow-x-auto gap-[20px] items-center px-[20px] py-0 scrollbar-hide'>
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
      <div className='w-full min-h-[100vh] flex flex-col items-center gap-0 px-[10px] pt-0 bg-white rounded-t-[30px] relative pb-[20px]'>
        <Nav />
        {error && <p className="text-red-500">{error}</p>}

        {loading ? (
          <div className='flex items-center justify-center py-10'>
            <div className='w-8 h-8 border-4 border-gray-300 border-t-black rounded-full animate-spin'></div>
          </div>
        ) : postData && postData.length > 0 ? (
          postData.map(post => <Post key={post._id} postData={post} />)
        ) : (
          <p>No posts found</p>
        )}

      </div>
    </div>
  );
};

export default Feed;
