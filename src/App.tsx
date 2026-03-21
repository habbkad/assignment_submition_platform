import React from "react";
import "./App.css";
import SignUp from "./pages/signUp/SignUp";
import LogIn from "./pages/LogIn/LogIn";
import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useAppSelector } from "./hooks/hook";
import SignUpAdmin from "./Components/Sign-up/Sign_up_admin";
import NavbarAdmin from "./Components/Admin/Navbar/Navbar";
import Error from "./Components/Error/Error";
import SignUpDetails from "./Components/Sign-up/SignUpDetails";

function App() {
  const { user } = useAppSelector((state) => state.user);
  const isAuthenticated = Boolean(true);

  return (
    <BrowserRouter>
      {!isAuthenticated ? (
        <Routes>
          <Route path="/" element={<LogIn />} />
          <Route path="/signup-details" element={<SignUp />} />
          <Route path="/signup-admin" element={<SignUpAdmin />} />
          <Route path="/signup" element={<SignUpDetails />} />
          <Route path="/*" element={<Error />} />
        </Routes>
      ) : user.role === "tutor" ? (
        <NavbarAdmin />
      ) : (
        <Navbar />
      )}
    </BrowserRouter>
  );
}

export default App;
