import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import VideoPlayer from "./VideoPlayer";
import { videos } from "../videos";

const Reels = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide">
      {videos.map((video, index) => (
        <ReelItem
          key={index}
          src={video}
          index={index}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
        />
      ))}
    </div>
  );
};

const ReelItem = ({ src, index, activeIndex, setActiveIndex }) => {
  const { ref, inView } = useInView({ threshold: 0.8 });

  useEffect(() => {
    if (inView) setActiveIndex(index);
  }, [inView]);

  return (
    <div
      ref={ref}
      className="h-screen w-full snap-start flex items-center justify-center bg-black"
    >
      <VideoPlayer src={src} isActive={activeIndex === index} />
    </div>
  );
};

export default Reels;
