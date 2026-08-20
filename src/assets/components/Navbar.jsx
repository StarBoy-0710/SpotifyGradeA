import React from "react";
import { Link } from "react-router-dom";
import cat from "../Picture/CatProfile.png";
import spo from "../Picture/spotify.png";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#121212]/95 backdrop-blur-md sticky top-0 z-50 px-4 py-3 flex items-center justify-between border-b border-zinc-800/60 font-sans">
      
      {/* Left Side: Logo, Profile & Filter Pills */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Spotify Logo */}
        <Link to="/" className="flex items-center hover:scale-105 transition">
          <img src={spo} alt="Spotify" className="w-8 h-8 object-contain" />
        </Link>

        {/* Profile Avatar */}
        <div className="relative cursor-pointer">
          <img
            src={cat}
            alt="User Profile"
            className="w-8 h-8 rounded-full object-cover border border-zinc-700 hover:border-white transition"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2 ml-2">
          <button className="px-4 py-1.5 rounded-full bg-white text-black text-xs font-bold hover:scale-105 transition cursor-pointer">
            All
          </button>
          <button className="px-4 py-1.5 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold transition cursor-pointer">
            Music
          </button>
          <button className="px-4 py-1.5 rounded-full bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold transition cursor-pointer">
            Podcasts
          </button>
        </div>
      </div>

      {/* Right Side: Auth Action Buttons */}
      <div className="flex items-center gap-4">
        <Link
          to="/Register"
          className="text-zinc-400 hover:text-white text-xs md:text-sm font-bold transition"
        >
          Sign up
        </Link>

        <Link to="/Login">
          <button className="bg-white hover:bg-zinc-200 text-black px-5 py-2 rounded-full text-xs md:text-sm font-bold hover:scale-105 transition cursor-pointer shadow-md">
            Log in
          </button>
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;