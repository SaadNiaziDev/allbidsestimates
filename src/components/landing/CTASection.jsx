import MaterialIcon from "../MaterialIcon"

function CTASection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary p-12 text-background-dark">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl font-black md:text-5xl">
              Ready to Optimize Your Next Project?
            </h2>
            <p className="mt-6 text-lg font-medium opacity-90">
              Contact All Bids Estimates for precise, transparent construction
              cost estimating and takeoff services.
            </p>
            <a
              className="mt-10 inline-flex items-center justify-center rounded-xl bg-background-dark px-10 py-4 font-bold text-primary transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-primary/40"
              href="#/contact"
            >
              Get Started
              <MaterialIcon icon="arrow_forward" className="ml-2" />
            </a>
          </div>

          <div className="absolute right-0 top-0 p-8 opacity-10">
            <MaterialIcon icon="architecture" className="text-[15rem]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTASection
