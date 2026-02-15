import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const PublicNavbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-bold text-green-600">FLO2</Link>
          <div className="hidden md:flex gap-8">
            <Link to="/methode" className="text-gray-600 hover:text-green-600 font-medium transition">Onze Methode</Link>
            <Link to="/waarom" className="text-gray-600 hover:text-green-600 font-medium transition">Waarom Leefstijl?</Link>
          </div>
        </div>
        
        <div className="hidden md:flex gap-4 items-center">
          <Link to="/login" className="text-gray-600 hover:text-green-600 font-medium px-4 py-2">
            Inloggen
          </Link>
          <Link to="/register" className="bg-green-600 text-white px-5 py-2 rounded-full font-medium hover:bg-green-700 transition shadow-sm hover:shadow">
            Start Nu
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2">
                {isOpen ? <X /> : <Menu />}
            </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 flex flex-col gap-4 shadow-lg absolute w-full">
           <Link to="/methode" className="text-gray-600 font-medium py-2" onClick={() => setIsOpen(false)}>Onze Methode</Link>
           <Link to="/waarom" className="text-gray-600 font-medium py-2" onClick={() => setIsOpen(false)}>Waarom Leefstijl?</Link>
           <div className="h-px bg-gray-100 my-2"></div>
           <Link to="/login" className="text-gray-600 font-medium py-2" onClick={() => setIsOpen(false)}>Inloggen</Link>
           <Link to="/register" className="text-green-600 font-bold py-2" onClick={() => setIsOpen(false)}>Start Nu</Link>
        </div>
      )}
    </div>
  );
};

export default PublicNavbar;