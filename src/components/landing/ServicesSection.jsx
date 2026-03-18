import MaterialIcon from "../MaterialIcon"
import { services } from "../../data/homePageData"

function ServicesSection() {
  return (
    <section id="services" className="bg-background-light py-24 dark:bg-background-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <div className="mb-3 text-primary text-sm font-bold uppercase tracking-widest">
            Services
          </div>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
            Construction Cost Estimating Services
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 bg-primary" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {(services ?? []).map((service) =>
            service ? (
              <article
                key={service.title}
                className="group rounded-xl border border-slate-200 bg-white p-8 transition-all hover:border-primary dark:border-primary/10 dark:bg-primary/5"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/20 text-primary transition-transform group-hover:scale-110">
                  <MaterialIcon icon={service.icon} className="text-3xl" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                  {service.description}
                </p>
              </article>
            ) : null,
          )}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
