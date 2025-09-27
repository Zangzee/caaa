import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaBox, FaList, FaImages, FaUsers, FaSignOutAlt } from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="sidebar bg-dark text-white p-3" style={{ minHeight: "100vh", width: "250px" }}>
      <h3 className="mb-4">Admin Panel</h3>
      <ul className="nav flex-column">
        <li className="nav-item">
          <NavLink to="/admin" className="nav-link text-white">
            <FaTachometerAlt /> Dashboard
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/admin/products" className="nav-link text-white">
            <FaBox /> Products
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/admin/categories" className="nav-link text-white">
            <FaList /> Categories
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/admin/carousel" className="nav-link text-white">
            <FaImages /> Carousel/Slider
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/admin/users" className="nav-link text-white">
            <FaUsers /> Users
          </NavLink>
        </li>
      </ul>
      <div className="mt-auto">
        <button className="btn btn-danger w-100 mt-3">
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
  );
}
