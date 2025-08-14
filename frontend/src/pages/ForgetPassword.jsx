import axios from 'axios';
import React, { useState } from 'react';


const ForgetPassword = () => {
  const [step, setStep] = useState(1);
  const [inputClicked, setInputClicked] = useState({
    email: false,
    otp: false,
    newPassword: false,
    confirmNewPassword: false,
    error:false
  });

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const[error,setError]=useState("")

  const handleStep1=async()=>{
    try {
        const result=await axios.post('http://localhost:8000/api/auth/sendOtp',{email},{withCredentials:true})
        console.log(result.data)
        setStep(2)
    } catch (err) {
  const message = err?.response?.data?.message || "Something went wrong. Please try again.";
  console.error("Sign in failed:", message);
  setError(message);
}
  }

   const handleStep2 = async () => {
  try {
   const result = await axios.post('http://localhost:8000/api/auth/verifyOtp',{ email, otp },{ withCredentials: true });
console.log("Email:", email);
console.log("OTP:", otp);
console.log(result)
    if (result.data.success) {
      setStep(3);
    } else {
      alert("Invalid OTP");
    }
  }catch (err) {
  const message = err?.response?.data?.message || "Something went wrong. Please try again.";
  console.error("Sign in failed:", message);
  setError(message);
}
  
};


    const handleStep3=async()=>{
    try {
        if(newPassword!==confirmNewPassword){
            return console.log("password does not match")
        }
        const result=await axios.post('http://localhost:8000/api/auth/resetPassword',{ email, password: newPassword },{ withCredentials: true });
console.log(result)
console.log("newPassword:", newPassword);
console.log("confirmNewPassword:", confirmNewPassword);
    } catch (err) {
  const message = err?.response?.data?.message || "Something went wrong. Please try again.";
  console.error("Sign in failed:", message);
  setError(message);
}
  }

  return (
    <div className='w-full h-screen bg-gradient-to-b from-black via-gray-700 to-black flex flex-col justify-center items-center'>

      {/* Step 1: Enter Email */}
      {step === 1 && (
        <div className='w-[90%] h-[500px] max-w-[500px] bg-white rounded-2xl p-8 shadow-md'>
          <h2 className='text-[30px] font-semibold text-center mb-6'>Forgot Password</h2>

          <div
            className='relative w-full h-[50px] border-2 border-black rounded-2xl mb-6'
            onClick={() => setInputClicked({ ...inputClicked, email: true })}
          >
            <label
              htmlFor='email'
              className={`absolute left-[20px] p-[5px] text-gray-700 transition-all duration-200 ${
                inputClicked.email || email ? 'top-[-20px] bg-white text-sm' : 'top-[10px]'
              }`}
            >
              Enter Your Email
            </label>
            <input
              type='text'
              id='email'
              className='w-full h-full rounded-2xl px-[20px] outline-none border-0'
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              autoComplete='off'
            />
          </div>
{error && <p className='text-red-600'>{error}</p>}
          <button type="submit" className='w-full bg-black text-white py-2 rounded-xl hover:bg-gray-900 transition'
          onClick={handleStep1}>
            <p className='text-white'>Send OTP</p>
          </button>
        </div>
      )}

      {/* Step 2: OTP Verification */}
      {step === 2 && (
        <div className='w-[90%] max-w-[500px] bg-white rounded-2xl p-8 shadow-md'>
          <h2 className='text-[24px] font-semibold text-center mb-6'>Verify OTP</h2>
          <p className='text-center text-sm mb-4 text-gray-700'>
            OTP has been sent to <strong>{email}</strong>
          </p>
          <div
            className='relative w-full h-[50px] border-2 border-black rounded-2xl mb-6'
            onClick={() => setInputClicked({ ...inputClicked, otp: true })}
          >
            <label
              htmlFor='otp'
              className={`absolute left-[20px] p-[5px] text-gray-700 transition-all duration-200 ${
                inputClicked.otp || otp ? 'top-[-20px] bg-white text-sm' : 'top-[10px]'
              }`}
            >
              Enter Your OTP
            </label>
            <input
              type='text'
              id='otp'
              className='w-full h-full rounded-2xl px-[20px] outline-none border-0'
              onChange={(e) => setOtp(e.target.value)}
              value={otp}
              autoComplete='off'
            />
          </div>
          {error && <p className='text-red-600'>{error}</p>}
          <button
            className='w-full bg-black text-white py-2 rounded-xl hover:bg-gray-900 transition'
             onClick={handleStep2}>
          
            Verify OTP
          </button>
        </div>
      )}

      {/* Step 3: Reset Password */}
      {step === 3 && (
        <div className='w-[90%] max-w-[500px] bg-white rounded-2xl p-8 shadow-md'>
          <h1 className='text-black font-semibold text-2xl mb-6'>Reset Password</h1>

          {/* New Password Field */}
          <div
            className='relative w-full h-[50px] border-2 rounded-2xl mb-6'
            onClick={() => setInputClicked({ ...inputClicked, newPassword: true })}
          >
            <label
              htmlFor='newPassword'
              className={`absolute left-[20px] p-[5px] transition-all duration-200 ${
                inputClicked.newPassword || newPassword ? 'top-[-20px] bg-white text-sm' : 'top-[10px]'
              }`}
            >
              Enter New Password
            </label>
            <input
              type='password'
              id='newPassword'
              className='w-full h-full rounded-2xl px-[20px] outline-none border-0'
              onChange={(e) => setNewPassword(e.target.value)}
              value={newPassword}
            />
          </div>

          {/* Confirm Password Field */}
          <div
            className='relative w-full h-[50px] border-2 rounded-2xl mb-6'
            onClick={() => setInputClicked({ ...inputClicked, confirmNewPassword: true })}
          >
            <label
              htmlFor='confirmNewPassword'
              className={`absolute left-[20px] p-[5px] transition-all duration-200 ${
                inputClicked.confirmNewPassword || confirmNewPassword ? 'top-[-20px] bg-white text-sm' : 'top-[10px]'
              }`}
            >
              Confirm New Password
            </label>
            <input
              type='password'
              id='confirmNewPassword'
              className='w-full h-full rounded-2xl px-[20px] outline-none border-0'
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              value={confirmNewPassword}
            />
          </div>
{error && <p className='text-red-600'>{error}</p>}
          <button className='w-full bg-black text-white py-2 rounded-xl hover:bg-gray-900 transition'
           onClick={handleStep3}>
            Reset Password
          </button>
        </div>
      )}
    </div>
  );
};

export default ForgetPassword;
