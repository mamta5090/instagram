import React from 'react'
import { useSelector } from 'react-redux'
import dp from '../assets/dp.webp'
import { useNavigate } from 'react-router-dom'

const OtherUser = ({user}) => {
  const navigate=useNavigate()
    const {userData}=useSelector(state=>state.user)
  return (
    <div className='w-full h-[80px] flex items-center justify-between border-b-2 border-gray-800 '>
      
         <div className='flex items-center px-2  border-b-2 border-b-gray-900 py-[10px] justify-between flex-row'>
              {/* Profile Info */}
              <div className='flex items-center gap-2'>
                <div className='w-[70px] h-[70px] border-2 border-black rounded-full cursor-pointer overflow-hidden'
                onClick={()=>navigate(`/profile/${user.userName}`)}>
                  <img
                    src={user.profileImage || dp}
                    alt="profile"
                    className='w-full h-full object-cover'
                  />
                </div>
                <div className='flex flex-col'>
                  <span className='text-[20px] text-white font-semibold '>
                    {user.name || "Guest"}
                  </span>
                  <span className='text-[12px] text-gray-400 font-semibold '>
                    {user.userName || "@guest"}
                  </span>
                </div>
              </div>
      
              {/* Logout Button */}
              {/* <span className='text-blue-500 font-semibold cursor-pointer' onClick={handleLogOut}>
                Log Out
              </span> */}
          
          <div className='flex  '>
            <button className='px-[10px] w-[80px] py-[5px] h-[40px] bg-[white] rounded-2xl flex justify-between items-center'>Fllow</button>
          </div>
          
            </div>

    </div>
  )
}

export default OtherUser
