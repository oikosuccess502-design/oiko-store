import React from "react";
import "../Styles/ProductCard.css";

const ProductCard = (props) => {
  return (
    <div className="card_container">
      <div className="card_image">
        <img src={props.image} width={100} height={100} alt={props.name} />
      </div>
      <div className="card_name">
        <h3>{props.name}</h3>
      </div>
      <div className="card_price ">
        <p>{props.price}</p>
      </div>
      <div className="card_category">
        <p>{props.category}</p>
      </div>
      <button onClick={props.cartAdd} className="card_button ">
         Add To Cart
      </button>
    </div>
  );
};

export default ProductCard;
