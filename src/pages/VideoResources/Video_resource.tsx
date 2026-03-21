import React from "react";
import VideoResources from "../../Components/VideoResources/Video_resources";
import { useVideos } from "../../hooks/hook";

interface Props {}

const VideoResource = (props: Props) => {
  useVideos();
  return (
    <div>
      <VideoResources />
    </div>
  );
};

export default VideoResource;
