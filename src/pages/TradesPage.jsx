import PageShell from "../components/PageShell"
import CTASection from "../components/landing/CTASection"
import HeroFallback from "../components/landing/HeroFallback"
import TradesSection from "../components/landing/TradesSection"

function TradesPage() {
  return (
    <PageShell>
      <HeroFallback
        eyebrow="Trades"
        title="Trade-Specific Takeoffs & Estimating"
        description="Choose the trade you need and get accurate, bid-ready takeoffs—built for speed, clarity, and fewer surprises."
      />

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-primary/10 bg-white/60 p-6 dark:bg-primary/5">
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
                Speed
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Quick turnaround to keep bids moving when deadlines matter.
              </p>
            </div>
            <div className="rounded-xl border border-primary/10 bg-white/60 p-6 dark:bg-primary/5">
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
                Accuracy
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Double-checking and detailed line items to reduce missing scope.
              </p>
            </div>
            <div className="rounded-xl border border-primary/10 bg-white/60 p-6 dark:bg-primary/5">
              <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
                Clarity
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Reports that are easy to understand and ready to share.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TradesSection />
      <CTASection />
    </PageShell>
  )
}

export default TradesPage

