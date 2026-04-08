import { useMemo, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { ModeToggle } from "./mode-toggle";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = useMemo(() => [
    { name: "Home", path: "/" },
    { name: "Engineering Consultancy", path: "/engineering-consultancy" },
    { name: "Training Programs", path: "/training" },
    { name: "IT Services", path: "/it-services" },
    { name: "Media Hub", path: "/media-hub" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ], []);

  const isActive = useCallback((path: string) => {
    if (path === '/it-services') {
      return location.pathname.startsWith('/it-services');
    }
    if (path === '/training') {
      return location.pathname.startsWith('/training');
    }
    if (path === '/media-hub') {
      return ['/media-hub', '/media-hub-services', '/media-hub-training'].includes(location.pathname);
    }
    return location.pathname === path;
  }, [location.pathname]);

  const toggleMenu = useCallback(() => setIsMenuOpen(prev => !prev), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-[9999] bg-background border-b border-border transition-all duration-300 ${isMenuOpen ? 'h-screen lg:h-auto' : ''}`}>
      {/* Top Marquee Banner */}
      <div className="bg-[#EFA00B] text-black overflow-hidden py-2 relative z-[10000]">
        <div className="whitespace-nowrap animate-marquee flex items-center gap-8 font-bold text-sm tracking-wide uppercase">
          {Array(8).fill("• 25% Discount on Engineering training programs").map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </div>
      </div>

      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col">
        <div className="flex items-center justify-between h-16 lg:h-20 flex-shrink-0 py-2">
          {/* Logo */}
          <Link to="/" className="flex items-center group" onClick={closeMenu}>
            <img
              src="/orignal-logo.PNG"
              alt="Smart Technical HUB Logo"
              className="h-14 lg:h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive(item.path) ? "default" : "ghost"}
                  className={`font-medium text-sm px-4 py-2 h-auto ${isActive(item.path) ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
                    }`}
                >
                  {item.name}
                </Button>
              </Link>
            ))}
            <ModeToggle />
          </div>

          {/* Mobile & Tablet Menu Button */}
          <button
            className="lg:hidden p-3 rounded-lg transition-all duration-300 relative w-12 h-12 flex items-center justify-center overflow-hidden"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <Menu
              size={32}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 delay-150 ${isMenuOpen ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
                }`}
            />
            <X
              size={32}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 delay-150 ${isMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
                }`}
            />
          </button>
        </div>

        {/* Mobile & Tablet Menu - Full Height */}
        {isMenuOpen && (
          <div className="lg:hidden flex-1 overflow-y-auto py-8 border-t border-border animate-fade-in">
            <div className="flex flex-col space-y-3 h-full">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                >
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-left ${isActive(item.path) ? 'font-semibold text-foreground' : ''
                      }`}
                  >
                    {item.name}
                  </Button>
                </Link>
              ))}
              <div className="px-2 py-2 flex items-center justify-between">
                <span className="text-sm font-medium">Theme</span>
                <ModeToggle />
              </div>
              <Button variant="gradient" size="lg" className="w-full mt-6">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
