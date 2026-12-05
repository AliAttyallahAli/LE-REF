import SectionTitle from '../components/SectionTitle'
import { news } from '../data/content'

export default function News() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-x">
        <SectionTitle subtitle="À la une" title="Actualités & Informations" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.map((n) => (
            <article key={n.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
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
  )
}