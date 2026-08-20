import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { songsData } from '../../Data';
import { FaPlay, FaHeart, FaClock, FaArrowLeft } from 'react-icons/fa';

const Detail = () => {
  const { id } = useParams();
  
  // Find the selected album/song from Data.js using useParams
  const item = songsData.find((song) => song.id.toString() === id) || songsData[0];

  return (
    <div className="min-h-screen bg-[#121212] text-white p-4 md:p-8 pb-28 font-sans">
      
      {/* Back Navigation */}
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white px-4 py-2 rounded-full text-xs font-bold transition mb-6 border border-zinc-800"
      >
        <FaArrowLeft /> Back
      </Link>

      {/* Hero Banner Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 bg-linear-to-b from-zinc-800/80 to-[#121212] p-6 rounded-2xl border border-zinc-800/50">
        <img 
          src={item.img} 
          alt={item.title} 
          className="w-48 h-48 sm:w-56 sm:h-56 object-cover rounded-lg shadow-2xl border border-zinc-700/50"
        />
        
        <div className="space-y-3 text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Playlist</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">{item.title}</h1>
          
          <div className="flex items-center justify-center sm:justify-start gap-2 text-xs md:text-sm text-zinc-300">
         
            <span>•</span>
            <span>2026</span>
            <span>•</span>
            <span className="text-zinc-400">12 songs, 42 min</span>
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-6 my-8 px-2">
        <button className="w-14 h-14 bg-[#1DB954] hover:bg-[#1ed760] text-black rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition cursor-pointer">
          <FaPlay className="ml-1 w-5 h-5" />
        </button>

        <button className="text-zinc-400 hover:text-white transition cursor-pointer">
          <FaHeart className="w-7 h-7" />
        </button>
      </div>

      {/* Tracklist Section */}
      <div className="space-y-1">
        {/* Table Header */}
        <div className="grid grid-cols-12 text-zinc-400 text-xs font-semibold px-4 py-2 border-b border-zinc-800 uppercase tracking-wider mb-2">
          <span className="col-span-1">#</span>
          <span className="col-span-7">Title</span>
          <span className="col-span-3 hidden md:block">Album</span>
          <span className="col-span-1 text-right"><FaClock /></span>
        </div>

        {/* Track Row */}
        <div className="grid grid-cols-12 items-center text-sm px-4 py-3 rounded-md hover:bg-[#282828] transition group cursor-pointer text-zinc-300 hover:text-white">
          <span className="col-span-1 text-zinc-400 group-hover:text-white font-medium">1</span>
          
          <div className="col-span-7 flex items-center gap-3">
            <img src={item.img} alt={item.title} className="w-10 h-10 rounded object-cover" />
            <div>
              <p className="font-semibold text-white group-hover:text-[#1DB954] transition">{item.title}</p>
              <p className="text-xs text-zinc-400">Spotify Exclusive Track</p>
            </div>
          </div>

          <span className="col-span-3 hidden md:block text-xs text-zinc-400">Featured Releases</span>
          <span className="col-span-1 text-right text-xs text-zinc-400">3:45</span>
        </div>
      </div>

    </div>
  );
};

export default Detail;