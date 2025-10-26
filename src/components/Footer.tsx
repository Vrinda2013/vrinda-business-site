import logo from "@/assets/logo.jpg";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Manish Enterprises Logo" className="h-10 w-10 rounded-full object-contain bg-white p-1" />
              <div>
                <h3 className="font-bold text-lg">Manish Enterprise</h3>
                <p className="text-xs text-primary-foreground/80">Since 1982</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Your trusted partner for high-quality ceramic refractory solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#home" className="hover:text-accent transition-colors">Home</a>
              </li>
              <li>
                <a href="#products" className="hover:text-accent transition-colors">Products</a>
              </li>
              <li>
                <a href="#about" className="hover:text-accent transition-colors">About Us</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Ahmedabad, Gujarat</li>
              <li>
                <a href="tel:9428508692" className="hover:text-accent transition-colors">
                  Phone: 9428508692
                </a>
              </li>
              <li>
                <a href="mailto:mec1982@gmail.com" className="hover:text-accent transition-colors">
                  Email: mec1982@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/70">
          <p>&copy; {new Date().getFullYear()} Manish Enterprise. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
