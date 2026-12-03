import React from "react";
import "./App.css";
import SignUp from "./pages/signUp/SignUp";
import LogIn from "./pages/LogIn/LogIn";
import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { useAppSelector } from "./hooks/hook";
import SignUpAdmin from "./Components/Sign-up/Sign_up_admin";
import NavbarAdmin from "./Components/Admin/Navbar/Navbar";
import SignUpDetails from "./Components/Sign-up/SignUpDetails";

function App() {
  const { user } = useAppSelector((state) => state.user);
  const isAuthenticated = Boolean(user.token);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LogIn />} />
        <Route path="/signup" element={<SignUpDetails />} />
        <Route path="/signup-details" element={<SignUp />} />
        <Route path="/signup-admin" element={<SignUpAdmin />} />
        <Route
          path="/"
          element={
            isAuthenticated ? (
              user.role === "tutor" ? <NavbarAdmin /> : <Navbar />
            ) : (
              <LogIn />
            )
          }
        />
        <Route
          path="/*"
          element={
            isAuthenticated ? (
              user.role === "tutor" ? <NavbarAdmin /> : <Navbar />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
