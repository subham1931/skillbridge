// import React, { useRef, useState } from "react";
import { Play, Pause } from "lucide-react"; // using lucide icons
import videoThumbnail from "../assets/videoThumbnail.png"; // Placeholder image

const VideoBox = () => {
//   const videoRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);

//   const togglePlay = () => {
//     if (isPlaying) {
//       videoRef.current.pause();
//     } else {
//       videoRef.current.play();
//     }
//     setIsPlaying(!isPlaying);
//   };

  return (
    <div className="relative flex justify-center items-center w-full md:w-[1227px]  mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Video */}
      {/* <video
        ref={videoRef}
        className="w-full h-full object-cover rounded-lg"
        src="/video.mp4" // replace with your video file path
        muted
      /> */}

      <img src={videoThumbnail} alt="" className="w-full h-[509px] object-cover rounded-lg"/>

      {/* Play/Pause Button Overlay */}
      {/* <button
        onClick={togglePlay}
        className="absolute bg-white/70 hover:bg-white p-4 rounded-full shadow-lg transition"
      >
        {isPlaying ? (
          <Pause className="w-6 h-6 text-black" />
        ) : (
          <Play className="w-6 h-6 text-black" />
        )}
      </button> */}
    </div>
  );
};

export default VideoBox;
