import React, { useEffect, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../utils/constants";
import VideoCard from "./VideoCard";
import { Link } from "react-router-dom";

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);
  useEffect(() => {
    getVideos();
  }, []);
  const getVideos = async () => {
    const data = await fetch(YOUTUBE_VIDEOS_API);
    const json = await data.json();
    console.log("This is data from VideoContainer", json.items);
    setVideos(json.items);
  };
  return (
    <div className="flex flex-wrap justify-center">
      {videos.length === 0 ? (
        <div className="text-center text-gray-600 mt-10">
          <p className="text-lg font-medium">⚠️ Failed to load videos.</p>
          <p className="text-sm">
            Please check your API's and  internet connection or try again later.
          </p>
        </div>
      ) : (
        videos.map((video) => (
          <Link to={"/watch?v=" + video.id}>
            <VideoCard key={video.id} info={video} />
          </Link>
        ))
      )}
    </div>
  );
};

export default VideoContainer;
