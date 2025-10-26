import { Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.jpg";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Manish Enterprises Logo" className="h-12 w-12 rounded-full object-contain" />
            <div>
              <h1 className="text-xl font-bold text-primary">Manish Enterprise</h1>
              <p className="text-xs text-muted-foreground">Ceramic Refractory Solutions</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="/#home" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Home
            </a>
            <a href="/#products" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Products
            </a>
            <Link to="/order" className="text-sm font-medium text-accent hover:text-accent/80 transition-colors">
              Place Order
            </Link>
            <a href="/#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              About
            </a>
            <a href="/#contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:9428508692" className="flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors">
              <Phone className="h-4 w-4" />
              <span className="font-medium">9428508692</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
