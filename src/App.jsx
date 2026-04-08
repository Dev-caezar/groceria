import React from "react";
import "./App.css";
import Cart from "./component/Cart";
import Button from "./component/Button"
import { useEffect, useState } from "react";
import axios from "axios"
import Header from "./component/Header";

const App = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const fetchData = async () => {
    try {
      const res = await axios.get("https://api.escuelajs.co/api/v1/products");
      // if (!res.ok) throw new Error("Failed to fetch products");
      // const data = await res.json();
      setProducts(res.data);
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  // if (isLoading) {
  //   return <div className="loading">Loading...</div>;
  // }
  return (
    <div className="Container">
      <div className="Comp-holder">
        <Header />
        <main>
          <div className="body-container">
            <div className="hero">
              <h3>All Products</h3>
              <p>
                Start shopping from the <br /> finest selection of fresh
                products{" "}
              </p>
            </div>

            {isLoading ? (
              <div className="loading">Loading <span></span><span></span><span></span><span></span><span></span></div>
            ) : (
              <div className="card-cons">
                {products.map((item, index) => (
                  <div className="card" key={index}>
                    <img src={item.images} alt={item.name} />
                    <div className="card-text">
                      <h3>{item.title}</h3>
                      <p>${item.price}</p>
                      <Button text="Add to Cart" className="cartbtn" />
                    </div>
                  </div>
                ))}{" "}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;



