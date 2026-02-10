<<<<<<< HEAD
import { useEffect, useState } from 'react';
=======
import { useEffect } from 'react';
>>>>>>> d8eeba568c2f9b1316e911fbc9b6c59312686a27
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { setUserData } from '../redux/userSlice';

const useCurrentUser = () => {
  const dispatch = useDispatch();
<<<<<<< HEAD
  const[error,setError]=useState("")
  //const{userData}=useSelector(state=>state.user)
=======
>>>>>>> d8eeba568c2f9b1316e911fbc9b6c59312686a27

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await axios.get(
<<<<<<< HEAD
          'http://localhost:8000/api/user/current',
=======
          'http://localhost/api/user/current',
>>>>>>> d8eeba568c2f9b1316e911fbc9b6c59312686a27
          { withCredentials: true }
        );
        dispatch(setUserData(result.data));
      } catch (error) {
        console.error(error);
      }
    };

    fetchUser();
  }, [dispatch]);


  return(
    <div>
        <h1>getCurrentUser</h1>
    </div>
  )
};

export default useCurrentUser;
