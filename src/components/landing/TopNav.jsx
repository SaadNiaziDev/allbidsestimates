import MaterialIcon from "../MaterialIcon"

import { navLinks } from "../../data/homePageData"

function TopNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background-light/80 px-4 py-3 backdrop-blur-md dark:bg-background-dark/80 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-3">
          <a
            href="#/"
            className="flex items-center gap-3"
            aria-label="Go to Home"
          >
            <span className="text-primary">
              <MaterialIcon icon="architecture" className="text-3xl" />
            </span>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">
              All Bids <span className="text-primary">Estimates</span>
            </h1>
          </a>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {(navLinks ?? []).map((link) =>
            link ? (
              <a
                key={link.label}
                className="text-sm font-medium text-slate-700 transition-colors hover:text-primary dark:text-slate-200"
                href={link.href}
              >
                {link.label}
              </a>
            ) : null,
          )}
        </nav>

        <a
          className="hidden rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white transition-all hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-primary/40 md:inline-flex"
          href="#/contact"
        >
          Get Started
        </a>
      </div>
    </header>
  )
}

export default TopNav
