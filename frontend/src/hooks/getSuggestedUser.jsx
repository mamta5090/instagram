import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setSuggestedUsers } from '../redux/userSlice';

const useSuggestedUser = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector(state => state.user);

  useEffect(() => {
    if (!userData) return; // Wait until current user is loaded

    const fetchUser = async () => {
      try {
        const result = await axios.get(
          'http://localhost/api/user/suggested',
          { withCredentials: true }
        );
        dispatch(setSuggestedUsers(result.data));
      } catch (error) {
        console.error('Error fetching suggested user:', error);
      }
    };

    fetchUser();
  }, [dispatch, userData]);
  return(
    <div>
<h1>getSuggestedUser</h1>
    </div>
  )
};

export default useSuggestedUser;
