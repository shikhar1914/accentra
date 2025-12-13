import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mic, Menu, X } from "lucide-react";

const Navbar = ({ onGetStarted }) => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
        <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/")}
        >
        <img 
            src="logo.png" 
            alt="Accentra Logo" 
            className="w-9 h-9 object-contain"
        />
        <span
            className={`text-xl font-bold transition-colors ${
            isScrolled ? "text-foreground" : "text-white"
      }`}
        >
            Accentra
          </span>
        </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("home")}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isScrolled ? "text-foreground" : "text-white"
              }`}
            >
              How it Works
            </button>


            <Button
              onClick={() => {
                const ctaButton = document.getElementById("cta-button");
                if (ctaButton) {
                  ctaButton.scrollIntoView({ behavior: "smooth", block: "center" });
                }
              }}
              className={`${
                isScrolled

                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-white text-foreground hover:bg-white/90"
              
              }`}
            >
              Get Started
            </Button>
            
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
