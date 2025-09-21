import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Course from "./pages/Course";
import Navbar from "./components/Navbar";
import AddNav from "./components/AddNav";
import Home from "./pages/Home";
import Footer from "./components/Footer";
const App = () => {
  return (
    <div className="max-w-[1500px] mx-auto ">
      <AddNav />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Course />} />
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;
