// src/pages/SignIn.jsx
import React, { useState } from 'react';
import logo2 from '../assets/logo2.png';
import logo from '../assets/logo.png';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import { ClipLoader } from 'react-spinners';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

const SignIn = () => {
  const [inputClicked, setInputClicked] = useState({
    userName: false,
    password: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [userName, setUserName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSignIn = async (e) => {
    // If you call this from a <form onSubmit>, uncomment the next line:
    // e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await axios.post(
        'http://localhost:8000/api/auth/signin',
        { userName , password },
        { withCredentials: true }
      );

      // dispatch user data to redux
      dispatch(setUserData(result.data));

      // navigate to home or wherever
      navigate('/home');
    } catch (error) {
      console.log(error)
    }
  };

  // handlers for floating label behavior
  const onUsernameFocus = () => setInputClicked((s) => ({ ...s, username: true }));
  const onUsernameBlur = () =>
    setInputClicked((s) => ({ ...s, username: !!userName }));

  const onPasswordFocus = () => setInputClicked((s) => ({ ...s, password: true }));
  const onPasswordBlur = () =>
    setInputClicked((s) => ({ ...s, password: !!password }));

  return (
    <div className="w-full h-screen bg-gradient-to-b from-black via-gray-700 to-black flex flex-col justify-center items-center">
      <div className="w-[90%] lg:max-w-[60%] h-[600px] bg-white rounded-2xl flex justify-center items-center overflow-hidden border-2 border-[#1a1f23]">
        <div className="w-full lg:w-[50%] h-full bg-white flex flex-col items-center p-[10px] gap-[20px]">
          <div className="flex gap-[10px] items-center text-[20px] font-semibold mt-[40px]">
            <span>Sign In to</span>
            <img src={logo2} alt="logo2" className="w-[70px] text-black" />
          </div>

          {/* Username */}
          <div
            className="relative items-center justify-start border-black border-2 w-[90%] h-[50px] rounded-2xl"
            onClick={onUsernameFocus}
          >
            <label
              htmlFor="userName"
              className={`text-gray-700 absolute left-[20px] p-[5px] transition-all ${
                inputClicked.username || userName ? 'top-[-20px] bg-white text-sm' : 'top-[12px]'
              }`}
            >
              Enter Your UserName
            </label>
            <input
              type="text"
              id="userName"
              className="w-[100%] h-[100%] rounded-2xl outline-none border-0 px-[20px]"
              onFocus={onUsernameFocus}
              onBlur={onUsernameBlur}
              onChange={(e) => setUserName(e.target.value)}
              value={userName}
            />
          </div>

          {/* Password */}
          <div
            className="relative items-center justify-start border-black border-2 w-[90%] h-[50px] rounded-2xl"
            onClick={onPasswordFocus}
          >
            <label
              htmlFor="password"
              className={`text-gray-700 absolute left-[20px] p-[5px] transition-all ${
                inputClicked.password || password ? 'top-[-20px] bg-white text-sm' : 'top-[12px]'
              }`}
            >
              Enter Your Password
            </label>

            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              className="w-[100%] h-[100%] rounded-2xl outline-none border-0 px-[20px]"
              onFocus={onPasswordFocus}
              onBlur={onPasswordBlur}
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />

            {showPassword ? (
              <FaRegEyeSlash
                className="absolute cursor-pointer right-[20px] top-[13px]"
                onClick={() => setShowPassword(false)}
                aria-label="Hide password"
              />
            ) : (
              <FaRegEye
                className="absolute cursor-pointer right-[20px] top-[13px]"
                onClick={() => setShowPassword(true)}
                aria-label="Show password"
              />
            )}
          </div>

          <div className="w-[90%] flex justify-end">
            <span
              className="text-sm text-blue-600 cursor-pointer"
              onClick={() => navigate('/forget')}
            >
              Forget Password?
            </span>
          </div>

          {error && <p className="text-red-500">{error}</p>}

          <button
            type="button"
            className="flex justify-center items-center w-[60%] bg-black h-[44px] rounded-2xl p-2 mt-[25px] cursor-pointer"
            onClick={handleSignIn}
            disabled={loading}
          >
            {loading ? (
              <ClipLoader size={20} />
            ) : (
              <p className="text-white">Sign In</p>
            )}
          </button>

          <p className="cursor-pointer text-gray-800" onClick={() => navigate('/signup')}>
            Don't have an account? <span className="border-b-2 border-b-black">Sign Up</span>
          </p>
        </div>

        <div className="md:w-[50%] h-full hidden lg:flex justify-center items-center bg-[#000000] flex-col gap-[10px] text-white text-[16px] font-semibold rounded-l-[30px] shadow-2xl shadow-black">
          <img src={logo} alt="brand" />
          <p className="text-white">Not Just A Platform, It's a VIBE</p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
