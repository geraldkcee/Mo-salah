import React from "react";
import "./App.css";
import Profile from "./components/profile";
import Hero from "./components/hero";
import Footer from "./components/footer";
import Home from "./pages/home";
import Career from "./pages/career";
import Stats from "./pages/stats";
import { Link } from "react-router-dom";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Profile />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/career" element={<Career />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
