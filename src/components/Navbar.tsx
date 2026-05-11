import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, LayoutDashboard, User as UserIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EndeavourLogo } from './EndeavourLogo';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin, setAuth } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = () => {
    navigate('/admin');
  };

  const handleLogout = async () => {
    try {
      setAuth(null);
      navigate('/');
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Our Story', href: '/about' },
    { name: 'Products', href: '/services' },
    { name: 'Services', href: '/services' },
    { name: 'Solutions', href: '/' },
    { name: 'Partners', href: '/#partners' },
    { name: 'Achievements', href: '/#achievements' },
    { name: 'Gallery', href: '/#gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav 
      id="main-nav"
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/40 backdrop-blur-2xl border-b border-white/20 h-16 shadow-lg shadow-blue-500/5' : 'bg-white/80 backdrop-blur-md h-24'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <EndeavourLogo className="h-8 md:h-10 transition-transform group-hover:scale-105" />
        </Link>
        
        <div className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] font-bold text-slate-700">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href} 
              className={`hover:text-material-blue transition-colors px-1 whitespace-nowrap ${
                location.pathname === link.href ? 'text-material-blue' : ''
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 shrink-0 relative">
          {user ? (
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 bg-white/40 backdrop-blur-md border border-white/50 p-1 pr-3 rounded-full hover:bg-white/60 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-material-blue flex items-center justify-center text-white font-bold text-xs uppercase">
                  {user.username?.charAt(0)}
                </div>
                <span className="text-xs font-bold text-slate-700 hidden sm:block">
                  {user.username}
                </span>
              </button>

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white/90 backdrop-blur-xl border border-slate-100 rounded-2xl shadow-xl p-2 z-[60]"
                  >
                    {isAdmin && (
                      <Link 
                        to="/admin" 
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-slate-50 rounded-xl transition-colors text-sm font-bold text-slate-700"
                      >
                        <LayoutDashboard size={16} className="text-material-blue" />
                        Admin Panel
                      </Link>
                    )}
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 hover:bg-red-50 rounded-xl transition-colors text-sm font-bold text-red-600"
                    >
                      <LogOut size={16} />
                      Log out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button 
              onClick={handleLogin}
              className="hidden md:block bg-material-blue hover:bg-material-blue-dark text-white font-bold px-7 py-2 rounded-full shadow-lg shadow-blue-500/20 transition-all active:scale-95 text-xs"
            >
              Log in
            </button>
          )}
          
          <button 
            className="lg:hidden text-slate-800 p-2 bg-slate-50 rounded-lg border border-slate-100 shadow-sm"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-2xl p-6 lg:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href} 
                onClick={() => setIsOpen(false)}
                className={`text-base font-bold tracking-tight ${
                  location.pathname === link.href ? 'text-material-blue' : 'text-slate-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {user ? (
              <>
                {isAdmin && (
                  <Link 
                    to="/admin" 
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 bg-slate-50 text-material-blue py-4 rounded-xl font-bold border border-slate-100"
                  >
                    <LayoutDashboard size={18} />
                    Admin Panel
                  </Link>
                )}
                <button 
                  onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="bg-red-50 text-red-600 py-4 rounded-xl font-bold border border-red-100"
                >
                  Log out
                </button>
              </>
            ) : (
              <button 
                onClick={() => { handleLogin(); setIsOpen(false); }}
                className="mt-4 bg-material-blue text-white text-center py-4 rounded-xl font-bold shadow-lg shadow-blue-500/20"
              >
                Log in
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
