import {configureStore} from '@reduxjs/toolkit'
import userSlice from './userSlice'
import postSlice from './loopSlice'
import storySlice from './storySlice'
import loopSlice from './storySlice'
import messageSlice from './messageSlice'
export const store=configureStore({
    reducer:{
        user:userSlice,
        post:postSlice,
        story:storySlice,
        loop:loopSlice,
        message:messageSlice
    }
})
export default store