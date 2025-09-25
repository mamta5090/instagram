import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";
import dp from "../assets/dp.webp";
import { FaImage } from "react-icons/fa6";
import { IoMdSend } from "react-icons/io";
import SenderMessage from "../components/SenderMessage";
import { GrDocumentUpload } from "react-icons/gr";
import axios from "axios";
import { setMessages } from "../redux/messageSlice";

const MessageArea = () => {
  const user = useSelector((state) => state.user.userData);
  const { selectedUser, messages } = useSelector((state) => state.message);
  const { userName } = useParams();
  const imageInput = useRef();
  const documentInput = useRef();
  const [input, setInput] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);

  // Handle Image Selection
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBackendImage(file);
      setFrontendImage(URL.createObjectURL(file));
    }
  };

  // Handle Message Sending
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input && !backendImage) return;
    if (!selectedUser) return;

    try {
      const formData = new FormData();
      formData.append("message", input);
      if (backendImage) {
        formData.append("image", backendImage);
      }

      const result = await axios.post(
        `http://localhost:8000/api/message/send/${selectedUser._id}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      dispatch(setMessages([...(messages || []), result.data]));
      setInput("");
      setFrontendImage(null);
      setBackendImage(null);
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch Messages
  const getAllMessages = async () => {
    if (!selectedUser?._id) return;
    try {
      const result = await axios.get(
        `http://localhost:8000/api/message/getAll/${selectedUser._id}`,
        { withCredentials: true }
      );
      dispatch(setMessages(result.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllMessages();
  }, [selectedUser?._id]);

  return (
    <div className="w-full h-[100vh] bg-black relative">
      {/* Header */}
      <div className="flex items-center gap-[15px] px-[20px] py-[10px] fixed top-0 z-[100] bg-black w-full">
        <IoMdArrowRoundBack
          className="text-white w-[25px] h-[25px] cursor-pointer"
          onClick={() => navigate(-1)}
        />
        <p className="text-white">{selectedUser?.name || "Select a chat"}</p>
      </div>

      {/* Profile Image */}
      {selectedUser && (
        <div
          className="absolute w-[50px] h-[50px] border-2 border-black rounded-full overflow-hidden top-[45px]"
          onClick={() => navigate(`/profile/${selectedUser?.userName}`)}
        >
          <img
            src={selectedUser?.profileImage || dp}
            alt="profile"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Messages */}
      <div className="w-full h-[80%] pt-[100px] pb-[120px] lg:pb-[15px] px-[40px] flex flex-col gap-[20px] overflow-auto bg-black">
        {messages && messages.length > 0 ? (
          messages.map((msg, index) => (
            <SenderMessage key={index} message={msg} user={user} />
          ))
        ) : (
          <p className="text-gray-400 text-center">No messages yet</p>
        )}
      </div>

      {/* Message Input */}
      <div className="w-full h-[60px] fixed bottom-0 flex justify-center items-center bg-black z-[100]">
        <form
          className="w-[90%] max-w-[800px] h-[80%] rounded-full bg-gray-700 flex items-center px-[15px] gap-3 relative"
          onSubmit={handleSendMessage}
        >
          {/* Image Preview */}
          {frontendImage && (
            <div className="w-[100px] h-[100px] rounded-2xl absolute top-[-120px] right-[10px] overflow-hidden shadow-lg">
              <img
                src={frontendImage}
                alt="preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Hidden File Inputs */}
          <input
            accept="image/*"
            ref={imageInput}
            type="file"
            className="hidden"
            onChange={handleImage}
          />
          <input
            ref={documentInput}
            type="file"
            className="hidden"
            onChange={(e) =>
              console.log("Document selected:", e.target.files[0])
            }
          />

          {/* Message Input */}
          <input
            type="text"
            placeholder="Message"
            className="flex-1 h-full bg-transparent px-3 text-[16px] text-white outline-none"
            onChange={(e) => setInput(e.target.value)}
            value={input}
          />

          {/* Document Upload */}
          <div
            className="text-white cursor-pointer"
            onClick={() => documentInput.current.click()}
          >
            <GrDocumentUpload />
          </div>

          {/* Send Button */}
          {(input || frontendImage) && (
            <button
              type="submit"
              className="w-[35px] h-[35px] flex items-center justify-center rounded-full bg-gradient-to-br from-[#9500ff] to-[#ff0095]"
            >
              <IoMdSend className="w-[22px] h-[22px] text-white" />
            </button>
          )}

          {/* Image Upload Icon */}
          <FaImage
            className="w-[22px] h-[22px] text-white cursor-pointer"
            onClick={() => imageInput.current.click()}
          />
        </form>
      </div>
    </div>
  );
};

export default MessageArea;
