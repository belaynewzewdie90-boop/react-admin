import "./topbar.css";
import { NotificationsNone, Language, Settings } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

export default function Topbar() {
  const navigate = useNavigate();
  const [showSettings, setShowSettings] = useState(false);
  const settingsRef = useRef();

  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (settingsRef.current && !settingsRef.current.contains(event.target)) {
        setShowSettings(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const toggleSettings = () => {
    setShowSettings(!showSettings);
  };

  const handleProfileClick = () => {
    navigate("/profile");
    setShowSettings(false);
  };

  const handlePersonalInfoClick = () => {
    navigate("/personal-info");
    setShowSettings(false);
  };

  return (
    <div className="topbar">
      <div className="topbarWrapper">
        <div className="topLeft">
          <span className="logo">React Admin Dashbord</span>
        </div>

        <div className="topRight">
          <div className="topbarIconContainer">
            <NotificationsNone />
            <span className="topIconBadge">2</span>
          </div>

          <div className="topbarIconContainer">
            <Language />
            <span className="topIconBadge">2</span>
          </div>

          <div className="topbarIconContainer" ref={settingsRef}>
            <Settings onClick={toggleSettings} style={{ cursor: "pointer" }} />

            {/* Settings Dropdown */}
            {showSettings && (
              <div className="settingsDropdown">
                <div className="dropdownHeader">
                  <div className="userAvatar">U</div>
                  <div className="userInfo">
                    <span className="userName">Admin User</span>
                    <span className="userEmail">belay@example.com</span>
                  </div>
                </div>

                <div className="dropdownDivider"></div>

                <div className="dropdownMenu">
                  <div className="menuItem" onClick={handleProfileClick}>
                    <div className="menuIcon">👤</div>
                    <span>Profile Settings</span>
                  </div>

                  <div className="menuItem" onClick={handlePersonalInfoClick}>
                    <div className="menuIcon">📝</div>
                    <span>Personal Information</span>
                  </div>

                  <div className="menuItem">
                    <div className="menuIcon">⚙️</div>
                    <span>Account Settings</span>
                  </div>

                  <div className="menuItem">
                    <div className="menuIcon">🔒</div>
                    <span>Privacy & Security</span>
                  </div>
                </div>

                <div className="dropdownDivider"></div>

                <div className="dropdownFooter">
                  {isAuthenticated ? (
                    <button className="logoutButton" onClick={handleLogout}>
                      Logout
                    </button>
                  ) : (
                    <button className="loginButton" onClick={handleLogin}>
                      Login
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
