import MaterialIcon from "../MaterialIcon"

function HeroFallback({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark/95 via-background-dark/70 to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {eyebrow ? (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
              <MaterialIcon icon="architecture" className="text-base" />
              {eyebrow}
            </div>
          ) : null}
          <h2 className="text-4xl font-black leading-tight text-white sm:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-6 text-lg leading-relaxed text-slate-200/90">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export default HeroFallback

