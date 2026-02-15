import React, { useState } from 'react';
import { NavLink, Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { isUserOnboarded } from '../lib/users';
import { LayoutDashboard, BookOpen, Activity, Utensils, Target, LogOut, Menu, X } from 'lucide-react';

const Layout: React.FC = () => {
  const { user, loading, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Laden...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isUserOnboarded(user)) {
    return <Navigate to="/onboarding" replace />;
  }

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/kenniskaarten', label: 'Kenniskaarten', icon: BookOpen },
    { to: '/beweegtips', label: 'Beweegtips', icon: Activity },
    { to: '/voedingstips', label: 'Voedingstips', icon: Utensils },
    { to: '/doelen', label: 'Mijn Doelen', icon: Target },
  ];

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-20">
        <h1 className="font-bold text-xl text-green-600">FLO2</h1>
        <button onClick={toggleMenu} className="p-2 text-gray-600">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 transition duration-200 ease-in-out
        bg-white w-64 border-r border-gray-200 z-30 flex flex-col
      `}>
        <div className="p-6 border-b border-gray-100 hidden md:block">
          <h1 className="font-bold text-2xl text-green-600">FLO2</h1>
          <p className="text-xs text-gray-500 mt-1">Jouw Leefstijlcoach</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl transition-colors
                ${isActive ? 'bg-green-50 text-green-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}
              `}
            >
              <item.icon size={20} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl w-full transition-colors"
          >
            <LogOut size={20} />
            Uitloggen
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen md:h-auto">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
           {/* Overlay for mobile when menu is open */}
          {isMobileMenuOpen && (
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
              onClick={closeMenu}
            ></div>
          )}
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;