import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  console.log(searchParams.get("v"));
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(closeMenu());
  }, []);
  return (
    <div className="px-5 mt-4">
      <iframe
        width="900"
        height="400"
        // src={"https://www.youtube.com/embed/" + searchParams.get("v")}
        src={`https://www.youtube.com/embed/${searchParams.get("v")}?autoplay=1&mute=1`}
        // nffLXODytdw?si=pH47ry9hF9uql3xg
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoPlay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default WatchPage;
