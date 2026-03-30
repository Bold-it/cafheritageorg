import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/heritage-africa-logo.jpg";

const Footer = () => (
  <footer className="bg-green-dark text-primary-foreground/80">
    <div className="container mx-auto px-6 py-16">
      <div className="grid md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Heritage Africa" className="h-10 w-10 rounded-md" />
            <span className="font-display font-bold text-lg text-primary-foreground">Heritage Africa</span>
          </div>
          <p className="text-sm leading-relaxed">
            Empowering communities through health, education, and cultural preservation across Ghana.
          </p>
          <div className="flex gap-3 mt-6">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-foreground transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold text-primary-foreground mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {["About Us", "Programs", "News", "Contact"].map((item) => (
              <li key={item}>
                <Link to={`/${item.toLowerCase().replace(" ", "-")}`} className="hover:text-gold transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold text-primary-foreground mb-4">Programs</h4>
          <ul className="space-y-2.5 text-sm">
            {["Health & Wellness", "Education", "Cultural Preservation"].map((item) => (
              <li key={item}>
                <Link to="/programs" className="hover:text-gold transition-colors">{item}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold text-primary-foreground mb-4">Support Us</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/donate" className="hover:text-gold transition-colors">Make a Donation</Link></li>
            <li><Link to="/volunteer" className="hover:text-gold transition-colors">Volunteer</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Partner With Us</Link></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="border-t border-primary-foreground/10">
      <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <p>© {new Date().getFullYear()} Heritage Africa. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
