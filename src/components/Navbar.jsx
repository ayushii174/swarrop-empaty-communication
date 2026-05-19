import { NavLink, useNavigate } from 'react-router-dom';
import { Sparkles, Sun, Moon, Menu, X, Shield } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useState } from 'react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/chat', label: 'Chat' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/insights', label: 'Insights' },
  { to: '/safe', label: 'Safe Space', special: true },
];

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-3 flex items-center justify-between h-14 glass-card px-5">
          {/* Logo */}
          <button
            id="navbar-logo"
            onClick={() => navigate('/')}
            className="flex items-center gap-2 font-extrabold text-lg gradient-text focus:outline-none"
          >
            <span className="p-1.5 rounded-lg bg-gradient-to-br from-primary-500 to-violet-500 text-white shadow-soft">
              <Sparkles size={17} />
            </span>
            Sawroop
          </button>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {links.map(({ to, label, special }) => (
              <NavLink
                key={to}
                to={to}
                id={`nav-${label.toLowerCase().replace(/\s+/g, '-')}`}
                end={to === '/'}
                className={({ isActive }) =>
                  special
                    ? `nav-link flex items-center gap-1.5${isActive ? ' active' : ''} text-rose-500 dark:text-rose-400 hover:text-rose-600 dark:hover:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-900/20`
                    : `nav-link${isActive ? ' active' : ''}`
                }
              >
                {special && <Shield size={13} />}
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              id="theme-toggle"
              onClick={toggle}
              aria-label="Toggle theme"
              className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              id="mobile-menu-toggle"
              className="md:hidden p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-200"
              onClick={() => setMobileOpen(o => !o)}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden mx-4 mt-1 glass-card px-4 py-3 flex flex-col gap-1 animate-fade-in">
          {links.map(({ to, label, special }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                special
                  ? `nav-link flex items-center gap-1.5${isActive ? ' active' : ''} text-rose-500 dark:text-rose-400`
                  : `nav-link${isActive ? ' active' : ''}`
              }
              onClick={() => setMobileOpen(false)}
            >
              {special && <Shield size={13} />}
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
