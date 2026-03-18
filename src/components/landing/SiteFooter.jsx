import { footerQuickLinks, footerContact } from "../../data/homePageData"
import MaterialIcon from "../MaterialIcon"

function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 px-4 py-12 text-slate-400 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-6 flex items-center gap-3 text-white">
              <MaterialIcon icon="architecture" className="text-3xl text-primary" />
              <h3 className="text-xl font-bold">All Bids Estimates</h3>
            </div>
            <p className="mb-6 max-w-sm">
              Precision, transparency, and reliable construction cost
              estimating across the USA.
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-bold text-slate-200">Phone:</span>{" "}
                {footerContact.phone}
              </p>
              <p>
                <span className="font-bold text-slate-200">Email:</span>{" "}
                {footerContact.email}
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-bold text-white">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              {(footerQuickLinks ?? []).map((link) =>
                link ? (
                  <li key={link.label}>
                    <a
                      className="transition-colors hover:text-primary"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </li>
                ) : null,
              )}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-bold text-white">Office</h4>
            <p className="max-w-xs text-sm">
              {footerContact.address}
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs">
          © 2024 All Bids Estimates. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
