import React, { useState,useEffect } from 'react';
import logo from '../assets/logo.png';
import { IoIosHeartEmpty } from "react-icons/io";
import dp from '../assets/dp.webp';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { setUserData} from '../redux/userSlice';
import OtherUser from './OtherUser';
import { setSuggestedUsers } from '../redux/userSlice';

function LeftHome() {
  const { userData, suggestedUsers } = useSelector(state => state.user);

  const [error, setError] = useState("");
  const dispatch = useDispatch();

    useEffect(() => {
    const fetchSuggestedUsers = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/user/suggested', { withCredentials: true });
        dispatch(setSuggestedUsers(res.data));
      } catch (err) {
        console.error( err);
      }
    };
    fetchSuggestedUsers();
  }, [dispatch]);

  const handleLogOut = async () => { 
    try {
      await axios.post('http://localhost:8000/api/auth/logout', {}, { withCredentials: true });
      dispatch(setUserData(null)); 
    } catch (err) {
      const message = err?.response?.data?.message || "Something went wrong. Please try again.";
      console.error("Sign out failed:", message);
      setError(message);
    }   
  };

  return (
    <div className='w-[25%] hidden lg:block min-h-[100vh] bg-black border-r-2 border-gray-900'>
      
      {/* Top Logo + Icon */}
      <div className='w-full h-[100px] flex items-center justify-between p-5'>
        <img src={logo} alt="logo" className='w-[80px] h-[50px]' />
        <IoIosHeartEmpty className='text-white w-[25px] h-[25px]' />
      </div>

      {/* Profile Section with Logout on Right */}
      <div className='flex items-center justify-between px-10 border-b-2 border-b-gray-900 py-[10px]'>
        {/* Profile Info */}
        <div className='flex items-center gap-4'>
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
        </div>

        {/* Logout Button */}
        <span className='text-blue-500 font-semibold cursor-pointer' onClick={handleLogOut}>
          Log Out
        </span>
      </div>
        
      {/* Suggested Users */}
      <div className='w-full flex flex-col gap-[20px] p-[20px]'>
        <h1 className='text-[white] text-[19px] '>Suggested Users</h1>
        {suggestedUsers && suggestedUsers.slice(0, 3).map((user, index) => (
  <OtherUser key={index} user={user} />
))}

      </div>

      {/* Error Message */}
      {error && <p className="text-red-500 text-center">{error}</p>}
    </div>
  );
}

export default LeftHome;
