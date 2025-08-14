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
