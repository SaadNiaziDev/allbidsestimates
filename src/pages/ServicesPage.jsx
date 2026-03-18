import PageShell from "../components/PageShell"
import CTASection from "../components/landing/CTASection"
import HeroFallback from "../components/landing/HeroFallback"
import TradesMiniGrid from "../components/landing/TradesMiniGrid"
import MaterialIcon from "../components/MaterialIcon"
import { services } from "../data/homePageData"

function ServicesPage() {
  return (
    <PageShell>
      <HeroFallback
        eyebrow="Services"
        title="Construction Cost Estimating Services"
        description="Cost estimating, design services, bid preparation, and consultation designed to help you budget accurately and win more bids."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Expert Solutions
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {(services ?? []).map((service) =>
              service ? (
                <article
                  key={service.title}
                  className="rounded-xl border border-slate-200 bg-white p-8 transition-all hover:border-primary dark:border-primary/10 dark:bg-primary/5"
                >
                  <div className="mb-6 flex h-14 items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/20 text-primary">
                      <MaterialIcon icon={service.icon} className="text-3xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {service.title}
                      </h3>
                    </div>
                    <div className="mt-1 text-xs font-bold uppercase tracking-widest text-primary">
                      Service
                    </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">
                    {service.description}
                  </p>
                </article>
              ) : null,
            )}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Trades we Support
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
              Takeoffs and estimating across major construction trades—built for contractors who need accuracy fast.
            </p>
          </div>
          <TradesMiniGrid limit={6} />
        </div>
      </section>

      <CTASection />
    </PageShell>
  )
}

export default ServicesPage

