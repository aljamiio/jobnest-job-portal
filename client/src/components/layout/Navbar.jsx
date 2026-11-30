
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'

function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${isActive
      ? 'text-blue-600 dark:text-blue-400'
      : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
    }`

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center h-16">

          {/* Brand Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center shrink-0"
          >
            <img
              src={
                theme === 'light'
                  ? '/jobnest-logo-light.png'
                  : '/jobnest-logo-dark.png'
              }
              alt="JobNest"
              className="h-12 w-auto max-w-[200px] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">

            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/jobs" className={navLinkClass}>
              Find Jobs
            </NavLink>

            <NavLink to="/companies" className={navLinkClass}>
              Companies
            </NavLink>

            <NavLink to="/career-resources" className={navLinkClass}>
              Career Resources
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>

            {/* FAQ */}
            <NavLink to="/faq" className={navLinkClass}>
              FAQ
            </NavLink>

          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              aria-label="Toggle theme"
              title={
                theme === 'light'
                  ? 'Switch to dark mode'
                  : 'Switch to light mode'
              }
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            {/* Login */}
            <Link
              to="/login"
              className="text-sm font-semibold text-gray-700 dark:text-gray-200 hover:text-blue-600 transition"
            >
              Login
            </Link>

            {/* Sign Up */}
            <Link
              to="/register"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Get Started
            </Link>

          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">

            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <span className="text-2xl">×</span>
              ) : (
                <span className="text-2xl">☰</span>
              )}
            </button>

          </div>

        </div>

        {/* Mobile Navigation Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 dark:border-gray-800 py-4 space-y-4 flex flex-col">

            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={navLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/jobs"
              onClick={closeMenu}
              className={navLinkClass}
            >
              Find Jobs
            </NavLink>

            <NavLink
              to="/companies"
              onClick={closeMenu}
              className={navLinkClass}
            >
              Companies
            </NavLink>

            <NavLink
              to="/career-resources"
              onClick={closeMenu}
              className={navLinkClass}
            >
              Career Resources
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenu}
              className={navLinkClass}
            >
              About Us
            </NavLink>

            {/* Mobile Contact */}
            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={navLinkClass}
            >
              Contact
            </NavLink>

            {/* Mobile FAQ */}
            <NavLink
              to="/faq"
              onClick={closeMenu}
              className={navLinkClass}
            >
              FAQ
            </NavLink>

            {/* Mobile Login & Register */}
            <div className="flex flex-col gap-3 pt-3 border-t border-gray-200 dark:border-gray-800">

              <Link
                to="/login"
                onClick={closeMenu}
                className="text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={closeMenu}
                className="bg-blue-600 hover:bg-blue-700 text-white text-center text-sm font-semibold px-5 py-2.5 rounded-lg transition"
              >
                Get Started
              </Link>

            </div>

          </div>
        )}

      </div>
    </nav>
  )
}

export default Navbar
