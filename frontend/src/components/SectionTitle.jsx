export default function SectionTitle({ subtitle, title, center = true }) {
  return (
    <div className={center ? "text-center mb-12" : "mb-12"}>
      {subtitle && (
        <span className="inline-block text-secondary font-semibold tracking-widest uppercase text-sm mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-primary">{title}</h2>
      <div className={`h-1 w-20 bg-secondary mt-4 rounded-full ${center ? "mx-auto" : ""}`} />
    </div>
  )
}