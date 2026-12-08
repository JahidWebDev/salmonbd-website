import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { slug } = useParams();

  return (
    <div>
      <h1>Product Details</h1>
      <p>{slug}</p>
    </div>
  );
};

export default ProductDetails;