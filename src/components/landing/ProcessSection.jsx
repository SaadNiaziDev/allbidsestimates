import MaterialIcon from "../MaterialIcon"
import { processSteps } from "../../data/homePageData"

function ProcessSection() {
  return (
    <section className="bg-slate-50 py-24 dark:bg-primary/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 text-primary text-sm font-bold uppercase tracking-widest">
              Our Process
            </div>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
              Step-by-Step Construction Cost Estimating
            </h2>
          </div>
          <div className="rounded-full border border-primary/20 bg-white/60 px-6 py-3 text-sm font-bold text-primary shadow-sm dark:bg-background-dark/40">
            Transparent. Accurate. Reliable.
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {(processSteps ?? []).map((step, idx) =>
            step ? (
              <article
                key={step.title}
                className="rounded-xl border border-slate-200 bg-white p-8 transition-all hover:border-primary dark:border-primary/10 dark:bg-background-dark/30"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20 text-primary">
                    <span className="text-xl font-black">{idx + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                </div>
                <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
                <div className="mt-6">
                  <MaterialIcon
                    icon="check_circle"
                    className="text-primary"
                  />
                </div>
              </article>
            ) : null,
          )}
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
