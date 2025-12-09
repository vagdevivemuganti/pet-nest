import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Grooming from "./pages/Grooming";
import Veterinary from "./pages/Veterinary";
import Shop from "./pages/Shop";
import Community from "./pages/Community";

import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/grooming" element={<Grooming />} />
        <Route path="/veterinary" element={<Veterinary />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/community" element={<Community />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
