import MaterialIcon from "../MaterialIcon"
import { trades } from "../../data/tradesData"

function TradesMiniGrid({ limit }) {
  const items = (trades ?? []).slice(0, typeof limit === "number" ? limit : trades.length)

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {(items ?? []).map((trade) =>
        trade ? (
          <a
            key={trade.slug}
            href={`#/trades/${trade.slug}`}
            className="group rounded-xl border border-slate-200 bg-white p-7 transition-all hover:border-primary dark:border-primary/10 dark:bg-background-dark/30"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <MaterialIcon icon={trade.icon} className="text-2xl" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-primary dark:text-white">
                  {trade.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {trade.short}
                </p>
              </div>
            </div>
          </a>
        ) : null,
      )}
    </div>
  )
}

export default TradesMiniGrid

