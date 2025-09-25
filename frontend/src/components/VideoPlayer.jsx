import React, { useRef, useState } from 'react'
import { FaVolumeMute } from "react-icons/fa";
import { VscUnmute } from "react-icons/vsc";

const VideoPlayer = ({ media }) => {
  const videoTag = useRef()
  const [isPlaying, setIsPlaying] = useState(true)
  const [mute, setMute] = useState(true) // start muted by default

  const handleClick = () => {
    if (isPlaying) {
      videoTag.current.pause()
      setIsPlaying(false)
    } else {
      videoTag.current.play()
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    setMute(prev => !prev)
  }

  return (
    <div className='h-[100px] relative cursor-pointer max-w-full rounded-2xl overflow-hidden'>
      <video
        ref={videoTag}
        src={media}
        autoPlay
        loop
        muted={mute}
        className='h-[100px] w-full object-cover rounded-2xl'
        onClick={handleClick}
      />

      {/* Mute/Unmute Button */}
      <div 
        className='absolute bottom-[10px] right-[10px] cursor-pointer bg-black/50 p-1 rounded-full'
        onClick={toggleMute}
      >
        {mute 
          ? <FaVolumeMute className='w-[20px] h-[20px] text-white' /> 
          : <VscUnmute className='w-[20px] h-[20px] text-white' />}
      </div>
    </div>
  )
}

export default VideoPlayer
