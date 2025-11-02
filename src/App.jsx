import React, { useState } from "react";
import VideoScroller from "./VideoScroller";

export default function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="app-root">
      {!started ? (
        <div className="landing">
          <h1 className="title">Reels Demo</h1>
          <p className="subtitle">
            Click start to open Reels (this is the user gesture to enable
            playback with sound)
          </p>
          <button
            className="start-btn"
            onClick={() => {
              // user gesture
              setStarted(true);
              // small timeout to ensure Vite dev reloads or mobile gestures settle
              setTimeout(() => window.scrollTo(0, 0), 50);
            }}
          >
            Start Watching
          </button>
        </div>
      ) : (
        <VideoScroller />
      )}
    </div>
  );
}
