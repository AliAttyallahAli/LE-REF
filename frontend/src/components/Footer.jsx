import { Link } from 'react-router-dom'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'
import SocialLinks from './SocialLinks'
import { siteInfo } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-16">
      <div className="container-x py-12 grid gap-10 md:grid-cols-3">
        <div>
          <h3 className="text-2xl font-extrabold mb-4 text-secondary">Le Refent</h3>
          <p className="text-gray-300 leading-relaxed">
            {siteInfo.slogan}. Retrouvez toute l'actualité et nos services
            sur notre site officiel.
          </p>
          <div className="mt-5">
            <SocialLinks dark />
          </div>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4">Navigation</h4>
          <ul className="space-y-2 text-gray-300">
            <li><Link to="/" className="hover:text-secondary">Accueil</Link></li>
            <li><Link to="/a-propos" className="hover:text-secondary">À propos</Link></li>
            <li><Link to="/services" className="hover:text-secondary">Services</Link></li>
            <li><Link to="/actualites" className="hover:text-secondary">Actualités</Link></li>
            <li><Link to="/contact" className="hover:text-secondary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4">Contact</h4>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-secondary" /> {siteInfo.address}
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-secondary" /> {siteInfo.phone}
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-secondary" /> {siteInfo.email}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Journal Le Refent. Tous droits réservés.
      </div>
    </footer>
  )
}