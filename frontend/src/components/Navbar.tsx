
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Hotel, User, LogOut, Settings, Calendar, Home, Bed } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const Navbar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/"
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <Hotel className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-gray-900">PhegonHotel</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-gray-700 hover:text-primary hover:bg-gray-50'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Accueil</span>
            </Link>
            
            <Link 
              to="/rooms" 
              className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/rooms') 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-gray-700 hover:text-primary hover:bg-gray-50'
              }`}
            >
              <Bed className="h-4 w-4" />
              <span>Chambres</span>
            </Link>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {/* User Bookings */}
                <Link to="/my-bookings">
                  <Button
                    variant="ghost"
                    className={`flex items-center space-x-2 ${
                      isActive('/my-bookings') ? 'bg-primary/10 text-primary' : ''
                    }`}
                  >
                    <Calendar className="h-4 w-4" />
                    <span className="hidden sm:block">Mes Réservations</span>
                  </Button>
                </Link>

                {/* Admin Dashboard */}
                {isAdmin() && (
                  <Link to="/admin">
                    <Button
                      variant="ghost"
                      className={`flex items-center space-x-2 ${
                        isActive('/admin') ? 'bg-primary/10 text-primary' : ''
                      }`}
                    >
                      <Settings className="h-4 w-4" />
                      <span className="hidden sm:block">Dashboard Admin</span>
                    </Button>
                  </Link>
                )}

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span className="hidden sm:block">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 bg-white">
                    <DropdownMenuItem className="font-medium">
                      {user.name}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-sm text-gray-500">
                      {user.email}
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-sm text-gray-500">
                      {user.role}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/profile" className="w-full">
                        <User className="h-4 w-4 mr-2" />
                        Profil
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                      <LogOut className="h-4 w-4 mr-2" />
                      Déconnexion
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="ghost">
                    Connexion
                  </Button>
                </Link>
                <Link to="/register">
                  <Button>
                    Inscription
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
