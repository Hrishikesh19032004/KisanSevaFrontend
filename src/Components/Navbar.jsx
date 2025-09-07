import React from 'react';
import { NavLink } from 'react-router-dom';
import { Leaf, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 text-white transition-all duration-300 ${
      isScrolled 
        ? 'bg-gray-900 shadow-lg backdrop-blur-md' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-green-400" />
            <span className="text-xl font-bold">KisanSeva</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? "text-green-400" : "hover:text-green-400 transition-colors"
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/recommendations" 
              className={({ isActive }) => 
                isActive ? "text-green-400" : "hover:text-green-400 transition-colors"
              }
            >
              Recommendations
            </NavLink>
            <NavLink 
              to="/analytics" 
              className={({ isActive }) => 
                isActive ? "text-green-400" : "hover:text-green-400 transition-colors"
              }
            >
              Analytics
            </NavLink>
            <NavLink 
              to="/resources" 
              className={({ isActive }) => 
                isActive ? "text-green-400" : "hover:text-green-400 transition-colors"
              }
            >
              Resources
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                isActive ? "text-green-400" : "hover:text-green-400 transition-colors"
              }
            >
              Contact
            </NavLink>

            <NavLink 
              to="/login" 
              className={({ isActive }) => 
                isActive ? "text-green-400" : "hover:text-green-400 transition-colors"
              }
            >
              Login
            </NavLink>

            <NavLink 
              to="/signup" 
              className={({ isActive }) => 
                isActive ? "text-green-400" : "hover:text-green-400 transition-colors"
              }
            >
              SignUp
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-green-400 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden border-t border-gray-700 ${
            isScrolled ? 'bg-gray-800' : 'bg-gray-900 bg-opacity-95 backdrop-blur-md'
          }`}>
            <div className="px-2 pt-2 pb-3 space-y-1">
              <NavLink 
                to="/" 
                className={({ isActive }) => 
                  `block px-3 py-2 transition-colors ${isActive ? "text-green-400" : "text-white hover:text-green-400"}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </NavLink>
              <NavLink 
                to="/recommendations" 
                className={({ isActive }) => 
                  `block px-3 py-2 transition-colors ${isActive ? "text-green-400" : "text-white hover:text-green-400"}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Recommendations
              </NavLink>
              <NavLink 
                to="/analytics" 
                className={({ isActive }) => 
                  `block px-3 py-2 transition-colors ${isActive ? "text-green-400" : "text-white hover:text-green-400"}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Analytics
              </NavLink>
              <NavLink 
                to="/resources" 
                className={({ isActive }) => 
                  `block px-3 py-2 transition-colors ${isActive ? "text-green-400" : "text-white hover:text-green-400"}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Resources
              </NavLink>
              <NavLink 
                to="/contact" 
                className={({ isActive }) => 
                  `block px-3 py-2 transition-colors ${isActive ? "text-green-400" : "text-white hover:text-green-400"}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;