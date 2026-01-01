import "./product.css";
import { Publish } from "@mui/icons-material";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Product() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const products = JSON.parse(localStorage.getItem("products") || "[]");
    const foundProduct = products.find((p) => p.id.toString() === productId);
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      alert("Product not found!");
      navigate("/products");
    }
  }, [productId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const products = JSON.parse(localStorage.getItem("products") || "[]");
    const updatedProducts = products.map((p) =>
      p.id.toString() === productId ? { ...p, ...product } : p
    );
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    alert("Product updated successfully!");
  };

  if (!product) {
    return <div className="product">Loading product...</div>;
  }

  return (
    <div className="product">
      <div className="productTitleContainer">
        <h1 className="productTitle">Product</h1>
        <Link to="/newProduct">
          <button className="productAddButton">Create</button>
        </Link>
      </div>

      <div className="productTop">
        <div className="productTopRight">
          <div className="productInfoTop">
            <img
              src={product.img}
              alt={product.name}
              className="productInfoImg"
            />
            <span className="productName">{product.name}</span>
          </div>
          <div className="productInfoBottom">
            <div className="productInfoItem">
              <span className="productInfoKey">id:</span>
              <span className="productInfoValue">{product.id}</span>
            </div>
            <div className="productInfoItem">
              <span className="productInfoKey">stock:</span>
              <span className="productInfoValue">{product.stock}</span>
            </div>
            <div className="productInfoItem">
              <span className="productInfoKey">price:</span>
              <span className="productInfoValue">{product.price}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="productBottom">
        <form className="productForm" onSubmit={handleSubmit}>
          <div className="productFormLeft">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
            />
            <label>Stock</label>
            <input
              type="number"
              name="stock"
              value={product.stock}
              onChange={handleChange}
            />
            <label>Price</label>
            <input
              type="text"
              name="price"
              value={product.price}
              onChange={handleChange}
            />
          </div>
          <div className="productFormRight">
            <div className="productUpload">
              <img src={product.img} alt="" className="productUploadImg" />
              <label htmlFor="file">
                <Publish className="productUploadIcon" />
              </label>
              <input type="file" id="file" style={{ display: "none" }} />
            </div>
            <button className="productButton" type="submit">
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
