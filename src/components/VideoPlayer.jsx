import { useEffect, useRef } from "react";
import shaka from "shaka-player";
import { Heart, MessageCircle, Share2 } from "lucide-react";

const VideoPlayer = ({ src, isActive }) => {
  const videoRef = useRef(null);
  const playerRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const player = new shaka.Player(video);
    playerRef.current = player;

    // Required for iOS inline playback
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    player
      .load(src)
      .then(() => console.log("Video loaded"))
      .catch((err) => console.error("Error loading video", err));

    return () => {
      player.destroy();
    };
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (isActive) {
      video.play().catch((e) => console.log("Autoplay error:", e));
    } else {
      video.pause();
    }
  }, [isActive]);

  return (
    <div className="relative h-screen w-full flex items-center justify-center">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        controls
        playsInline
        preload="auto"
      />

      {/* Floating Reels-style buttons */}
      <div className="absolute right-4 bottom-24 flex flex-col items-center space-y-6 text-white">
        <button className="flex flex-col items-center">
          <Heart size={28} />
          <span className="text-xs mt-1">1.2K</span>
        </button>
        <button className="flex flex-col items-center">
          <MessageCircle size={28} />
          <span className="text-xs mt-1">320</span>
        </button>
        <button className="flex flex-col items-center">
          <Share2 size={28} />
          <span className="text-xs mt-1">Share</span>
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;
