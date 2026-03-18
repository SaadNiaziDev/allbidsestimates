import PageShell from "../components/PageShell"
import CTASection from "../components/landing/CTASection"
import HeroFallback from "../components/landing/HeroFallback"
import MaterialIcon from "../components/MaterialIcon"
import { trustBullets } from "../data/homePageData"

function AboutPage() {
  return (
    <PageShell>
      <HeroFallback
        eyebrow="About Us"
        title="All Bids Estimates"
        description="A U.S.-based estimating company specializing in construction cost estimation services for residential, commercial, and industrial projects—delivering precise, transparent, and reliable budgets."
      />

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-10 dark:border-primary/20 dark:bg-primary/5">
                <h3 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
                  Our Story
                </h3>
                <p className="mb-4 text-slate-600 dark:text-slate-300">
                  Our journey began with one observation: too many construction
                  projects suffer from inaccurate cost planning—leading to
                  budget overruns, missed deadlines, and stalled work.
                </p>
                <p className="mb-6 text-slate-600 dark:text-slate-300">
                  We founded All Bids Estimates to solve that problem by
                  delivering accurate, timely, detail-rich cost estimates that
                  empower clients to move forward with confidence.
                </p>

                <h4 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
                  What We Do
                </h4>
                <ul className="space-y-3">
                  {[
                    "Project-specific conditions (site preparation, logistics, local building codes)",
                    "Overheads & contingencies to help plan for unexpected costs",
                    "Equipment & tools, labor, and current market pricing for materials",
                    "Estimates built for real-world budgets—practical numbers you can use",
                  ].map((item) =>
                    item ? (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                          <MaterialIcon icon="check_circle" className="text-base" />
                        </span>
                        <p className="text-slate-700 dark:text-slate-300">
                          {item}
                        </p>
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            </div>

            <aside className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-primary/20 dark:bg-background-dark/20">
              <h4 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
                Our Commitment
              </h4>
              <p className="mb-6 text-slate-600 dark:text-slate-400">
                Accurate construction estimates delivered with clarity, tailored
                support, and practical decision-making—so you stay on budget
                from the beginning.
              </p>
              <h5 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
                Why Clients Choose Us
              </h5>
              <ul className="space-y-4">
                {(trustBullets ?? []).map((b) =>
                  b ? (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                        <MaterialIcon icon="verified" className="text-xl" />
                      </span>
                      <p className="text-slate-700 dark:text-slate-300">{b}</p>
                    </li>
                  ) : null,
                )}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <CTASection />
    </PageShell>
  )
}

export default AboutPage

