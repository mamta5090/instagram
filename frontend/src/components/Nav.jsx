import React from 'react';
import { MdHomeFilled } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { RxVideo } from "react-icons/rx";
import { CiSquarePlus } from "react-icons/ci";
import { useSelector } from 'react-redux';
<<<<<<< HEAD
import dp from '../assets/dp.webp';
import { useNavigate } from 'react-router-dom';

const Nav = () => {
  const navigate = useNavigate();
  const { userData } = useSelector(state => state.user);

=======
import dp from '../assets/dp.webp'
import { useNavigate } from 'react-router-dom';

const Nav = () => {
  const navigate=useNavigate()
  const {userData}=useSelector(state=>state.user)
>>>>>>> d8eeba568c2f9b1316e911fbc9b6c59312686a27
  return (
    <div
      className="fixed left-1/2 bottom-5 transform -translate-x-1/2 w-[90%] lg:w-[40%] h-14 flex justify-center items-center rounded-full shadow-2xl z-50 bg-black gap-20"
      aria-label="bottom navigation"
    >
<<<<<<< HEAD

      <div className='text-white text-4xl cursor-pointer' onClick={() => navigate("/")}>
        <MdHomeFilled />
      </div>

      <div className='text-white text-3xl cursor-pointer'>
        <FaSearch />
      </div>

      <div className='text-white text-3xl cursor-pointer'>
        <RxVideo />
      </div>

      <div className='text-white text-3xl cursor-pointer' onClick={() => navigate("/upload")}>
        <CiSquarePlus />
      </div>

      <div
        className='w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden'
        onClick={() => {
          if (userData?.userName) {
            navigate(`/profile/${userData.userName}`);
          }
        }}
      >
        <img
          src={userData?.profileImage || dp}
          alt="profile"
          className='w-full h-full object-cover'
        />
      </div>

=======
      {/* temporary content for visibility — replace with icons */}
   <div className='text-white w-[25px] h-[25px]  text-4xl'> <MdHomeFilled /></div>
   <div className='text-white w-[25px] h-[25px] text-3xl'><FaSearch /></div>
   <div className='text-white w-[25px] h-[25px] text-3xl'><RxVideo /></div>
   <div className='text-white w-[25px] h-[25px] text-3xl'> <CiSquarePlus /></div>
   <div className='w-[40px] h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden' 
   onClick={()=>navigate(`/profile/${userData.userName}`)}>
               <img
                 src={userData?.profileImage || dp}
                 alt="profile"
                 className='w-full h-full object-cover'
               />
             </div>
>>>>>>> d8eeba568c2f9b1316e911fbc9b6c59312686a27
    </div>
  );
};

export default Nav;
