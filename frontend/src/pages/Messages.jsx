import React from 'react'
import { MdOutlineMessage } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import { IoMdArrowRoundBack } from "react-icons/io";

const Messages = () => {
    const navigate=useNavigate()
  return (
    <div className='w-full min-h-[100vh] flex flex-col bg-black gap-[20px] p-[20px]'>
    <div className='w-full h-[80px] flex items-center gap-[20px] px-[20px]'>
      {/* <MdOutlineMessage className='text-white cursor-pointer'/> */}
     <div className='text-white h-[25px] w-[25px] cursor-pointer'>
              <IoMdArrowRoundBack onClick={() => navigate(-1)} />
            </div>
      <div>
       
      </div>
    </div>
      </div>
  )
}

export default Messages
