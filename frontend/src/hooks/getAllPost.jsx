// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { setPostData } from '../redux/postSlice';
// import axios from 'axios';

// const getAllPost = () => {
//   const dispatch = useDispatch();
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchPost = async () => {
//       try {
//         const result = await axios.get("http://localhost:8000/api/post/getAll", {
//           withCredentials: true
//         });
//          console.log("Fetched posts:", result.data);
//         dispatch(setPostData(result.data));
//       } catch (err) {
//         console.error("Error fetching posts:", err);
//         setError("Failed to fetch posts");
//       }
//     };

//     fetchPost();
//   }, [dispatch]);

//   return (
//     <div>
//       {error && <p className="text-red-500">{error}</p>}
//     </div>
//   );
// };

// export default getAllPost;
