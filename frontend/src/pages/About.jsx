import { FaBullseye, FaEye, FaHeart } from 'react-icons/fa'
import SectionTitle from '../components/SectionTitle'

const values = [
  { icon: FaBullseye, title: "Notre mission", text: "Informer avec rigueur, objectivité et professionnalisme pour éclairer nos lecteurs." },
  { icon: FaEye, title: "Notre vision", text: "Devenir une référence média incontournable, proche de sa communauté." },
  { icon: FaHeart, title: "Nos valeurs", text: "Intégrité, proximité, engagement et respect de la déontologie journalistique." },
]

export default function About() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-x">
        <SectionTitle subtitle="Qui sommes-nous" title="À propos du Journal Le Refent" />

        <div className="max-w-3xl mx-auto text-gray-700 leading-relaxed space-y-4 mb-16">
          <p>
            Le <strong>Journal Le Refent</strong> est un média d'information engagé,
            fondé sur des valeurs de rigueur, d'objectivité et de proximité avec ses lecteurs.
            Depuis sa création, il s'efforce de fournir une information fiable et de qualité.
          </p>
          <p>
            Notre rédaction couvre l'actualité locale, nationale et internationale,
            et propose des analyses, des reportages et des interviews exclusives.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-2xl mb-4">
                <v.icon />
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">{v.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}