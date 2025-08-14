import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { setUserData } from '../redux/userSlice';

const useCurrentUser = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await axios.get(
          'http://localhost/api/user/current',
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
