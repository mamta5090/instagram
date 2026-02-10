import React, { useRef, useState } from 'react';
import { IoMdArrowRoundBack } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import dp from '../assets/dp.webp';
import { setUserData, setProfileData } from '../redux/userSlice';

const EditProfile = () => {
  const dispatch = useDispatch();
  const imageInput = useRef();
  const navigate = useNavigate();
  const { userData } = useSelector(state => state.user);

  const [frontendImage, setFrontendImage] = useState(userData?.profileImage || dp);
  const [backendImage, setBackendImage] = useState(null);

  const [name, setName] = useState(userData?.name || "");
  const [userName, setUserName] = useState(userData?.userName || ""); 
  const [bio, setBio] = useState(userData?.bio || "");
  const [profession, setProfession] = useState(userData?.profession || "");
  const [gender, setGender] = useState(userData?.gender || "");

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBackendImage(file);
      setFrontendImage(URL.createObjectURL(file));
    }
  };

  const handleEdit = async () => {
    try {
      const formdata = new FormData();
      formdata.append("name", name);
      formdata.append("userName", userName);
      formdata.append("bio", bio);
      formdata.append("profession", profession);
      formdata.append("gender", gender);
      if (backendImage) {
        formdata.append("profileImage", backendImage);
      }

      const result = await axios.post(
        "http://localhost:8000/api/user/editprofile",
        formdata,
        { withCredentials: true }
      );

      //dispatch(setProfileData(result.data));
      dispatch(setUserData(result.data));
      navigate(-1);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className='w-full min-h-[100vh] bg-black flex items-center flex-col gap-[20px]'>
      
      {/* Top Bar */}
      <div className='absolute left-0 p-[20px] flex flex-row items-center gap-2 fixed'>
        <IoMdArrowRoundBack
          className='text-white w-[25px] h-[25px] cursor-pointer'
          onClick={() => navigate(-1)}
        />
        <h1 className='text-white text-lg font-semibold'>Edit Profile</h1>
      </div>

      {/* Profile Picture */}
      <div
        className='w-[80px] h-[80px] md:h-[140px] md:w-[140px] border-2 border-black rounded-full overflow-hidden mt-20 cursor-pointer'
        onClick={() => imageInput.current.click()}
      >
        <input
          type="file"
          ref={imageInput}
          hidden
          onChange={handleImage}
          accept="image/*" 
        />
        <img
          src={frontendImage}
          alt="profile"
          className='w-full h-full object-cover'
        />
      </div>
      <div
        className='text-blue-500 text-center text-[18px] cursor-pointer' 
        onClick={() => imageInput.current.click()}
      >
        Change Your Profile Picture
      </div>

      {/* Input Fields */}
      <input
        type="text"
        className='w-[90%] max-w-[600px] h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl outline-none text-white font-semibold px-4'
        placeholder='Enter Your Name'
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        className='w-[90%] max-w-[600px] h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl outline-none text-white font-semibold px-4'
        placeholder='Enter Your userName'
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <input
        type="text"
        className='w-[90%] max-w-[600px] h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl outline-none text-white font-semibold px-4'
        placeholder='Enter Your Bio'
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />
      <input
        type="text"
        className='w-[90%] max-w-[600px] h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl outline-none text-white font-semibold px-4'
        placeholder='Enter Your Profession'
        value={profession}
        onChange={(e) => setProfession(e.target.value)}
      />
      <input
        type="text"
        className='w-[90%] max-w-[600px] h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl outline-none text-white font-semibold px-4'
        placeholder='Enter Your Gender'
        value={gender}
        onChange={(e) => setGender(e.target.value)}
      />

      {/* Submit Button */}
      <button
        type="button"
        onClick={handleEdit}
        className='w-[90%] max-w-[400px] h-[60px] bg-white border-2 border-gray-700 rounded-2xl outline-none font-semibold mt-4'
      >
        Submit
      </button>
    </div>
  );
};

export default EditProfile;
