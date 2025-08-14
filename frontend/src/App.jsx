// App.js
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

const App = () => {
  // run your global hooks (they can dispatch and update the store)
  useCurrentUser();
  useSuggestedUser();

  // read from redux store
  const { userData } = useSelector((state) => state.user || {});

  return (
    <Routes>
      {/* home (root) */}
      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to="/signin" replace />}
      />

      {/* signup / signin (if logged in, redirect to home) */}
      <Route
        path="/signup"
        element={!userData ? <SignUp /> : <Navigate to="/" replace />}
      />
      <Route
        path="/signin"
        element={!userData ? <SignIn /> : <Navigate to="/" replace />}
      />

      {/* forget password */}
      <Route
        path="/forget"
        element={!userData ? <ForgetPassword /> : <Navigate to="/" replace />}
      />

      {/* profile (protected) */}
      <Route
        path="/profile/:userName"
        element={userData ? <Profile /> : <Navigate to="/signin" replace />}
      />

      {/* fallback */}
      <Route
        path="*"
        element={<Navigate to={userData ? '/' : '/signin'} replace />}
      />
    </Routes>
  );
};

export default App;
