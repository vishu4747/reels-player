import React, { useState, useRef, useEffect } from "react";
import { videos } from "./videos";
import VideoItem from "./VideoItem";

export default function VideoScroller() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);

  // Optional: keyboard controls for desktop testing
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowDown") {
        const next = Math.min(activeIndex + 1, videos.length - 1);
        scrollToIndex(next);
      } else if (e.key === "ArrowUp") {
        const prev = Math.max(activeIndex - 1, 0);
        scrollToIndex(prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  const scrollToIndex = (i) => {
    const container = containerRef.current;
    const child = container.children[i];
    if (child) child.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="scroller" ref={containerRef}>
      {videos.map((src, idx) => (
        <div className="video-slot" key={idx}>
          <VideoItem
            src={src}
            index={idx}
            isActive={activeIndex === idx}
            onVisible={() => setActiveIndex(idx)}
          />
        </div>
      ))}
    </div>
  );
}
