import React from 'react';
import { Link } from 'react-router-dom';
import { songsData, recentData } from '../../Data';

const Homepage = () => {
  return (
    <div className="p-4 space-y-6 text-white pb-28 font-sans">
      <h1 className="text-4xl font-bold">My Playlists</h1>

      {/* 6 Playlists */}
      <div className="grid grid-cols-2 gap-3">
        {songsData.map((song) => (
          <Link to={`/detail/${song.id}`} key={song.id}>
            <div className="flex items-center bg-zinc-800/60 rounded-md overflow-hidden hover:bg-zinc-700/80 transition cursor-pointer">
              <img src={song.img} alt={song.title} className="w-14 h-14 object-cover" />
              <span className="p-2 text-xs font-semibold">{song.title}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Recently Played */}
      <div>
        <h2 className="text-xl font-bold mb-3">Recently Played</h2>
        <div className="flex gap-4 overflow-x-auto scrollbar-none pb-2">
          {recentData.map((song) => (
            <Link to={`/detail/${song.id}`} key={song.id} className="min-w-60">
              <div className="bg-zinc-900/80 p-3 rounded-lg hover:bg-zinc-800 transition cursor-pointer h-full">
                <img src={song.img} alt={song.title} className="w-full aspect-square object-cover rounded-md mb-2" />
                <p className="font-medium text-sm">{song.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recommended Album */}
      <div>
        <h2 className="text-xl font-bold mb-3">Recommended Album</h2>
        <div className="flex gap-4 overflow-x-auto scrollbar-none pb-2">
          {songsData.map((song) => (
            <Link to={`/detail/${song.id}`} key={song.id} className="min-w-32">
              <div className="bg-zinc-900/80 p-3 rounded-lg hover:bg-zinc-800 transition cursor-pointer h-full">
                <img src={song.img} alt={song.title} className="w-full aspect-square object-cover rounded-md mb-2" />
                <p className="font-medium text-sm">{song.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Homepage;