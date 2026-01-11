// src/components/Price.js
import product from "../product";

// Component that displays product price
const Price = () => {
  return <p className="text-success fw-bold">{product.price}</p>;
};

export default Price;
