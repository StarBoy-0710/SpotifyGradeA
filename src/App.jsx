import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Component Imports
import Navbar from './assets/components/Navbar';
import BottomNav from './assets/components/BottomNav';

// Page Imports
import Homepage from './assets/page/Homepage';
import Searchpage from './assets/page/Searchpage';
import Library from './assets/page/Library';
import Premiumpage from './assets/page/Premiumpage';

const App = () => {
  return (
    <BrowserRouter>
      <div className="bg-zinc-700 min-h-screen text-white relative pb-20">
        {/* Top Header or top navbar */}
        <Navbar />

        {/* Pages Views */}
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/search" element={<Searchpage />} />
          <Route path="/library" element={<Library />} />
          <Route path="/premium" element={<Premiumpage />} />
        </Routes>

        {/* BottomNav */}
        <BottomNav />
      </div>
    </BrowserRouter>
  );
};

export default App;