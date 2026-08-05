import { useState } from "react"
import { Compass } from "lucide-react"
import { Link, NavLink, useLocation } from "react-router-dom"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Explore India", to: "/explore" },
]

function Navbar({ blurred }) {
  const { pathname } = useLocation()
  const [active, setActive] = useState(pathname.startsWith("/explore") ? "Explore India" : "Home")

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border bg-surface-alt transition-all duration-500",
        blurred && "blur-sm opacity-70"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setActive("Home")}>
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Compass className="size-5" />
          </span>
          <span className="font-heading text-h6">Safarnama</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setActive(link.label)}
              className={cn(
                "rounded-md px-3 py-2 text-nav transition-colors outline-none",
                "focus-visible:ring-2 focus-visible:ring-ring",
                "hover:bg-muted/30 hover:text-foreground",
                active === link.label ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <Button>Login</Button>
      </nav>
    </header>
  )
}

export default Navbar
