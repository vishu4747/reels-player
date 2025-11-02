import React, { useEffect, useRef } from "react";

/*
 VideoItem responsibilities:
 - render full-screen video element
 - detect when it becomes visible (intersection observer) and notify parent via onVisible
 - when visible (the parent sets isActive prop), we attempt to play; otherwise pause
 - sets playsInline and webkit-playsinline for iOS
*/

export default function VideoItem({ src, index, isActive, onVisible }) {
  const ref = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    // IntersectionObserver to detect which item is in viewport
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            onVisible && onVisible(index);
          }
        }
      },
      { threshold: [0.6, 0.7, 0.8] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [index, onVisible]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // ensure inline playback on iOS
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");

    if (isActive) {
      // try to play (Start button already used as user gesture)
      v.play().catch((err) => {
        // If autoplay blocked, you may choose to set muted true and play then unmute on user tap
        console.warn("play() rejected", err);
      });
    } else {
      try {
        v.pause();
        // optional: reset currentTime if you want to start from beginning when revisited
        // v.currentTime = 0;
      } catch (e) {}
    }
  }, [isActive]);

  return (
    <div ref={ref} className="video-item">
      <video
        ref={videoRef}
        className="video-el"
        src={src}
        controls
        preload="auto"
        playsInline
        // don't set muted — Start button is the gesture for allowing sound
      />
      {/* Floating controls UI */}
      <div className="floating-ui">
        <button className="icon-btn">
          ❤ <span className="count">1.2K</span>
        </button>
        <button className="icon-btn">
          💬 <span className="count">320</span>
        </button>
        <button className="icon-btn">
          ↗ <span className="count">Share</span>
        </button>
      </div>
    </div>
  );
}
