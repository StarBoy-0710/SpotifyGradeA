import React from 'react';
import { songsData , recentData } from '../../Data';

export default function Homepage() {
  return (
    <div className="p-4 space-y-6 text-white pb-28">
      <h1 className="text-4xl font-bold">My Playlists</h1>

      {/* 6 playlist */}
      <div className="grid grid-cols-2 gap-3">  {/* yg arch brer w-1/2 flex-wrap -mx-1.5 kor ban */}
        {songsData.map((song) => (
          <div 
            key={song.id} 
            className="flex items-center bg-zinc-800/60 rounded-md overflow-hidden hover:bg-zinc-700/80 transition cursor-pointer"
          >
            <img src={song.img} alt={song.title} className="w-14 h-14 object-cover" />
            <span className="p-2 text-xs font-semibold">{song.title}</span>
          </div>
        ))}
      </div>

      {/*Scroll playlist */}
      <div>
        <h2 className="text-xl font-bold mb-3">Recently Played</h2>
        <div className="flex gap-4 overflow-x-auto scrollbar-none pb-2">
          {[...recentData,].map((song) => (
            <div 
              key={song.id} 
              className="min-w-60 bg-zinc-900/80 p-3 rounded-lg hover:bg-zinc-800 transition cursor-pointer"
            >
              <img src={song.img} alt={song.title} className="w-full aspect-square object-cover rounded-md mb-2" />
              <p className="font-medium text-sm">{song.title}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className='text-xl font-bold mb-3'>Recommended Album</h2>
           <div className="flex gap-4 overflow-x-auto scrollbar-none pb-2">
          {songsData.map((song) => (
            <div 
              key={song.id} 
              className="min-w-32.5 bg-zinc-900/80 p-3 rounded-lg hover:bg-zinc-800 transition cursor-pointer"
            >
              <img src={song.img} alt={song.title} className="w-full aspect-square object-cover rounded-md mb-2" />
              <p className="font-medium text-sm">{song.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
