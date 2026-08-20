import React from 'react';
import { Link } from 'react-router-dom';
import { songsData } from '../../Data';
import { FiPlus, FiSearch } from 'react-icons/fi';
import cat from '../Picture/CatProfile.png'

const Librarypage = () => {
  return (
    <div className="p-4 md:p-8 space-y-6 text-white pb-28 font-sans max-w-7xl mx-auto">
      
      {/* Cat Profile Section */}
      <div className="flex items-center justify-between bg-zinc-900/90 p-4 rounded-xl border border-zinc-800">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img 
              src={cat} 
              alt="Cat Profile" 
              className="w-14 h-14 rounded-full object-cover border-2 border-green-500"
            />
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-zinc-900 rounded-full"></span>
          </div>
          <div>
            <h2 className="text-lg font-bold">Cat Profile</h2>
            <p className="text-xs text-zinc-400">Free Account • 6 Playlists</p>
          </div>
        </div>

        <button className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold rounded-full border border-zinc-700 transition">
          Edit Profile
        </button>
      </div>

      {/* Library Header */}
      <div className="flex items-center justify-between pt-2">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Your Library</h1>
        <div className="flex items-center gap-3 text-zinc-400">
          <button className="p-2 hover:bg-zinc-800 rounded-full transition hover:text-white">
            <FiSearch className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-zinc-800 rounded-full transition hover:text-white">
            <FiPlus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 6 Playlists Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {songsData.slice(0, 6).map((playlist) => (
          <Link to={`/detail/${playlist.id}`} key={playlist.id}>
            <div className="bg-zinc-900/60 p-3 rounded-lg hover:bg-zinc-800/80 transition cursor-pointer group border border-zinc-800/50">
              <img 
                src={playlist.img} 
                alt={playlist.title} 
                className="w-full aspect-square object-cover rounded-md mb-3 shadow-md group-hover:shadow-lg transition" 
              />
              <p className="font-semibold text-sm truncate text-white group-hover:text-green-400 transition">
                {playlist.title}
              </p>
              <p className="text-xs text-zinc-400 mt-1">Playlist • Spotify</p>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
};

export default Librarypage;