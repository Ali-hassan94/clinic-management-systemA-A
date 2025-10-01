import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home"; 
import About from "./pages/About"
import Contact from "./pages/Contact"
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Appointment from "./pages/Appointment";
import DoctorList from "./pages/DoctorList";
import Forgetpassword from "./pages/Forgetpassword";
import ResetPassword from "./pages/ResetPassword";
import SuccessPass from "./pages/SuccessPass";

export default function App() {
  return (
    <BrowserRouter>
      <Header /> 
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route   path="/about"  element={< About />}/>
        <Route    path="/contact"  element={< Contact/>}/>
         <Route path="/appointment" element={<Appointment/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route  path="/signup"  element={<Signup/>}/>
        <Route  path="/forgetpassword" element={<Forgetpassword/>}/>
        <Route  path="/resetpassword" element={<ResetPassword />}  />
        <Route   path="/SuccessPass" element={< SuccessPass/>}/>
         <Route path="/doctorlist" element={<DoctorList/>}/>

      </Routes>
    </BrowserRouter>
  );
}
