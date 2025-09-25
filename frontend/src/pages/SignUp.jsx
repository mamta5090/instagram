import React, { useEffect, useState } from 'react'
import logo2 from '../assets/logo2.png'
import logo from '../assets/logo.png'
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { ClipLoader } from "react-spinners";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';



const SignUp = () => {
    const [inputClicked,setInputClicked]=useState({
        name:false,
        username:false,
        email:false,
        password:false,
        error:false
    })

    const [showPassword,setShowPassword]=useState(false)
    const [name,setName]=useState("")
     const [email,setEmail]=useState("")
      const [password,setPassword]=useState("")
      const [userName,setUserName]=useState("")
    const navigate=useNavigate()
     const [error,setError]=useState("")
     const dispatch=useDispatch()

  const handleSignUp = async () => {
  try {
    const result = await axios.post('http://localhost:8000/api/auth/signup',
      {
        name,
        userName,
        email,
        password,
      },
      {
        withCredentials: true
      }
    );
    console.log("Sign up successful:", result.data);
    dispatch(setUserData(result.data))
  } catch (err) {
  const message = err?.response?.data?.message || "Something went wrong. Please try again.";
  console.error("Sign up failed:", message);
  setError(message);
}

};


  return (
    <div className='w-full h-screen bg-gradient-to-b from-black via-gray-700 to-black flex flex-col justify-center items-center'>

      <div className='w-[90%] lg:max-w-[60%] h-[600px] bg-white rounded-2xl flex justify-center items-center overflow-hidden border-2 border-[#1a1f23]'>

<div className='w-full lg:w-[50%] h-full bg-white flex flex-col items-center p-[10px] gap-[20px]'>
<div className='flex gap-[10px] items-center text-[20px] font-semibold mt-[40px]'>
    <span>Sign Up to</span>
    <img src={logo2} className='w-[70px] text-black'/>
</div>

<div className='relative items-center justify-start w-[90%] h-[50px] rounded-2xl mt-[30px] border-2 border-black'
 onClick={()=>setInputClicked({...inputClicked,name:true})}>
    <label htmlFor='name' className={`text-gray-700 absolute left-[20px] p-[5px] ${inputClicked.name?"top-[-20px] bg-white":""} `}> Enter Your Name</label>
        <input type="text" id='name' className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0' onChange={(e)=>setName(e.target.value)} value={name}/>
   
</div>

<div className='relative items-center justify-start border-black border-2 w-[90%] h-[50px] rounded-2xl' onClick={()=>setInputClicked({...inputClicked,email:true})}>
    <label htmlFor='email' className={`text-gray-700 absolute left-[20px] p-[5px] ${inputClicked.email?"top-[-20px] bg-white":""}`}>Enter Your Email </label>
 <input type="text" id='email' className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0' onChange={(e)=>setEmail(e.target.value)} value={email}/>
   
</div>

<div className='relative items-center justify-start border-black border-2 w-[90%] h-[50px] rounded-2xl' onClick={()=>setInputClicked({...inputClicked,username:true})}>
    <label htmlFor='username' className={`text-gray-700 absolute left-[20px] p-[5px] ${inputClicked.username?"top-[-20px] bg-white":""}`}>Enter Your UserName </label>
        <input type="text" id='username' className='w-[100%] h-[100%] rounded-2xl outline-none border-0' onChange={(e)=>setUserName(e.target.value)} value={userName}/>
   
</div>

<div className='relative items-center justify-start border-black border-2 w-[90%] h-[50px] rounded-2xl' onClick={() => setInputClicked({ ...inputClicked, password: true })}>
  <label htmlFor='password' className={`text-gray-700 absolute left-[20px] p-[5px] ${inputClicked.password ? "top-[-20px] bg-white" : ""}`}>
    Enter Your Password
  </label>
  
  <input
    type={showPassword ? 'text' : 'password'}
    id='password'
    className='w-[100%] h-[100%] rounded-2xl outline-none border-0 px-[20px]'
    onFocus={() => setInputClicked({ ...inputClicked, password: true })}
    onChange={(e)=>setPassword(e.target.value)} value={password}
  />

  {showPassword ? (
    <FaRegEyeSlash
      className='absolute cursor-pointer right-[20px] top-[15px]'
      onClick={() => setShowPassword(false)}
    />
  ) : (
    <FaRegEye
      className='absolute cursor-pointer right-[20px] top-[15px]'
      onClick={() => setShowPassword(true)}
    />
  )}
</div>
{error && <p className='text-red-500'>{error}</p>}
<button type="submit" className='flex justify-center items-center w-[60%] bg-black h-[8%] rounded-2xl p-2 mt-[25px] cursor-pointer' onClick={handleSignUp}>
  <p className='text-white'>Sign Up</p>
</button>

<p className="cursor-pointer text-gray-800" onClick={() => navigate("/signin")}>
  Already have an account? <span className="border-b-2 border-b-black">Sign In</span>
</p>

</div>


<div className='md:w-[50%] h-full hidden lg:flex justify-center items-center bg-[#000000] flex-col gap-[10px] text-white text-[16px] font-semibold rounded-l-[30px] shadow-2xl shadow-black'>
<img src={logo}/>
<p className='text-white '>Not Just A PlateForm , It's a VIBE</p>
</div>
      </div>
    </div>
  )
}

export default SignUp
