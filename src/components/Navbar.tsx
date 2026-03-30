import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/heritage-africa-logo.jpg";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "Partners", href: "/team#partners" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "Health & Wellness", href: "/programs#health" },
      { label: "Education", href: "/programs#education" },
      { label: "Cultural Preservation", href: "/programs#culture" },
    ],
  },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (href: string) => location.pathname === href;

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border/50 shadow-sm">
      {/* Top bar */}
      <div className="bg-green-dark">
        <div className="container mx-auto px-6 flex items-center justify-between h-9 text-xs text-primary-foreground/80">
          <span>📧 info@cafheritageorg.africa | 📞 +233 30 123 4567</span>
          <div className="hidden sm:flex gap-4">
            <Link to="/donate" className="text-gold hover:underline font-medium">Donate</Link>
          </div>
        </div>
      </div>

      <nav className="container mx-auto px-6 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Heritage Africa" className="h-10 w-10 rounded-md object-cover" />
          <div className="leading-tight">
            <span className="font-display font-bold text-lg text-foreground">Heritage Africa</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to={item.href}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-1 ${
                  isActive(item.href) ? "text-primary bg-secondary" : "text-foreground/70 hover:text-foreground hover:bg-muted"
                }`}
              >
                {item.label}
                {item.children && <ChevronDown className="w-3.5 h-3.5" />}
              </Link>
              {item.children && openDropdown === item.label && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-card rounded-lg shadow-xl border border-border py-2 animate-fade-in">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.href}
                      className="block px-4 py-2.5 text-sm text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="outline" size="sm" asChild>
            <Link to="/volunteer">Volunteer</Link>
          </Button>
          <Button variant="gold" size="default" className="rounded-full px-6 shadow-lg hover:shadow-xl" asChild>
            <Link to="/donate">Donate Now</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border animate-fade-in">
          <div className="container mx-auto px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-md text-sm font-medium ${
                    isActive(item.href) ? "text-primary bg-secondary" : "text-foreground/70"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children?.map((child) => (
                  <Link
                    key={child.label}
                    to={child.href}
                    onClick={() => setMobileOpen(false)}
                    className="block pl-8 py-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="pt-3 space-y-2">
              <Button variant="outline" className="w-full" asChild>
                <Link to="/volunteer" onClick={() => setMobileOpen(false)}>Volunteer With Us</Link>
              </Button>
              <Button variant="gold" className="w-full" asChild>
                <Link to="/donate" onClick={() => setMobileOpen(false)}>Donate Now</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
