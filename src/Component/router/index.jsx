import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../../pages/home";
import About from "../../pages/about";
import Contact from "../../pages/contact";
import StudentList from "../../pages/student";
import StudentCreate from "../../pages/studentcreate";
import Editpost from "../../pages/Editpost";
function MyRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about-us" element={<About />} />
      <Route path="/contact-us" element={<Contact />} />
      <Route path="/student" element={<StudentList />} />
      <Route path="/students/creates" element={<StudentCreate />} />
      <Route path="/edit-post/:id" element={<Editpost />} />
    </Routes>
  );
}
export default MyRouter;
