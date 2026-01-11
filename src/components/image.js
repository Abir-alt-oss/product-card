// src/components/Image.js
import product from "../product";

// Component that displays product image
const Image = () => {
  return (
    <img src={product.image} alt={product.name} className="img-fluid rounded" />
  );
};

export default Image;
