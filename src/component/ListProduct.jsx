import React, { useContext, useEffect, useState } from "react";
import "../component/styles/ListProduct.css";
import Button from "./Button";
import axios from "axios";
import { CircleLoader } from "react-spinners";
import { AppContext } from "../global/AppContext";

const ListProduct = () => {
  const [categories, setCategories] = useState(["All"]);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { dispatch } = useContext(AppContext);

  const categorieUrl = "https://fakestoreapi.com/products/categories";
  const productUrl = "https://fakestoreapi.com/products";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await axios.all([
          axios.get(categorieUrl),
          axios.get(productUrl),
        ]);
        setCategories(["All", ...catRes.data]);
        setAllProducts(prodRes.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Simplified filtering logic
  const filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  return (
    <section className="list-product">
      <div className="ListProduct_Header">
        <div className="Category_Nav">
          {/* Main Buttons (Showing first 4 + More) */}
          {categories.slice(0, 5).map((cat) => (
            <Button
              key={cat}
              text={cat}
              className={`nav-btn ${selectedCategory === cat ? "active-cat" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            />
          ))}

          <div
            className="dropdown-container"
            onMouseEnter={() => setShowAllCategories(true)}
            onMouseLeave={() => setShowAllCategories(false)}
          >
            <Button text="Categories ▾" className="see-more-btn" />
            {showAllCategories && (
              <div className="SeeAll_Drop">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className="drop-item"
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card-cons">
        {loading ? (
          <div className="Loading">
            <CircleLoader color="rgb(2, 185, 40)" />
          </div>
        ) : (
          <article className="Card_Wrapper">
            {filteredProducts.map((item) => (
              <div className="card" key={item.id}>
                <div className="img-box">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="card-text">
                  <span className="cat-label">{item.category}</span>
                  <h3>{item.title}</h3>
                  <div className="card-bottom">
                    <p className="price">${item.price.toFixed(2)}</p>
                    <button
                      className="cartbtn"
                      onClick={() =>
                        dispatch({ type: "ADD_TO_CART", payload: item })
                      }
                    >
                      Add to cart
                    </button>
                    {/* <Button text="Details" className="cartbtn" /> */}
                  </div>
                </div>
              </div>
            ))}
          </article>
        )}
      </div>
    </section>
  );
};

export default ListProduct;
