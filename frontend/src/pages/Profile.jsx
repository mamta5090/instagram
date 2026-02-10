<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setProfileData, setUserData} from '../redux/userSlice';
import { useNavigate, useParams } from 'react-router-dom';
import { IoMdArrowRoundBack } from "react-icons/io";
import dp from '../assets/dp.webp';
import Nav from '../components/Nav';

const Profile = () => {
  const { userName } = useParams();
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const { userData, profileData } = useSelector(state => state.user);
  const navigate = useNavigate();

const handleProfile = async () => {
  try {
    const result = await axios.get(
      `http://localhost:8000/api/user/getProfile/${userName}`,
      { withCredentials: true }
    );

    console.log("API DATA:", result.data); // debug
    dispatch(setProfileData(result.data)); // ✅ correct
  } catch (err) {
    console.error(err);
    setError(err.response?.data?.message || "Failed to load profile");
  }
};


useEffect(() => {
  if (userName) {
    handleProfile();
  }
}, [userName]);

 

  const handleLogOut = async () => {
    try {
      await axios.get('http://localhost:8000/api/auth/logout', { withCredentials: true });
      dispatch(setUserData(null));
      navigate("/login");
    } catch (err) {
      const message = err?.response?.data?.message || "Something went wrong. Please try again.";
      console.error("Sign out failed:", message);
      setError(message);
    }
  };

  return (
    <div className='w-full min-h-screen bg-black'>

      {/* Top Bar */}
      <div className='text-white w-full h-[80px] flex justify-between items-center px-[30px]'>
        <IoMdArrowRoundBack
          className='text-white w-[25px] h-[25px] cursor-pointer'
          onClick={() => navigate(-1)}
        />
        <div className='text-[20px] font-semibold'>
          {profileData?.name || "Loading..."}
        </div>
        <div
          className='text-[18px] font-semibold text-blue-400 cursor-pointer'
          onClick={handleLogOut}
        >
          Log Out
        </div>
      </div>

      {/* Profile Info */}
      <div className='flex w-full h-[150px] items-start gap-[20px] lg:gap-[50px] pt-[10px] justify-center'>
        <div className='w-[80px] h-[80px] md:h-[140px] md:w-[140px] border-2 border-black rounded-full overflow-hidden'>
          <img
            src={profileData?.profileImage || dp}
            alt="profile"
            className='w-full h-full object-cover'
          />
        </div>

       <div className='text-white font-semibold text-[22px]'>
  <div>{profileData?.name || "Unknown User"}</div>
  <div>{profileData?.profession || "New User"}</div>
  <div>{profileData?.bio || ""}</div>
</div>

      </div>

      {/* Stats */}
      <div className='w-full flex items-start justify-center gap-[40px] md:gap-[60px] pt-[30px] text-white'>

        {/* Posts */}
        <div className='text-center'>
          <div className='text-[22px] md:text-[30px] font-semibold'>
            {profileData?.posts?.length || 0}
          </div>
          <div className='text-[18px] md:text-[22px]'>Posts</div>
        </div>

        {/* Followers */}
        <div className='text-center'>
          <div className='flex -space-x-4 justify-center'>
            {profileData?.followers?.slice(0, 3).map((follower, index) => (
              <div
                key={follower._id || index}
                className='w-[50px] h-[50px] border-2 border-black rounded-full overflow-hidden'
              >
                <img
                  src={follower.profileImage || dp}
                  alt={follower.name || "Follower"}
                  className='w-full h-full object-cover'
                  onClick={()=>navigate("/editprofile")}
                />
              </div>
            ))}
          </div>
          <div className='text-[22px] md:text-[30px] font-semibold'>
            {profileData?.followers?.length || 0}
          </div>
          <div>Followers</div>
        </div>

        {/* Following */}
        <div className='text-center'>
          <div className='text-[22px] md:text-[30px] font-semibold'>
            {profileData?.following?.length || 0}
          </div>
          <div>Following</div>
        </div>
      </div>

      {error && <p className='text-red-500 text-center mt-4'>{error}</p>}

      {/* Buttons */}
      <div className='w-full h-[80px] flex justify-center items-center gap-[20px]'>
        {profileData?._id === userData?._id && 
          <button className='px-[10px] min-w-[150px] py-[5px] h-[40px] bg-white cursor-pointer rounded-2xl'
          onClick={()=>navigate("/editprofile")}>
            Edit Button
          </button>
        }

        {profileData?._id !== userData?._id &&
          <button className='px-[10px] min-w-[150px] py-[5px] h-[40px] bg-white cursor-pointer rounded-2xl'>
            Follow
          </button>
        }

        {profileData?._id !== userData?._id &&
          <div className='px-[10px] min-w-[150px] py-[5px] h-[40px] bg-white cursor-pointer rounded-2xl'
          onClick={()=>navigate("/messageArea")}>
            Message
          </div>
        }
      </div>

      <div className='w-full min-h-[100vh] flex justify-center'>
<div className='w-full max-w-[900px] flex flex-col items-center rounded-t-[30px] bg-white relative gap-[20px] pt-[30px]'>

<Nav/>
</div>
      </div>
    </div>
  );
};

export default Profile;
=======
import React, { useEffect } from 'react'
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux'
import { setProfileData } from '../redux/userSlice';
import { useParams } from 'react-router-dom';

const Profile = () => {
    const {userName}=useParams
    const dispatch=useDispatch();
    const {profileData}=useSelector(state=>state.user)
    const handleProfile=async()=>{
        try {
            const result=await axios.post("http://localhost:8000/api/user/getProfile/${userName}",{withCredentials:true})
            dispatch(setProfileData(result.data))
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        handleProfile()
    },[userName,dispatch])
  return (
    <div>
      profileData?.name
    </div>
  )
}

export default Profile
>>>>>>> d8eeba568c2f9b1316e911fbc9b6c59312686a27
