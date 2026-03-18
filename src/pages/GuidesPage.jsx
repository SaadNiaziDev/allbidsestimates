import PageShell from "../components/PageShell"
import CTASection from "../components/landing/CTASection"
import HeroFallback from "../components/landing/HeroFallback"
import MaterialIcon from "../components/MaterialIcon"
import { guides } from "../data/guidesData"

function GuidesPage() {
  return (
    <PageShell>
      <HeroFallback
        eyebrow="Guides"
        title="Construction Estimating Learn Hub"
        description="Quick, practical explanations to help contractors and project teams make better estimating decisions."
      />

      <section className="px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Popular Guides
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Start with the basics, then level up your accuracy and speed.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {(guides ?? []).map((g) =>
              g ? (
                <a
                  key={g.slug}
                  href={`#/guides/${g.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:border-primary dark:border-primary/20 dark:bg-primary/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
                      <MaterialIcon icon={g.icon} className="text-2xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-primary dark:text-white">
                        {g.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        {g.short}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-sm font-bold text-primary">
                      Read guide
                    </span>
                    <MaterialIcon
                      icon="arrow_right_alt"
                      className="text-xl text-slate-500 group-hover:text-primary"
                    />
                  </div>
                </a>
              ) : null,
            )}
          </div>
        </div>
      </section>

      <CTASection />
    </PageShell>
  )
}

export default GuidesPage

