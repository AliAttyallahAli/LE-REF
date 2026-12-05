import { Link } from 'react-router-dom'
import { FaArrowRight, FaNewspaper } from 'react-icons/fa'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import SocialLinks from '../components/SocialLinks'
import { services, news, siteInfo } from '../data/content'

// 👇 IMPORT DE L'IMAGE DE FOND
import bgImage from '../assets/background-hero.jpg' 

export default function Home() {
  return (
    <>
      {/* HERO AVEC IMAGE DE FOND */}
      <section 
        className="relative text-white overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        {/* Voile dégradé sombre pour garantir la lisibilité du texte */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-dark/90 to-primary/80" />
        
        {/* Petit effet de lumière (conservé de votre design original) */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_30%,white,transparent_40%),radial-gradient(circle_at_80%_70%,#C9A227,transparent_40%)]" />
        
        <div className="container-x relative py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-secondary/20 text-secondary px-4 py-1 rounded-full text-sm font-semibold mb-5">
              Journal d'information
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              L'information qui <span className="text-secondary">vous ressemble</span>
            </h1>
            <p className="text-lg text-gray-200 mb-8 max-w-lg">
              Suivez toute l'actualité du Journal Le Refent, découvrez nos services
              et rejoignez notre communauté sur les réseaux sociaux.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/actualites" className="btn-primary bg-secondary text-dark hover:bg-white">
                <FaNewspaper /> Lire les actualités
              </Link>
              <Link to="/services" className="btn-outline border-white text-white hover:bg-white hover:text-primary">
                Nos services <FaArrowRight />
              </Link>
            </div>
            <div className="mt-10">
              <p className="text-sm text-gray-300 mb-3">Suivez-nous</p>
              <SocialLinks dark />
            </div>
          </div>

          {/* CARTE "ÉDITION DU JOUR" */}
          <div className="hidden md:flex justify-center">
            <div className="relative w-80 h-96 bg-white/10 backdrop-blur rounded-3xl border border-white/20 p-8 shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-secondary text-dark flex items-center justify-center font-extrabold text-2xl mb-6">
                R
              </div>
              <p className="text-secondary font-semibold tracking-widest text-xs uppercase mb-2">Édition du jour</p>
              <h3 className="text-2xl font-bold mb-3">Le Refent</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {siteInfo.slogan}. Retrouvez nos analyses, reportages et
                interviews exclusives.
              </p>
              <div className="absolute bottom-8 right-8 text-6xl text-secondary/30 font-serif">"</div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-20 bg-light">
        <div className="container-x">
          <SectionTitle subtitle="Ce que nous offrons" title="Nos services" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((s) => (
              <ServiceCard key={s.id} {...s} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="btn-outline">
              Voir tous les services <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWS PREVIEW */}
      <section className="py-20 bg-white">
        <div className="container-x">
          <SectionTitle subtitle="À la une" title="Dernières actualités" />
          <div className="grid gap-6 md:grid-cols-3">
            {news.map((n) => (
              <article key={n.id} className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
                <div className="h-2 bg-secondary" />
                <div className="p-6">
                  <span className="text-xs font-semibold text-accent uppercase">{n.category}</span>
                  <h3 className="text-lg font-bold text-primary mt-2 mb-2">{n.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{n.excerpt}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(n.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SOCIAL */}
      <section className="py-20 bg-primary text-white">
        <div className="container-x text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Rejoignez notre communauté</h2>
          <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
            Retrouvez-nous sur les réseaux sociaux pour ne rien manquer de l'actualité.
          </p>
          <div className="flex justify-center">
            <SocialLinks dark size="text-2xl" />
          </div>
        </div>
      </section>
    </>
  )
}