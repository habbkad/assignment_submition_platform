import React, { useEffect, useState } from "react";
import "./App.css";
import SignUp from "./pages/signUp/SignUp";
import LogIn from "./pages/LogIn/LogIn";
import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useAppSelector } from "./hooks/hook";
import SignUpAdmin from "./Components/Sign-up/Sign_up_admin";
import NavbarAdmin from "./Components/Admin/Navbar/Navbar";
import Error from "./Components/Error/Error";
import SignUpDetails from "./Components/Sign-up/SignUpDetails";
import DemoLanding from "./Components/DemoLanding/DemoLanding";

function App() {
  const { user } = useAppSelector((state) => state.user);
  const isAuthenticated = Boolean(user.id);
  const [demoRole, setDemoRole] = useState<"" | "student" | "tutor">("");

  useEffect(() => {
    const savedRole = window.localStorage.getItem("demo_role");
    if (savedRole === "student" || savedRole === "tutor") {
      setDemoRole(savedRole);
    }
  }, []);

  const enterDemo = (role: "student" | "tutor") => {
    window.localStorage.setItem("demo_role", role);
    setDemoRole(role);
  };

  const exitDemo = () => {
    window.localStorage.removeItem("demo_role");
    setDemoRole("");
  };

  return (
    <BrowserRouter>
      {isAuthenticated ? (
        user.role === "tutor" ? (
          <NavbarAdmin />
        ) : (
          <Navbar />
        )
      ) : demoRole === "tutor" ? (
        <NavbarAdmin isDemo onExitDemo={exitDemo} />
      ) : demoRole === "student" ? (
        <Navbar isDemo onExitDemo={exitDemo} />
      ) : (
        <Routes>
          <Route path="/" element={<DemoLanding onSelectDemo={enterDemo} />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/signup-details" element={<SignUp />} />
          <Route path="/signup-admin" element={<SignUpAdmin />} />
          <Route path="/signup" element={<SignUpDetails />} />
          <Route path="/*" element={<Error />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
