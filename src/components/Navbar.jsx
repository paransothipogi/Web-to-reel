import { Link } from "react-router-dom";
import { useState } from "react";
import { FaMagic } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex font-bold text-xl text-blue-700 items-center gap-2">
          <FaMagic className="text-purple-500" /> Web2Reel
        </Link>
        <div className="hidden md:flex space-x-6 font-medium">
          <a href="#about" className="hover:text-blue-600 transition">About</a>
          <a href="#howitworks" className="hover:text-blue-600 transition">How It Works</a>
          <Link to="/login" className="bg-blue-700 text-white px-4 py-1.5 rounded hover:bg-blue-800 transition">Login</Link>
        </div>
        <button className="md:hidden" onClick={() => setMenuOpen(o => !o)}>
          <span className="w-7 h-7 inline-block">
            <span className="block w-7 h-1 bg-blue-900 mb-1"></span>
            <span className="block w-7 h-1 bg-blue-900 mb-1"></span>
            <span className="block w-7 h-1 bg-blue-900"></span>
          </span>
        </button>
        {menuOpen && (
          <div className="absolute right-3 top-16 bg-white shadow-md py-2 px-4 rounded-lg flex flex-col gap-2 md:hidden">
            <a href="#about" onClick={() => setMenuOpen(false)} className="py-2">About</a>
            <a href="#howitworks" onClick={() => setMenuOpen(false)} className="py-2">How It Works</a>
            <Link to="/login" onClick={() => setMenuOpen(false)} className="bg-blue-700 text-white px-4 py-1.5 rounded">Login</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
