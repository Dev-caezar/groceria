import React, { useEffect, useState } from "react";
import "../component/styles/HeroPage.css";
import RightImg from "../assets/smiling-young-gardener-afro-american-guy-wearing-gardening-hat-holding-vegetable-basket-with-pumpkin-isolated-blue-wall.png";

const HeroPage = () => {
  const changeStateValue = ["Buy", "Sell", "Swap"];
  const [changeState, setChangeState] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setChangeState((prev) => (prev + 1) % changeStateValue.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="Hero_Holder">
      <article className="Hero_Holder_Left">
        <div className="hero_Info">
          <h3>We {changeStateValue[changeState]} Good Product</h3>
          <p>Start shopping from the finest selection of fresh products </p>
        </div>
      </article>
      <article className="Hero_Holder_Right">
        <img src={RightImg} alt="Hero Image" />
      </article>
    </div>
  );
};

export default HeroPage;
