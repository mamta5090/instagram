import React from 'react'
import dp from '../assets/dp.webp'
import { useSelector } from 'react-redux'

const StoryDp = ({ userName, profileImage }) => {
  const { userData } = useSelector(state => state.user)
  
  return (
    <div className='relative w-[80px] h-[80px] bg-gradient-to-b from-blue-500 to-blue-950 justify-center items-center rounded-full flex flex-col'>
      <div className=' absolute w-[70px] h-[70px] border-2 border-black rounded-full cursor-pointer overflow-hidden  flex justify-center items-center'>
        <img
          src={profileImage || userData?.profileImage || dp}
          alt="profile"
          className='w-full h-full object-cover'
        />
      </div>
      <div className='text-[14px] text-center truncate w-full text-white'>
        {userName}
      </div>
    </div>
  )
}

export default StoryDp
