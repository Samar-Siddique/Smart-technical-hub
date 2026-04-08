import { useMemo } from "react";
import { Facebook, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const quickLinks = useMemo(() => [
    { name: "Home", path: "/" },
    { name: "Training Programs", path: "/training" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ], []);

  const socialLinks = useMemo(() => [
    { icon: Facebook, href: "https://www.facebook.com/share/1EVou8EBYi/?mibextid=wwXIfr" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/smart-technical-hub-uae-9626b52ab?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" },
    { icon: Youtube, href: "https://youtube.com/@Smarttechnicallhub" },
  ], []);

  return (
    <footer className="bg-slate-900 text-slate-50 dark:bg-black dark:border-t dark:border-border/20">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <Link to="/" className="flex items-center group">
                <img
                  src="/orignal-logo.PNG"
                  alt="Smart Technical HUB Logo"
                  className="w-16 h-16 lg:w-20 lg:h-20 object-cover bg-white rounded-lg p-1"
                />
              </Link>
            </div>
            <p className="text-slate-300 mb-4">
              Empowering learners worldwide with premium online courses and training programs.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-primary flex items-center justify-center transition-all duration-300 hover:scale-110 text-white"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-300 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Categories</h3>
            <ul className="space-y-2 text-slate-300">
              <li className="hover:text-primary cursor-pointer transition-colors">Web Development</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Data Science</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Business</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Design</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Marketing</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start space-x-2">
                <Mail size={20} className="mt-1 flex-shrink-0" />
                <span>info@smarttechnicalhub.com</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone size={20} className="mt-1 flex-shrink-0" />
                <div className="flex flex-col space-y-1">
                  <a href="tel:+971567080846" className="hover:text-primary transition-colors">+971 56 708 0846</a>
                  <a href="tel:+971565606105" className="hover:text-primary transition-colors">+971 56 560 6105</a>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <div className="flex flex-col space-y-1">
                  <span className="font-semibold text-white">Main Office - Ajman:</span>
                  <span>BC-889134, 26th Floor, Amber Gem Tower, Ajman</span>
                  <span className="font-semibold mt-2 text-white">Sharjah Office:</span>
                  <span>Ahmed bin Majid Street Al Majaz-1 Aldeyar 303 Sharjah UAE</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-slate-400">
          <p>&copy; {new Date().getFullYear()} Smart Technical HUB. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
