import SiteFooter from "./landing/SiteFooter"
import TopNav from "./landing/TopNav"

function PageShell({ children }) {
  return (
    <div className="bg-background-light text-slate-900 dark:bg-background-dark dark:text-slate-100 transition-colors duration-300">
      <TopNav />
      <main>{children}</main>
      <SiteFooter />
    </div>
  )
}

export default PageShell

