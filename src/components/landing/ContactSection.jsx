import MaterialIcon from "../MaterialIcon"
import { footerContact } from "../../data/homePageData"

function ContactSection() {
  return (
    <section id="contact" className="border-t border-primary/20 bg-background-light py-24 dark:bg-background-dark/30">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 md:grid-cols-2 sm:px-6 lg:px-8">
        <div>
          <h2 className="mb-6 text-4xl font-bold text-slate-900 dark:text-white">
            Get in Touch
          </h2>
          <p className="mb-10 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Have a project in mind? We would love to help with reliable
            construction cost estimation and takeoff services.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <MaterialIcon icon="phone" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  Phone
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {footerContact.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <MaterialIcon icon="mail" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  Email
                </h3>
                <p className="text-primary font-medium">
                  {footerContact.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                <MaterialIcon icon="location_on" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  Address
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {footerContact.address}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-primary/10 bg-white p-8 shadow-2xl dark:bg-background-dark">
          <form action="#" className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  Full Name
                </label>
                <input
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="John Doe"
                  type="text"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  Email Address
                </label>
                <input
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  placeholder="john@example.com"
                  type="email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Subject
              </label>
              <select className="w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-800 dark:bg-slate-900 dark:text-white">
                <option>Cost Estimating</option>
                <option>Bid Preparation</option>
                <option>Consultation</option>
                <option>Takeoff Services</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">
                Message
              </label>
              <textarea
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                placeholder="Tell us about your project scope, location, and timeline."
                rows="4"
              />
            </div>

            <button
              className="w-full rounded-lg bg-primary py-4 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
              type="submit"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
