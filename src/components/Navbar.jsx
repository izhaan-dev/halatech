import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products / Solutions' },
  { to: '/partners', label: 'Partner Companies' },
  { to: '/contact', label: 'Contact Us' },
]

function getNavClasses({ isActive }) {
  const baseClasses =
    'rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200'
  return isActive
    ? `${baseClasses} bg-brand-700 text-white`
    : `${baseClasses} text-slate-700 hover:bg-brand-50 hover:text-brand-800`
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex w-full items-center justify-between gap-4 py-4">
        <div className="rounded-md border border-brand-200 bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-900">
          Hala Tech Logo
        </div>

        <button
          type="button"
          className="inline-flex items-center rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          Menu
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={getNavClasses} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {menuOpen ? (
        <div className="grid gap-2 border-t border-slate-200 py-3 md:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={getNavClasses}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
