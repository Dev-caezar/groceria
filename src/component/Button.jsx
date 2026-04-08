import React from "react";
import "./styles/Button.css";

const Button = ({ text, styling, className }) => {
  return (
    <div>
      <button className={`button ${styling} ${className || ""}`}>
        {text}
      </button>
    </div>
  );
};

export default Button;
