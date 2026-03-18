import { trustBullets } from "../../data/homePageData"
import MaterialIcon from "../MaterialIcon"

function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-3 text-primary text-sm font-bold uppercase tracking-widest">
              About All Bids Estimates
            </div>
            <h2 className="mb-6 text-4xl font-bold text-slate-900 dark:text-white">
              Accurate, Transparent Estimates You Can Trust
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              All Bids Estimates is a U.S.-based estimating company specializing
              in construction cost estimation services for residential,
              commercial, and industrial projects. We bridge the gap between
              your construction vision and the financial clarity you need to
              make it real.
            </p>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Our team combines real-world construction experience with
              technical expertise and deep understanding of U.S. building
              markets—so your estimates are practical, detail-rich, and ready
              for planning and bidding.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-sm dark:border-primary/20 dark:bg-primary/5">
            <h3 className="mb-8 text-lg font-bold text-slate-500 uppercase tracking-widest">
              Why We Stand Out
            </h3>
            <ul className="space-y-5">
              {(trustBullets ?? []).map((bullet) =>
                bullet ? (
                  <li key={bullet} className="flex items-start gap-3">
                    <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 text-primary">
                      <MaterialIcon icon="verified" className="text-xl" />
                    </div>
                    <p className="text-slate-700 dark:text-slate-300">
                      {bullet}
                    </p>
                  </li>
                ) : null,
              )}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
              <MaterialIcon icon="schedule" className="text-primary" />
              Delivery built for contractors who need numbers fast.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
