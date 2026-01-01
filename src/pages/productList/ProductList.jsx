import "./productList.css"; // Or productList.css
import { DataGrid } from "@mui/x-data-grid";
import { DeleteOutline } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function ProductList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    if (savedProducts) {
      const parsed = JSON.parse(savedProducts);
      // Format for table consistency
      const formatted = parsed.map((product) => ({
        id: product.id,
        name: product.name || "Unnamed Product",
        image: product.image || "https://via.placeholder.com/100?text=No+Image",
        stock: product.stock || 0,
        price: product.price || "$0.00",
        active: product.active !== false, // true if "Yes"
      }));
      setData(formatted);
    }
  }, []);

  const handleDelete = (id) => {
    const updated = data.filter((item) => item.id !== id);
    setData(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };

  const columns = [
    { field: "id", headerName: "ID", width: 100 },
    {
      field: "product",
      headerName: "Product",
      width: 250,
      renderCell: (params) => (
        <div className="productListItem">
          <img
            className="productListImg"
            src={params.row.image}
            alt={params.row.name}
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/80?text=No+Img";
            }}
          />
          {params.row.name}
        </div>
      ),
    },
    { field: "stock", headerName: "Stock", width: 150 },
    { field: "price", headerName: "Price", width: 150 },
    {
      field: "status",
      headerName: "Status",
      width: 130,
      renderCell: (params) => (
        <span
          className={`productListStatus ${
            params.row.active ? "active" : "inactive"
          }`}
        >
          {params.row.active ? "In Stock" : "Out of Stock"}
        </span>
      ),
    },
    {
      field: "action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => (
        <div className="productListAction">
          <Link to={`/product/${params.row.id}`}>
            <button className="productListEdit">Edit</button>
          </Link>
          <DeleteOutline
            className="productListDelete"
            onClick={() => handleDelete(params.row.id)}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="productList">
      <div className="productListTitleContainer">
        <h1 className="productListTitle">Product List</h1>
        <Link to="/newProduct">
          <button className="productListAddButton">Create New Product</button>
        </Link>
      </div>

      {data.length === 0 ? (
        <div style={{ padding: "40px", textAlign: "center", color: "#666" }}>
          <p>No products yet.</p>
          <p>Create your first product!</p>
        </div>
      ) : (
        <DataGrid
          rows={data}
          disableSelectionOnClick
          columns={columns}
          pageSize={8}
          rowsPerPageOptions={[8, 20]}
          checkboxSelection
          autoHeight
        />
      )}
    </div>
  );
}
