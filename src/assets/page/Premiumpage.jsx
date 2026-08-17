import React from 'react';
import { 
  TbVolumeOff, 
  TbDownload, 
  TbArrowsShuffle, 
  TbHeadphones, 
  TbUsers, 
  TbPlaylistAdd 
} from 'react-icons/tb';
import { BsSpotify } from 'react-icons/bs';

export default function Premiumpage() {
  return (
    // Outer Container: Centers content vertically & horizontally on the screen
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 text-white font-sans pb-28">
      
      {/* Inner Container: Holds the content with max-width */}
      <div className="w-full max-w-md space-y-6">
        
        {/* Why Join Premium Section */}
        <div className="bg-[#181818] rounded-xl p-5 border border-zinc-800/80">
          <h2 className="text-xl font-bold mb-4 pb-3 border-b border-zinc-800">
            Why join Premium?
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <TbVolumeOff className="w-6 h-6 text-zinc-200" />
              <p className="text-sm font-medium">Ad-free music listening</p>
            </div>
            <div className="flex items-center gap-4">
              <TbDownload className="w-6 h-6 text-zinc-200" />
              <p className="text-sm font-medium">Download to listen offline</p>
            </div>
            <div className="flex items-center gap-4">
              <TbArrowsShuffle className="w-6 h-6 text-zinc-200" />
              <p className="text-sm font-medium">Play songs in any order</p>
            </div>
            <div className="flex items-center gap-4">
              <TbHeadphones className="w-6 h-6 text-zinc-200" />
              <p className="text-sm font-medium">High audio quality</p>
            </div>
            <div className="flex items-center gap-4">
              <TbUsers className="w-6 h-6 text-zinc-200" />
              <p className="text-sm font-medium">Listen with friends in real time</p>
            </div>
            <div className="flex items-center gap-4">
              <TbPlaylistAdd className="w-6 h-6 text-zinc-200" />
              <p className="text-sm font-medium">Organize listening queue</p>
            </div>
          </div>
        </div>

        {/* Header text */}
        <div className="text-center pt-2">
          
          <h2 className="text-2xl font-bold mt-1">Available plans</h2>
        </div>

        {/* Available Plans Cards */}
        <div className="space-y-4">

          {/* 1. Individual Plan */}
          <div className="bg-[#181818] rounded-xl relative overflow-hidden p-5 border border-zinc-800/80 flex flex-col justify-between">
            <div className="inline-block self-start -mt-5 -ml-5 px-3 py-1 rounded-br-lg text-xs font-bold bg-[#ffd2d7] text-black">
              Free for 3 months
            </div>
            <div className="flex items-center gap-1.5 mt-3">
              <BsSpotify className="w-5 h-5 text-white" />
              <span className="text-xs font-bold tracking-tight">Premium</span>
            </div>
            <h3 className="text-2xl font-bold mt-1 mb-3 text-[#ffd2d7]">
              Individual
            </h3>
            <ul className="space-y-1.5 text-sm text-zinc-200 list-disc list-inside mb-6 font-medium">
              <li>1 Premium account</li>
              <li>Cancel anytime</li>
            </ul>
            <button className="w-full py-3.5 rounded-full font-bold text-sm bg-[#ffd2d7] hover:brightness-95 text-black transition-transform active:scale-95">
              Get started
            </button>
          </div>

          {/* 2. Student Plan */}
          <div className="bg-[#181818] rounded-xl relative overflow-hidden p-5 border border-zinc-800/80 flex flex-col justify-between">
            <div className="inline-block self-start -mt-5 -ml-5 px-3 py-1 rounded-br-lg text-xs font-bold bg-[#c4b5fd] text-black">
              Free for 1 month
            </div>
            <div className="flex items-center gap-1.5 mt-3">
              <BsSpotify className="w-5 h-5 text-white" />
              <span className="text-xs font-bold tracking-tight">Premium</span>
            </div>
            <h3 className="text-2xl font-bold mt-1 mb-3 text-[#c4b5fd]">
              Student
            </h3>
            <ul className="space-y-1.5 text-sm text-zinc-200 list-disc list-inside mb-6 font-medium">
              <li>1 verified Premium account</li>
              <li>Discount for eligible students</li>
              <li>Cancel anytime</li>
            </ul>
            <button className="w-full py-3.5 rounded-full font-bold text-sm bg-[#c4b5fd] hover:brightness-95 text-black transition-transform active:scale-95">
              Get started
            </button>
          </div>

          {/* 3. Duo Plan */}
          <div className="bg-[#181818] rounded-xl relative overflow-hidden p-5 border border-zinc-800/80 flex flex-col justify-between">
            <div className="flex items-center gap-1.5">
              <BsSpotify className="w-5 h-5 text-white" />
              <span className="text-xs font-bold tracking-tight">Premium</span>
            </div>
            <h3 className="text-2xl font-bold mt-1 mb-3 text-[#ffc862]">
              Duo
            </h3>
            <ul className="space-y-1.5 text-sm text-zinc-200 list-disc list-inside mb-6 font-medium">
              <li>2 Premium accounts</li>
              <li>Cancel anytime</li>
            </ul>
            <button className="w-full py-3.5 rounded-full font-bold text-sm bg-[#ffc862] hover:brightness-95 text-black transition-transform active:scale-95">
              Get started
            </button>
          </div>

          {/* 4. Family Plan */}
          <div className="bg-[#181818] rounded-xl relative overflow-hidden p-5 border border-zinc-800/80 flex flex-col justify-between">
            <div className="flex items-center gap-1.5">
              <BsSpotify className="w-5 h-5 text-white" />
              <span className="text-xs font-bold tracking-tight">Premium</span>
            </div>
            <h3 className="text-2xl font-bold mt-1 mb-3 text-[#a5c9ff]">
              Family
            </h3>
            <ul className="space-y-1.5 text-sm text-zinc-200 list-disc list-inside mb-6 font-medium">
              <li>Up to 6 Premium accounts</li>
              <li>Parental controls for the plan manager</li>
              <li>Cancel anytime</li>
            </ul>
            <button className="w-full py-3.5 rounded-full font-bold text-sm bg-[#a5c9ff] hover:brightness-95 text-black transition-transform active:scale-95">
              Get started
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
