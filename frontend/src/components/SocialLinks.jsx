import * as FaIcons from 'react-icons/fa'
import * as Fa6Icons from 'react-icons/fa6'
import { socialLinks } from '../data/content'

const iconMap = {
  ...FaIcons,
  ...Fa6Icons,
  FaXTwitter: Fa6Icons.FaXTwitter,
}

export default function SocialLinks({ size = "text-xl", dark = false }) {
  return (
    <div className="flex items-center gap-3">
      {socialLinks.map((s) => {
        const Icon = iconMap[s.icon] || FaIcons.FaShareAlt
        return (
          <a
            key={s.name}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.name}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 ${
              dark ? "bg-white/10 text-white hover:bg-secondary" : "bg-primary text-white hover:bg-secondary"
            } ${size}`}
          >
            <Icon />
          </a>
        )
      })}
    </div>
  )
}