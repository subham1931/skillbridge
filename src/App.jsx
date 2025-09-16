import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Course from "./pages/Course";
import Navbar from "./components/Navbar";
import AddNav from "./components/AddNav";
import Home from "./pages/Home";
const App = () => {
  return (
    <div className="max-w-[1500px] mx-auto ">
      <AddNav />
      <Navbar />
      <Routes>
        {/* <Route path="/" element={<Course />} /> */}
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Course />} />
      </Routes>
    </div>
  );
};

export default App;
