import { useState } from "react";
import "./newUser.css";

export default function NewUser() {
  const [preview, setPreview] = useState(
    "https://via.placeholder.com/300?text=Upload+Avatar"
  );
  const [avatarBase64, setAvatarBase64] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Optional: limit size to 2MB
    if (file.size > 2 * 1024 * 1024) {
      alert("Image too large! Please choose a file under 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setAvatarBase64(reader.result); // Save as Base64
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    // Clean and format transaction amount
    let amount = formData.get("transaction")?.trim() || "0.00";
    if (!amount.startsWith("$")) {
      amount = "$" + amount;
    }
    // Ensure two decimal places
    const numeric = parseFloat(amount.replace(/[^0-9.-]+/g, "")) || 0;
    amount = "$" + numeric.toFixed(2);

    const newUser = {
      id: Date.now(),
      username: formData.get("username"),
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      password: formData.get("password"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      gender: formData.get("gender"),
      active: formData.get("active") === "true",
      avatar: avatarBase64 || "https://via.placeholder.com/126?text=User",
      status: "active",
      transaction: amount, // ← Now you can enter any amount!
    };

    // Save to localStorage
    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    alert(
      "User created successfully!\nGo to User List to see the new user and photo."
    );

    // Reset form
    e.target.reset();
    setPreview("https://via.placeholder.com/300?text=Upload+Avatar");
    setAvatarBase64("");
  };

  return (
    <div className="newUser">
      <h1 className="newUserTitle">New User</h1>
      <form className="newUserForm" onSubmit={handleSubmit}>
        {/* Left: Avatar Upload */}
        <div className="newUserLeft">
          <label className="newUserImageLabel">Avatar</label>
          <label className="newUserImageWrapper">
            <img src={preview} alt="Avatar preview" className="newUserImage" />
            <div className="newUserImageOverlay">Upload</div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="newUserImageInput"
            />
          </label>
        </div>

        {/* Right: All Form Fields */}
        <div className="newUserRight">
          <div className="newUserItem">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="belaynew"
              required
            />
          </div>

          <div className="newUserItem">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Belaynew Zewdie"
              required
            />
          </div>

          <div className="newUserItem">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="belay@example.com"
              required
            />
          </div>

          <div className="newUserItem">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="password"
              required
            />
          </div>

          <div className="newUserItem">
            <label>Phone</label>
            <input type="text" name="phone" placeholder="+251 912 345 678" />
          </div>

          <div className="newUserItem">
            <label>Address</label>
            <input
              type="text"
              name="address"
              placeholder="Addis Ababa, Ethiopia"
            />
          </div>

          {/* NEW: Transaction Amount Field */}
          <div className="newUserItem">
            <label>Transaction Amount</label>
            <input
              type="text"
              name="transaction"
              placeholder="$0.00"
              defaultValue="$0.00"
            />
          </div>

          <div className="newUserItem fullWidth">
            <label>Gender</label>
            <div className="newUserGender">
              <input
                type="radio"
                name="gender"
                id="male"
                value="male"
                defaultChecked
              />
              <label htmlFor="male">Male</label>
              <input type="radio" name="gender" id="female" value="female" />
              <label htmlFor="female">Female</label>
              <input type="radio" name="gender" id="other" value="other" />
              <label htmlFor="other">Other</label>
            </div>
          </div>

          <div className="newUserItem fullWidth">
            <label>Active</label>
            <select className="newUserSelect" name="active" defaultValue="true">
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
          </div>

          <button className="newUserButton" type="submit">
            Create User
          </button>
        </div>
      </form>
    </div>
  );
}
