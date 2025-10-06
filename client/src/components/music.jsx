// src\components\music.jsx
import React, { useState ,useEffect,useRef} from "react"
export const UpDateMuse = () => {
    console.log('update data ')
}
const RunMusic = () => {
  const arrMusic = [
    "/Blessed Pixels-songgpt.com.mp3",
    "/demo_music.mp3",
    "/Echoes of the Journey 1-songgpt.com.m4a",
    "/Echoes of the Journey 2-songgpt.com.m4a",
    "/1.mp3"
  ];
  const [index, setIndex] = useState(0);
  const audioRef = useRef(null);
  const nextMusic = () => {
    setIndex(index+1 == arrMusic.length ? 0 : index+1);
  };
  useEffect(() => {
    const playOnClick = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {
          console.log("Autoplay blocked, user must interact.");
        });
      }
    };
    document.body.addEventListener("click", playOnClick);
    return () => {
      document.body.removeEventListener("click", playOnClick);
    };
  }, []);
  return (
    <div>
      <audio
        ref={audioRef}
        className="music"
        src={"/music"+arrMusic[index]}
        onEnded={nextMusic}
        autoPlay
        controls
      />
    </div>
  );
};
export default RunMusic;