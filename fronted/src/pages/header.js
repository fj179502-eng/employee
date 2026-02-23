import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaUser, FaBars } from "react-icons/fa"
import { AuthContext } from "../auth/AuthContext";
import "./style/style.css";

const Header = ({ setSidebarOpen }) => {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate("/login")
    }
    const toggleSidebar = () => {
        setSidebarOpen(prev => !prev);
    };
    return (
        <header>
            <div className="mobile-toggle" onClick={toggleSidebar}>
                <FaBars />
            </div>
            <nav>
                <ul className="navigation">

                    <li><Link to="/Dashboard">Home</Link></li>
                    <li><Link to="#">Contact</Link></li>
                </ul>
            </nav>

            <div className="header-icons">
                <span className="icon1"><FaUser /></span>
                <span className="icon1"><FaSearch /></span>
                <button className="logout-btn" onClick={handleLogout} title="Logout">
                    Logout
                </button>
            </div>


        </header>
    )
}
export default Header