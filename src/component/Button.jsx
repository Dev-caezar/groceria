import React from "react";
import "./styles/Button.css";

const Button = ({ text, styling, className, onClick, style, onMouseEnter }) => {
  return (
    <div>
      <button
        style={style}
        className={`button ${styling} ${className || ""}`}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
      >
        {text}
      </button>
    </div>
  );
};

export default Button;
