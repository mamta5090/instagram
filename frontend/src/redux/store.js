import { configureStore } from '@reduxjs/toolkit';

import userReducer from './userSlice';
import postReducer from './postSlice';    
import storyReducer from './storySlice';  
import loopReducer from './loopSlice';     
import messageReducer from './messageSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    post: postReducer,
    story: storyReducer,
    loop: loopReducer,
    message: messageReducer
  }
});

export default store;
