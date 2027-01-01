interface SectionHeadingProps {
  title: string
  subtitle?: string
  center?: boolean
}

export default function SectionHeading({ title, subtitle, center = false }: SectionHeadingProps) {
  return (
    <h2 className={center ? "chapter-title text-center" : "chapter-title"}>
      {title}
      {subtitle && <span className="block mt-3 text-base font-sans">{subtitle}</span>}
    </h2>
  )
}
