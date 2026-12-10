import React, { useEffect, useState } from "react";
import "../Styles/Products.css";
import ProductCard from "../Components/ProductCard";
import { getProducts } from "../Service/ProductService";

const Products = () => {
  const [cart, setCart] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  
  const handleAddToCart = (product) => {
    setCart((previousCart) => previousCart + 1);

    console.log(product.title + " added to cart");
  };

  
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProducts();

        setProducts(data);
      } catch (error) {
        setError("Unable to fetch products");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="product_container">
      <h2 className="cart_counter">Cart: {cart}</h2>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.title}
          cartAdd={() => handleAddToCart(product)}
          price={product.price}
          category={product.category}
          image={product.thumbnail}
        />
      ))}
    </div>
  );
};

export default Products;
