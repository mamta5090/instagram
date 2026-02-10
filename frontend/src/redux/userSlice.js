import {createSlice} from '@reduxjs/toolkit'

<<<<<<< HEAD
const userSlice = createSlice({
  name: "user",
  initialState: {
    userData: null,
    suggestedUsers: []
  },
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
    setSuggestedUsers: (state, action) => {
      state.suggestedUsers = action.payload;
    }
  }
});
=======
const userSlice=createSlice({
    name:"user",
    initialState:{
        userData:null,
        suggestedUsers:null,
        profileData:null
    },
    reducers:{
        setUserData:(state,action)=>{
            state.userData=action.payload
        },
        setSuggestedUsers:(state,action)=>{
            state.suggestedUsers=action.payload
        },
        setProfileData:(state,action)=>{
            state.profileData=action.payload
        },
    }
})
>>>>>>> d8eeba568c2f9b1316e911fbc9b6c59312686a27

export const {setUserData,setSuggestedUsers,setProfileData}=userSlice.actions
export default userSlice.reducer