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
import DetailHome from './assets/page/DetailHome';
import Login from './assets/page/Login';
import Register from './assets/page/Register';


const App = () => {
  return (
    <BrowserRouter>
      <div className=" bg-zinc-900 min-h-whitetext-black relative pb-20">
        {/*top navbar */}
        <Navbar />

        {/* Pages */}
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/detail/:id" element={<DetailHome />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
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