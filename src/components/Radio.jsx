import React from "react";
import "../style.css";

const Radio = () => {

    const streamUrl = "http://radio.sustainrelease.fr:8000/radio.mp3";

return (

<div className="radioPlayer">
    <audio controls preload="none">
        <source src={streamUrl} type="audio/mpeg" />
  
    </audio>
</div>
);
};

export default Radio;