import * as FaIcons from 'react-icons/fa'

export default function ServiceCard({ icon, title, description }) {
  const Icon = FaIcons[icon] || FaIcons.FaStar
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 group">
      <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-2xl mb-5 group-hover:bg-primary group-hover:text-white transition-colors">
        <Icon />
      </div>
      <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed text-sm">{description}</p>
    </div>
  )
}