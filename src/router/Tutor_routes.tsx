import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Admin/Home/Home";
import Error from "../Components/Error/Error";
import UploadResources from "../pages/Admin/Upload_resources/Upload_resources";
import VideoResource from "../pages/VideoResources/Video_resource";
import WeeklyContent from "../Components/weeklyContent/WeeklyContent";
import UnapprovedAssignments from "../pages/Admin/NewAssignments/UnapprovedAssignments";
import AssignmentDetail from "../Components/Admin/AssignmentDetails/AssignmentDetail";
import Profile from "../pages/Profile/Profile";

function TutorRoutes() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload-resources" element={<UploadResources />} />
        <Route path="/video-resources" element={<VideoResource />} />
        <Route path="weekly-content" element={<WeeklyContent />} />
        <Route path="weeekly-content" element={<WeeklyContent />} />
        <Route path="/assignment/">
          <Route path={":id"} element={<AssignmentDetail />} />
        </Route>
        <Route path="/new-assignments" element={<UnapprovedAssignments />} />

        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </div>
  );
}

export default TutorRoutes;
