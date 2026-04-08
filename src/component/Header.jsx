import React from "react";
import "./styles/Header.css";
import Button from "../component/Button";
// import Vector from "../assets/Vector.png";
import goceria from "../assets/goceria.png";
import { IoCartOutline } from "react-icons/io5";

const Header = () => {
  return (
    <header>
      <img src={goceria} alt="logo"></img>
      <div className="holder">
        <h2>Home</h2>
        <Button text="stores" className="store" />
      </div>
      <div className="input-holder">
        <input type="text" placeholder="search for food items" />
        <Button text="search" className="search" />
      </div>

      <div className="holder">
        <IoCartOutline style={{ fontSize: "30px", color: "#02b928" }} />
        <Button text="Register" className="reg" />
        <Button text="Login" />
      </div>
    </header>
  );
};

export default Header;
