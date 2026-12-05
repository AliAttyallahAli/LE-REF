import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center py-20">
      <div className="text-center px-4">
        <h1 className="text-7xl font-extrabold text-primary mb-4">404</h1>
        <p className="text-gray-600 mb-8">Page introuvable.</p>
        <Link to="/" className="btn-primary">Retour à l'accueil</Link>
      </div>
    </section>
  )
}