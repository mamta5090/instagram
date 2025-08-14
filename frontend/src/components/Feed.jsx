import React from 'react'
import dp from '../assets/dp.webp'
import logo from '../assets/logo.png';
import { useSelector } from 'react-redux'
import { IoIosHeartEmpty } from "react-icons/io";
import StoryDp from './StoryDp';
import Nav from './Nav';

const Feed = () => {
  const { userData } = useSelector(state => state.user)

  return (
    <div className='lg:w-[50%] w-full bg-black min-h-[100vh] lg:h-[100vh] relative'>
      
      {/* Top Logo + Icon */}
      <div className='w-full flex items-center justify-between p-6 lg:hidden'>
        <img src={logo} alt="logo" className='w-[80px] h-[50px]' />
        <IoIosHeartEmpty className='text-white w-[25px] h-[25px]' />
      </div>

      {/* Profile Section */}
      {/* <div className='flex items-center gap-4 px-10 border-b-2 border-b-gray-900 py-[10px]'>
        <div className='w-[70px] h-[70px] border-2 border-black rounded-full cursor-pointer overflow-hidden'>
          <img
            src={userData?.profileImage || dp}
            alt="profile"
            className='w-full h-full object-cover'
          />
        </div>
        <div className='flex flex-col'>
          <span className='text-[20px] text-white font-semibold'>
            {userData?.name || "Guest"}
          </span>
          <span className='text-[12px] text-gray-400 font-semibold'>
            {userData?.userName || "@guest"}
          </span>
        </div>
      </div> */}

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


<div className='ww-full min-h-[100vh] flex flex-col items-center gap-[20px] p-[10px] pt-[40px] bg-white rounded-t-[60px] relative pb-[20px]'>
<Nav/>
</div>
    </div>
  )
}

export default Feed
