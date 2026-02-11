import React from 'react'
import { useNavigate } from 'react-router-dom'
import dp from '../assets/dp.webp'

const OtherUser = ({ user }) => {
  const navigate = useNavigate()

  return (
    <div className='w-full h-[80px] flex items-center justify-between border-b-2 border-gray-800 px-3'>
      
      <div className='flex items-center gap-2'>
        <div
          className='w-[60px] h-[60px] border-2 border-black rounded-full cursor-pointer overflow-hidden'
          onClick={() => navigate(`/profile/${user.username}`)}
        >
          <img
            src={user.profileImage || dp}
            alt="profile"
            className='w-full h-full object-cover'
          />
        </div>

        <div className='flex flex-col'>
          <span className='text-[18px] text-white font-semibold'>
            {user.name}
          </span>
          <span className='text-[12px] text-gray-400'>
            @{user.username}
          </span>
        </div>
      </div>

      <button className='px-4 py-1 bg-white rounded-2xl'>
        Follow
      </button>

    </div>
  )
}

export default OtherUser
