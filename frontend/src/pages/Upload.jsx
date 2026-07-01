import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoMdArrowRoundBack } from "react-icons/io";
import { CiSquarePlus } from "react-icons/ci";
import VideoPlayer from '../components/VideoPlayer';
import axios from 'axios'
import { setPostData } from '../redux/postSlice'
import { setLoopData } from '../redux/loopSlice'
import { setStoryData } from '../redux/storySlice'
import { useDispatch, useSelector } from 'react-redux';

const Upload = () => {
  const navigate = useNavigate();
  const [uploadType, setUploadType] = useState("post");

  const mediaInput = useRef();
  const [frontendMedia, setFrontendMedia] = useState(null);
  const [backendMedia, setBackendMedia] = useState(null);
  const [mediaType, setMediaType] = useState("");
  const [caption, setCaption] = useState(""); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  

  const dispatch = useDispatch();
  const { postData } = useSelector(state => state.post);
  const { loopData } = useSelector(state => state.loop);
  const { storyData } = useSelector(state => state.story);

  // Handle media selection
  const handleMedia = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type.includes("image")) {
      setMediaType("image");
    } else {
      setMediaType("video");
    }

    setBackendMedia(file);
    setFrontendMedia(URL.createObjectURL(file));
  };

  // Reset state after upload
  const resetUpload = () => {
    setFrontendMedia(null);
    setBackendMedia(null);
    setMediaType("");
    setCaption("");
    setError("");
    if (mediaInput.current) mediaInput.current.value = "";
  };

  // Upload Post
  const uploadPost = async () => {
    try {
      setLoading(true);
      setError("");
      const formData = new FormData();
      formData.append("caption", caption);
      formData.append("mediaType", mediaType);
      formData.append("media", backendMedia);

      const result = await axios.post(
        "http://localhost:8000/api/post/upload",
        formData,
        { withCredentials: true }
      );

      dispatch(setPostData([...(postData || []), result.data]));
      resetUpload();
      navigate("/");
    } catch (error) {
      setError(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // Upload Story
  const uploadStory = async () => {
    try {
      setLoading(true);
      setError("");
      const formData = new FormData();
      formData.append("mediaType", mediaType);
      formData.append("media", backendMedia);

      const result = await axios.post(
        "http://localhost:8000/api/story/upload",
        formData,
        { withCredentials: true }
      );  

     dispatch(setStoryData([...(storyData || []), result.data]));
      resetUpload();
      navigate("/");
    } catch (error) {
      setError(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // Upload Loop
  const uploadLoop = async () => {
    try {
      setLoading(true);
      setError("");
      const formData = new FormData();
      formData.append("caption", caption);
      formData.append("mediaType", mediaType);
      formData.append("media", backendMedia);

      const result = await axios.post(
        "http://localhost:8000/api/loop/upload",
        formData,
        { withCredentials: true }
      );

      dispatch(setLoopData([...(loopData || []), result.data]));
      resetUpload();
      navigate("/");
    } catch (error) {
      setError(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // Handle Upload
  const handleUpload = async () => {
    if (uploadType === "post") {
      uploadPost();   
    } else if (uploadType === "story") {
      uploadStory();
    } else {
      uploadLoop();
    }
  };

  return (
    <div className='w-full h-[100vh] bg-black flex flex-col items-center'>

      {/* Header */}
      <div className='w-full h-[80px] text-white flex flex-row items-center px-[20px] gap-[20px] '>
        <div className='text-white h-[25px] w-[25px] cursor-pointer'>
          <IoMdArrowRoundBack onClick={() => navigate(-1)} />
        </div>
        <div>
          <p className='text-white text-[20px] font-semibold'>Upload Media</p>
        </div>
      </div>

      {/* Tabs */}
      <div className='bg-white rounded-4xl justify-around gap-[10px] items-center h-[60px] w-[90%] max-w-[600px] flex flex-row'>

        <div
          className={`w-[28%] h-[80%] flex justify-center items-center text-[19px] cursor-pointer rounded-4xl transition-all
          ${uploadType === "post" ? "bg-black text-white shadow-2xl shadow-black" : "hover:bg-black hover:text-white"}`}
          onClick={() => setUploadType("post")}
        >
          Post
        </div>

        <div
          className={`w-[28%] h-[80%] flex justify-center items-center text-[19px] cursor-pointer rounded-4xl transition-all
          ${uploadType === "story" ? "bg-black text-white shadow-2xl shadow-black" : "hover:bg-black hover:text-white"}`}
          onClick={() => setUploadType("story")}
        >
          Story
        </div>

        <div
          className={`w-[28%] h-[80%] flex justify-center items-center text-[19px] cursor-pointer rounded-4xl transition-all
          ${uploadType === "loop" ? "bg-black text-white shadow-2xl shadow-black" : "hover:bg-black hover:text-white"}`}
          onClick={() => setUploadType("loop")}
        >
          Loop
        </div>
      </div>

      {/* Upload box */}
      {!frontendMedia &&
        <div className='w-[80%] max-w-[500px] h-[250px] bg-[#0e1316] border-gray-800 border-2 flex flex-col items-center justify-center gap-[8px] mt-[15vh] rounded-2xl cursor-pointer hover:bg-[#152028]'
          onClick={() => mediaInput.current.click()}>
          <input
            type="file"
            hidden
            ref={mediaInput}
            onChange={handleMedia}
            accept='image/*,video/*'
          />
          <CiSquarePlus className='text-white w-[25px] h-[25px] text-3xl cursor-pointer flex flex-col' />
          <div className='w-[25px] h-[25px] text-3xl cursor-pointer text-white'>
            Upload {uploadType}
          </div>
        </div>
      }

      {/* Preview */}
      {frontendMedia &&
        <div className='w-[80%] max-w-[500px] flex flex-col items-center justify-center mt-[15vh]'>
          {mediaType === "image" &&
            <img src={frontendMedia} className='h-[250px] rounded-2xl object-contain' alt="preview" />
          }

          {mediaType === "video" &&
            <VideoPlayer media={frontendMedia} />
          }

          {uploadType !== "story" &&
            <input
              type="text"
              className='w-full border-b-gray-400 border-b-2 outline-none px-[10px] text-white mt-[20px]'
              placeholder='Write caption'
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
            />
          }
        </div>
      }

      {/* Error message */}
      {error && <p className="text-red-500 mt-[10px]">{error}</p>}

      {/* Upload button */}
      {frontendMedia &&
        <button
          className={`px-[10px] w-[60%] max-w-[400px] py-[5px] h-[50px] mt-[50px] cursor-pointer rounded-2xl 
            ${loading ? "bg-gray-400" : "bg-white"}`}
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      }
    </div>
  )
}

export default Upload
