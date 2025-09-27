import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { type ReactElement } from "react";
import { ToastContainer } from "react-toastify";

import Home from "./pages/Home";
import Todo from "./pages/Todo";
import Comment from "./pages/Comment";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/admin/Admin";
import ProtectedRoute from "./utils";
import Settings from "./pages/admin/Settings";
import Users from "./pages/admin/Users";
import Report from "./pages/admin/Report";
import Dashboard from "./admin/Dashboard";   
import Products from "./admin/Products";     
import Categories from "./admin/Categories"; 
import Carousel from "./admin/Carousel";     


function App(): ReactElement {
  return (
    <>
      
        
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Categories />} />
          <Route path="/shop" element={<Products />} />
          <Route path="/blog" element={<Comment />} /> 
          <Route path="/page" element={<Home />} />    
          <Route path="/comment" element={<Comment />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route
            path="/todo"
            element={
              <ProtectedRoute role={"USER"}>
                <Todo />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role={"ADMIN"}>
                <Admin />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="categories" element={<Categories />} />
            <Route path="carousel" element={<Carousel />} />
            <Route
              path="users"
              element={
                <ProtectedRoute role={"SUPER_ADMIN"}>
                  <Users />
                </ProtectedRoute>
              }
            />
            <Route path="reports" element={<Report />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
        <ToastContainer />
      
    </>
  );
}

export default App;
