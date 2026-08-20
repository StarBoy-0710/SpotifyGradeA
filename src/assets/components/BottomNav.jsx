import React from "react";
import { IoHomeOutline } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { MdOutlineLibraryMusic } from "react-icons/md";
import { TbPremiumRights } from "react-icons/tb";
import { Link } from "react-router-dom";

const BottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#121212]/95 border-t border-zinc-800 flex items-center justify-around z-30">
      <div className="flex flex-col items-center text-xs text-white">
        <Link to="/" href="">
          <IoHomeOutline size={25} />
          <span>Home</span>
        </Link>
      </div>
      <div className="flex flex-col items-center text-xs text-zinc-400">
        <Link to="/Search" href="">
          <FaSearch size={25} />
          <span>Search</span>
        </Link>
      </div>
      <div className="flex flex-col items-center text-xs text-zinc-400">
        <Link to="/library" href="">
          <MdOutlineLibraryMusic size={25} />
          <span>Library</span>
        </Link>
      </div>
      <div className="flex flex-col items-center text-xs text-zinc-400">
        <Link to="/Premium" href="">
          <TbPremiumRights size={25} />
          <span>Premium</span>
        </Link>
      </div>
    </div>
  );
};

export default BottomNav;
