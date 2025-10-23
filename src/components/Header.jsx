import { Bell, CircleUserRound, Menu, Mic, Search, Video } from "lucide-react";
import React from "react";
import Logo from "../assets/Logo";
import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appSlice";

const Header = () => {
  const dispatch = useDispatch();
  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  }
  return (
    <header className="flex items-center justify-between px-4 py-2 shadow-md sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-full hover:bg-amber-300 cursor-pointer" onClick={() => toggleMenuHandler()}>
          <Menu className="w-6 h-6" />
        </button>
        <Logo />
      </div>
      <div className="flex items-center flex-1 justify-center mx-4 max-w-xl">
        <div className="flex flex-1 border border-gray-300 rounded-full overflow-hidden">
          <input
            className="flex-1 px-4 py-2 outline-none text-black text-sm bg-gray-200 font-semibold"
            type="text"
            placeholder="Search"
          />
          <button className="px-4 bg-gray-100 hover:bg-gray-200">
            <Search className="w-5 h-5" />
          </button>
        </div>

        <button className="ml-2 p-2 rounded-full hover:bg-amber-100 hidden sm:block">
          <Mic />
        </button>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-gray-100 hidden md:block">
          <Video className="w-6 h-6" />
        </button>
        <button className="p-2 rounded-full hover:bg-gray-100 hidden md:block">
          <Bell className="w-6 h-6" />
        </button>
        <button className="p-1">
          <CircleUserRound className="w-7 h-7" />
        </button>
      </div>
    </header>
  );
};

export default Header;
