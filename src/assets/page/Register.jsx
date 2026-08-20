import React from 'react';
import { Link } from 'react-router-dom';
import spo from '../Picture/Spotify.png';

const Register = () => {
  return (
    <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center px-4 py-8 font-sans">

      {/* Spotify Logo Header */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-10 h-10 rounded-full flex items-center justify-center">
          <img src={spo} alt="Spotify Logo" className="w-full h-full object-contain" />
        </div>
        <h1 className="text-white text-2xl font-bold">Spotify</h1>
      </div>

      {/* Register Form Card */}
      <div className="w-full max-w-md bg-[#1f1f1f] border border-[#333] rounded-2xl px-8 py-9 shadow-2xl">

        {/* Title */}
        <h2 className="text-white text-3xl font-bold text-center">
          Create an account
        </h2>
        <p className="text-gray-400 text-center text-sm mt-2 mb-8">
          Join millions of music lovers.
        </p>

        {/* OAuth Buttons */}
        <button className="w-full h-12 border border-[#555] rounded-full text-white font-semibold flex items-center justify-center gap-3 hover:border-white transition cursor-pointer">
          <span className="text-[#4285F4] font-bold text-lg">G</span>
          Continue with Google
        </button>

        <button className="w-full h-12 border border-[#555] rounded-full text-white font-semibold flex items-center justify-center gap-3 mt-3 hover:border-white transition cursor-pointer">
          <span className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold">
            f
          </span>
          Continue with Facebook
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4 my-7">
          <div className="h-px bg-[#444] flex-1"></div>
          <span className="text-gray-400 text-sm">or</span>
          <div className="h-px bg-[#444] flex-1"></div>
        </div>

        {/* Input Fields */}
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div>
            <label className="block text-white text-sm font-semibold mb-2">
              Name
            </label>
            <input
              type="text"
              placeholder="What should we call you?"
              className="w-full h-12 bg-[#2a2a2a] border border-[#555] rounded-md px-4 text-white placeholder-gray-500 outline-none focus:border-[#1DB954] transition"
            />
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-2">
              Email or phone number
            </label>
            <input
              type="text"
              placeholder="Email or phone number"
              className="w-full h-12 bg-[#2a2a2a] border border-[#555] rounded-md px-4 text-white placeholder-gray-500 outline-none focus:border-[#1DB954] transition"
            />
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Password"
              className="w-full h-12 bg-[#2a2a2a] border border-[#555] rounded-md px-4 text-white placeholder-gray-500 outline-none focus:border-[#1DB954] transition"
            />
          </div>

          <div>
            <label className="block text-white text-sm font-semibold mb-2">
              Confirm password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full h-12 bg-[#2a2a2a] border border-[#555] rounded-md px-4 text-white placeholder-gray-500 outline-none focus:border-[#1DB954] transition"
            />
          </div>

          <button
            type="submit"
            className="w-full h-12 bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold rounded-full transition mt-2 cursor-pointer"
          >
            Create Account
          </button>
        </form>

        {/* Link back to Login */}
        <p className="text-gray-400 text-sm text-center mt-7">
          Don't have any account?{" "}
          <Link
            to="/login"
            className="text-white font-semibold underline hover:text-[#1DB954] transition"
          >
            Log in
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;