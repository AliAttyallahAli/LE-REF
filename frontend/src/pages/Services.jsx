import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/content'

export default function Services() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-x">
        <SectionTitle subtitle="Notre expertise" title="Nos services" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.id} {...s} />
          ))}
        </div>

        <div className="mt-16 bg-primary text-white rounded-3xl p-10 text-center">
          <h3 className="text-2xl font-bold mb-3">Un besoin spécifique ?</h3>
          <p className="text-gray-200 mb-6">
            Contactez-nous pour discuter d'un service sur mesure.
          </p>
          <Link to="/contact" className="btn-primary bg-secondary text-dark hover:bg-white">
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  )
}