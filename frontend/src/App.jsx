import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import ForgetPassword from './pages/ForgetPassword';
import Home from './pages/Home';
import Profile from './pages/Profile';
import useCurrentUser from './hooks/getCurrentUser';
import useSuggestedUser from './hooks/getSuggestedUser';
import { useSelector } from 'react-redux';
import EditProfile from './pages/EditProfile';
import Upload from './pages/Upload'
import Messages from './pages/Messages';
import MessageArea from './pages/MessageArea';
//import getAllPost from './hooks/getAllPost';

const App = () => {
  useCurrentUser();
  useSuggestedUser();
  // getAllPost()
  const { userData } = useSelector((state) => state.user || {});

  return (
    <Routes>
      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to="/signin" replace />}
      />

      <Route
        path="/signup"
        element={!userData ? <SignUp /> : <Navigate to="/signin" replace />}
      />
      <Route
        path="/signin"
        element={!userData ? <SignIn /> : <Navigate to="/" replace />}
      />

    
      <Route
        path="/forget"
        element={!userData ? <ForgetPassword /> : <Navigate to="/" replace />}
      />

        <Route path="/profile/:username" element={<Profile />} />

      <Route
        path="*"
        element={<Navigate to={userData ? '/' : '/signin'} replace />}
      />

      <Route path='/editprofile' element={userData? <EditProfile/> :<Navigate to="/signin" replace/>}/>

      <Route path='/upload' element={userData? <Upload/> :<Navigate to="/signin" replace/>}/>
      <Route path='/messages' element={userData? <Messages/>: <Navigate to="/signin" replace/>}/>
      <Route path='/messageArea' element={userData? <MessageArea/> :<Navigate to="/signin" replace/>}/>
        {/* <Route path='/getAll' element={userData? <GetAllPost/> :<Navigate to="/signin" replace/>}/> */}
    </Routes>
  );
};

export default App;
