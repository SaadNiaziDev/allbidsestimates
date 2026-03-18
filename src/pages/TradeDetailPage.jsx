import { useMemo } from "react"
import { useParams } from "react-router-dom"
import CTASection from "../components/landing/CTASection"
import PageShell from "../components/PageShell"
import MaterialIcon from "../components/MaterialIcon"
import TradesMiniGrid from "../components/landing/TradesMiniGrid"
import HeroFallback from "../components/landing/HeroFallback"
import { tradesBySlug } from "../data/tradesData"

function TradeDetailPage() {
  const params = useParams()
  const slug = params?.slug

  const trade = useMemo(() => {
    const map = tradesBySlug ?? {}
    return slug ? map[slug] : undefined
  }, [slug])

  if (!trade) {
    return (
      <PageShell>
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl border border-primary/20 bg-white/60 p-10 text-center dark:bg-primary/5">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Trade Not Found
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              The trade page you requested is not available.
            </p>
            <a
              className="mt-8 inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-primary/40"
              href="#/trades"
            >
              Back to Trades
            </a>
          </div>
        </section>
      </PageShell>
    )
  }

  return (
    <PageShell>
      <HeroFallback
        eyebrow={trade.title}
        title={trade.heroHeading}
        description={trade.heroSubheading}
      />

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-8 dark:border-primary/20 dark:bg-background-dark/20">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <MaterialIcon icon={trade.icon} className="text-3xl" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {trade.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {trade.short}
                    </p>
                  </div>
                </div>
                {(trade.moreParagraphs ?? []).map((p) =>
                  p ? (
                    <p
                      key={p.slice(0, 30)}
                      className="mb-4 text-slate-600 dark:text-slate-300"
                    >
                      {p}
                    </p>
                  ) : null,
                )}
              </div>

              <div className="mb-10">
                <h4 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
                  Key Benefits
                </h4>
                <ul className="space-y-3">
                  {(trade.bullets ?? []).map((b) =>
                    b ? (
                      <li key={b} className="flex items-start gap-3">
                        <span className="mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                          <MaterialIcon icon="check_circle" className="text-base" />
                        </span>
                        <p className="text-slate-700 dark:text-slate-300">{b}</p>
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            </div>

            <aside className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-primary/20 dark:bg-primary/5">
              <h4 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
                {trade.deliverablesHeading || "Deliverables"}
              </h4>
              <ul className="space-y-3">
                {(trade.deliverables ?? []).map((d) =>
                  d ? (
                    <li key={d} className="flex items-start gap-3">
                      <span className="mt-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                        <MaterialIcon icon="fiber_manual_record" className="text-base" />
                      </span>
                      <p className="text-slate-700 dark:text-slate-300">{d}</p>
                    </li>
                  ) : null,
                )}
              </ul>
              <div className="mt-8">
                <a
                  className="inline-flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-primary/40"
                  href="#/contact"
                >
                  Get A Free Quote
                </a>
              </div>
            </aside>
          </div>

          <div className="mt-16">
            <h4 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
              Other Trade Pages
            </h4>
            <TradesMiniGrid limit={6} />
          </div>
        </div>
      </section>

      <CTASection />
    </PageShell>
  )
}

export default TradeDetailPage

