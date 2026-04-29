import React, { useEffect } from "react";
import "../component/styles/Detail.css";
import Header from "../component/Header";
import axios from "axios";
import { useParams } from "react-router-dom";

const DetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = React.useState([]);
  const [isLoading, setLoading] = React.useState(true);
  const BaseUrl = `https://api.escuelajs.co/api/v1/products/${id}`;

  const fetchDetail = async () => {
    try {
      const response = await axios.get(BaseUrl);
      setProduct(response.data);
      setLoading(false);
    } catch (error) {
      console.log("error:", error.mesage);
    }
  };
  useEffect(() => {
    fetchDetail();
  }, []);
  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }
  return (
    <div className="detail-con">
      <div className="comp-container">
        <Header />
        <div className="detail-holder">
          <div className="right">
            <img src={product.images} alt="" />
          </div>
          <div className="left">
            <div className="UP">
              <div>
                <h3>{product.title}</h3>
                <p>item code:s974330</p>
              </div>
              <div>
                <p>{product.description}</p>
                {/* <p>
                  Accept Chair Living Room Armchair Tub Side Chair Sofa <br />{" "}
                  Lounge Soft Velvet Upholostered Back for Dining Room/Cafe{" "}
                  <br />{" "}
                </p> */}
              </div>
            </div>
            <hr />
            <div className="MIDDLE">
              <div>
                {" "}
                <p>PRICE</p>
                <p>{product.price}</p>
              </div>
              <div>
                <p>COLOR</p>
                <select>
                  <option value="">GREEN</option>
                  <option value="">BLUE</option>
                  <option value="">RED</option>
                </select>
              </div>
              <div>
                {" "}
                <p>QUANTITY</p>
                <div className="sel-con">
                  <select>
                    <option value="">1</option>
                    <option value="">2</option>
                    <option value="">3</option>
                    <option value="">4</option>
                    <option value="">5</option>
                  </select>
                  <button className="add">ADD TO CART</button>
                </div>
              </div>
            </div>
            <hr />
            <div className="DOWN">
              <p>DETAILS</p>
              <p>DELIVERY</p>
              <p>RETURN</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
