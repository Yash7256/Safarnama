import { Compass, Globe, Mail, Share2 } from "lucide-react"
import { Link } from "react-router-dom"

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "Explore India", to: "/explore" },
      { label: "States & UTs", to: "/explore#states" },
      { label: "Interactive Map", to: "/explore#map" },
    ],
  },
  {
    title: "Experiences",
    links: [
      "Mountains",
      "Beaches",
      "Heritage",
      "Wildlife",
      "Spiritual",
      "Food Trails",
    ].map((label) => ({ label, to: "/explore" })),
  },
  {
    title: "Company",
    links: ["About", "Stories", "Careers", "Contact"].map((label) => ({ label, to: "/" })),
  },
]

function Footer() {
  return (
    <footer className="border-t border-black/5 bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Compass className="size-5" />
              </span>
              <span className="font-heading text-h6">Safarnama</span>
            </Link>
            <p className="mt-4 max-w-xs text-small text-muted-foreground">
              A love letter to India. Discover every state, story and flavour the country has to
              offer — one journey at a time.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Globe, Mail, Share2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid size-9 place-items-center rounded-full ring-1 ring-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-caption font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-small text-foreground/75 transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-black/5 pt-6 sm:flex-row">
          <p className="text-caption text-muted-foreground">
            © 2026 Safarnama · Crafted with curiosity in India
          </p>
          <p className="text-caption text-muted-foreground/70">
            36 states · 6 regions · 8 experiences · ∞ stories
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
