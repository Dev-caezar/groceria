import "./styles/Header.css";
import Button from "../component/Button";
import goceria from "../assets/goceria.png";
import { IoCartOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../global/AppContext";

const Header = () => {
  const { cart } = useContext(AppContext);
  console.log(cart.length);
  return (
    <header>
      <article className="Header_Wrapper">
        <div className="Header_Wrapper_Left">
          <img src={goceria} alt="logo" />
          <div className="holder">
            <NavLink to="/" style={{ textDecoration: "none", color: "black" }}>
              <nav>Home</nav>
            </NavLink>
            <Button text="stores" className="store" />
          </div>
          <div className="input-holder">
            <input type="text" placeholder="search for food items" />
            <Button text="search" className="search" />
          </div>
        </div>

        <div className="holder">
          <IoCartOutline style={{ fontSize: "30px", color: "#02b928" }} />
          <span>{cart.length}</span>
          <Button text="Register" className="reg" />
          <Button text="Login" />
        </div>
      </article>
    </header>
  );
};

export default Header;
