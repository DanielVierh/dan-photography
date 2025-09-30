import React from "react";

const Hero = ({ image, text }) => {
  return (
    <div className="hero-element">
      <img src={`./images/${image.file_name}`} alt={image.name} />
      <p>{text}</p>
    </div>
  );
};

export default Hero;
