import MaterialIcon from "../MaterialIcon"
import { trades } from "../../data/tradesData"

function TradesSection() {
  return (
    <section id="trades" className="bg-slate-50 py-24 dark:bg-primary/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <div className="mb-3 text-primary text-sm font-bold uppercase tracking-widest">
            Trades
          </div>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
            Trade-Specific Takeoffs & Estimating
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 bg-primary" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {(trades ?? []).map((trade) =>
            trade ? (
              <a
                key={trade.slug}
                href={`#/trades/${trade.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-8 transition-all hover:border-primary dark:border-primary/10 dark:bg-background-dark/30"
              >
                <div className="mb-6 flex h-14 items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <MaterialIcon icon={trade.icon} className="text-3xl" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-primary dark:text-white">
                      {trade.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      {trade.short}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-primary">
                    Learn more
                  </span>
                  <MaterialIcon icon="arrow_right_alt" className="text-xl text-slate-500 group-hover:text-primary" />
                </div>
              </a>
            ) : null,
          )}
        </div>
      </div>
    </section>
  )
}

export default TradesSection

