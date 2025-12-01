import React, {useRef } from "react";
import "./VedioPlay.css";
import video from "../../assets/vedio.mp4";

const VedioPlay = ({ playState, setPlayState }) => {

  const player = useRef(null);

  const closePlayer = (e)=>{
    if (e.target === player.current) {
      setPlayState(false)
    }
  }

  return (
    <div className={`vedio-player ${playState ? "" : "hide"}`} ref={player} onClick={closePlayer}>
      <video autoPlay muted playsInline controls src={video}></video>
    </div>
  );
};

export default VedioPlay;
