import { useState } from "react";
import "./newProduct.css"; // You can reuse newUser.css or create this

export default function NewProduct() {
  const [preview, setPreview] = useState(
    "https://via.placeholder.com/300?text=Upload+Product+Image"
  );
  const [imageBase64, setImageBase64] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 3 * 1024 * 1024) {
      // Limit to 3MB
      alert("Image too large! Please choose under 3MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setImageBase64(reader.result); // Save as Base64
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const newProduct = {
      id: Date.now(),
      name: formData.get("name"),
      stock: Number(formData.get("stock")),
      price: "$" + Number(formData.get("price") || 0).toFixed(2),
      active: formData.get("active") === "true",
      image: imageBase64 || "https://via.placeholder.com/300?text=No+Image",
    };

    // Save to localStorage (same as users, but separate key)
    const existingProducts = JSON.parse(
      localStorage.getItem("products") || "[]"
    );
    existingProducts.push(newProduct);
    localStorage.setItem("products", JSON.stringify(existingProducts));

    alert("Product created successfully!\nGo to Product List to see it.");

    e.target.reset();
    setPreview("https://via.placeholder.com/300?text=Upload+Product+Image");
    setImageBase64("");
  };

  return (
    <div className="newProduct">
      <h1 className="newProductTitle">New Product</h1>
      <form className="newProductForm" onSubmit={handleSubmit}>
        {/* Left: Product Image */}
        <div className="newProductLeft">
          <label className="newProductImageLabel">Image</label>
          <label className="newProductImageWrapper">
            <img
              src={preview}
              alt="Product preview"
              className="newProductImage"
            />
            <div className="newProductImageOverlay">↑ Upload</div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="newProductImageInput"
              required // Optional: make image required
            />
          </label>
        </div>

        {/* Right: Fields */}
        <div className="newProductRight">
          <div className="newProductItem">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter product Name"
              required
            />
          </div>

          <div className="newProductItem">
            <label>Stock</label>
            <input
              type="number"
              name="stock"
              placeholder="200"
              min="0"
              required
            />
          </div>

          <div className="newProductItem">
            <label>Price</label>
            <input
              type="number"
              step="0.01"
              name="price"
              placeholder="e.g 123.00"
              min="0"
              required
            />
          </div>

          <div className="newProductItem fullWidth">
            <label>In Stock</label>
            <select
              className="newProductSelect"
              name="active"
              defaultValue="true"
            >
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>

          <button className="newProductButton" type="submit">
            Create
          </button>
        </div>
      </form>
    </div>
  );
}
