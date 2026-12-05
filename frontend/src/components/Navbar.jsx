import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import SocialLinks from './SocialLinks'
import { siteInfo } from '../data/content'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/services', label: 'Services' },
  { to: '/actualites', label: 'Actualités' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container-x flex items-center justify-between h-20">
        {/* LOGO IMAGE */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/images/logo-le-refent.png"
            alt="Logo Journal Le Refent"
            className="h-12 w-auto object-contain"
          />
          <div className="leading-tight hidden sm:block">
            <p className="font-extrabold text-primary text-lg">Le Refent</p>
            <p className="text-xs text-gray-500">{siteInfo.slogan}</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `font-medium transition-colors ${
                  isActive ? 'text-secondary' : 'text-primary hover:text-secondary'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <SocialLinks size="text-sm" />
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-2xl text-primary"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block font-medium ${isActive ? 'text-secondary' : 'text-primary'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-gray-100">
            <SocialLinks size="text-sm" />
          </div>
        </div>
      )}
    </header>
  )
}