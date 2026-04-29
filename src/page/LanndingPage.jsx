import { useContext } from "react";
import Header from "../component/Header";
import HeroPage from "../component/HeroPage";
import ListProduct from "../component/ListProduct";

const Landingpage = () => {
  console.log(name);
  return (
    <div style={{ width: "100%", height: "auto" }}>
      <Header />
      <HeroPage />
      <ListProduct />
    </div>
  );
};

export default Landingpage;
