import "./userList.css";
import { DataGrid } from "@mui/x-data-grid";
import { DeleteOutline } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function UserList() {
  // Always load from localStorage, fallback to empty array (no dummy data!)
  const [data, setData] = useState([]);

  useEffect(() => {
    const savedUsers = localStorage.getItem("users");
    if (savedUsers) {
      const parsed = JSON.parse(savedUsers);
      // Map to ensure consistent structure for the table
      const formattedUsers = parsed.map((user, index) => ({
        id: user.id || Date.now() + index, // Ensure unique ID
        username: user.username || user.fullName || "Unknown User",
        avatar: user.avatar || "https://via.placeholder.com/126?text=User",
        email: user.email || "no@email.com",
        status: user.status || "active",
        transaction: user.transaction || "$0.00",
        // Keep original data for editing later
        ...user,
      }));
      setData(formattedUsers);
    }
  }, []); // Only run once on mount

  // Optional: Save on changes (delete), but be careful not to overwrite new adds from other tabs
  const handleDelete = (id) => {
    const updatedData = data.filter((item) => item.id !== id);
    setData(updatedData);
    localStorage.setItem("users", JSON.stringify(updatedData));
  };

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "user",
      headerName: "User",
      width: 200,
      renderCell: (params) => (
        <div className="userListUser">
          <img
            className="userListImg"
            src={params.row.avatar}
            alt={params.row.username}
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/50?text=No+Img";
            }}
          />
          {params.row.username}
        </div>
      ),
    },
    { field: "email", headerName: "Email", width: 220 },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: (params) => (
        <span className={`userListStatus ${params.row.status}`}>
          {params.row.status.charAt(0).toUpperCase() +
            params.row.status.slice(1)}
        </span>
      ),
    },
    { field: "transaction", headerName: "Transaction", width: 160 },
    {
      field: "action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => (
        <div className="userListAction">
          <Link to={`/user/${params.row.id}`}>
            <button className="userListEdit">Edit</button>
          </Link>
          <DeleteOutline
            className="userListDelete"
            onClick={() => handleDelete(params.row.id)}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="userList">
      <div className="userListTitleContainer">
        <h1 className="userListTitle">User List</h1>
        <Link to="/newUser">
          <button className="userListAddButton">Create New User</button>
        </Link>
      </div>

      {data.length === 0 ? (
        <div style={{ padding: "40px", textAlign: "center", color: "#666" }}>
          <p>No users found.</p>
          <p>Create your first user!</p>
        </div>
      ) : (
        <DataGrid
          rows={data}
          disableSelectionOnClick
          columns={columns}
          pageSize={8}
          rowsPerPageOptions={[8, 20, 50]}
          checkboxSelection
          autoHeight
        />
      )}
    </div>
  );
}
