import React from 'react'
import Messages from '../pages/Messages'
import { useNavigate } from 'react-router-dom'

const RightHome = () => {
  const navigate=useNavigate()
  return (
   <div className='w-[25%] hidden lg:block min-h-[100vh] bg-[black] border-l-2 border-gray-900 '>
 <div className='w-full h-[100px] flex items-center justify-between p-5'>
     <p className='text-white py-[10px] cursor-pointer'
     onClick={()=>navigate("/messageArea")}>Message</p>
      <Messages/>
 </div>
    </div>
  )
}

export default RightHome
