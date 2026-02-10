import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setPostData } from "../redux/postSlice";
import axios from "axios";

const useGetAllPost = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // Added loading state

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const result = await axios.get(
          "http://localhost:8000/api/post/getAll",
          { withCredentials: true }
        );
        dispatch(setPostData(result.data));
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch posts");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [dispatch]);

  return { error, loading }; // Return loading here
};

export default useGetAllPost;