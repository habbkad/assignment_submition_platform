import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../Components/Home/Home";
import Assignments from "../Components/Assignments/Assignments";
import Submit from "../Components/SubmitAssignment/Submit";
import AssignmentDetail from "../Components/AssignmentDetail/AssignmentDetail";
import VideoResource from "../pages/VideoResources/Video_resource";
import WeeklyContent from "../Components/weeklyContent/WeeklyContent";
import Error from "../Components/Error/Error";
import Profile from "../pages/Profile/Profile";

function UserRoutes() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resources" element={<VideoResource />} />
        <Route>
          <Route path="assignments" element={<Assignments />} />
          <Route path="assignments/:id" element={<AssignmentDetail />} />
        </Route>
        <Route path="submit-assignment" element={<Submit />} />
        <Route path="weekly-content" element={<WeeklyContent />} />
        <Route path="weeekly-content" element={<WeeklyContent />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </div>
  );
}

export default UserRoutes;
