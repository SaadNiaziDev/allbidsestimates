import { heroStats } from "../../data/homePageData"
import MaterialIcon from "../MaterialIcon"

function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark/95 via-background-dark/70 to-transparent" />
        <img
          alt="Modern construction site at sunset"
          className="h-full w-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvT5CQKWWsqtsERm6aXqU7LK_cPvw3fzxyNhEFC2tOTWvIrpyghD7c7pImulhzY_08NyjGZPlw2IU1pAza8TUT7x8zTdcrGhdpifZAk3dkz2NKFRJsN7-fenI00EMRYe2nArde8oEvjItWlOw-aVm09VTzqulyPOxA6esA9IGkiI_9N36tMXWNBgBdiIKRJYMarPO9dSBWGgT9QVZp6T1ZySCCLY_YfzdSCbqB1gbkqMIw1VwVGFRGV3QmeaiTBKWofZMWN2KTD5lY"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            <MaterialIcon icon="construction" className="text-base" />
            Your Trusted Construction Estimating Partner
          </div>

          <h2 className="mb-6 text-4xl font-black leading-tight text-white sm:text-5xl">
            Exact Construction Estimates for Your Projects
          </h2>

          <p className="mb-10 text-lg leading-relaxed text-slate-200/90">
            Comprehensive services for construction professionals, built on
            transparency, accuracy, and real-world takeoffs.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-4 text-sm font-bold text-white transition-all hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/40"
              href="#/contact"
            >
              Get Started
              <MaterialIcon icon="arrow_forward" />
            </a>
            <a
              className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 px-8 py-4 text-sm font-bold text-white/95 backdrop-blur-sm transition-all hover:bg-white/20"
              href="#/services"
            >
              View Services
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {(heroStats ?? []).map((stat) =>
              stat ? (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-background-dark/30 px-6 py-5"
                >
                  <div className="text-3xl font-black text-primary">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-200/80">
                    {stat.label}
                  </div>
                </div>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
