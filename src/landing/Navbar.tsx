import { Button } from "./ui/button";
import { GraduationCap, Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-lg bg-white/90">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-semibold">CampusConnect</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#marketplace" className="text-gray-700 hover:text-purple-600 transition-colors">
              Marketplace
            </a>
            <a href="#auction" className="text-gray-700 hover:text-purple-600 transition-colors">
              Auction
            </a>
            <a href="#marketplace" className="text-gray-700 hover:text-purple-600 transition-colors">
              Deals
            </a>
            <a href="#events" className="text-gray-700 hover:text-purple-600 transition-colors">
              Events
            </a>
            <a href="#contact" className="text-gray-700 hover:text-purple-600 transition-colors">
              Contact
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost" className="text-purple-600 hover:bg-black hover:text-white">
                Sign In
              </Button>
            </Link>
            <Link to="/auth?tab=signup">
              <Button 
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
                onClick={() => window.scrollTo(0, 0)}
              >
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <a href="#marketplace" className="block text-gray-700 hover:text-purple-600 transition-colors">
              Marketplace
            </a>
            <a href="#auction" className="block text-gray-700 hover:text-purple-600 transition-colors">
              Auction
            </a>
            <a href="#marketplace" className="block text-gray-700 hover:text-purple-600 transition-colors">
              Deals
            </a>
            <a href="#events" className="block text-gray-700 hover:text-purple-600 transition-colors">
              Events
            </a>
            <a href="#contact" className="block text-gray-700 hover:text-purple-600 transition-colors">
              Contact
            </a>
            <div className="flex flex-col gap-2 pt-4">
              <Link to="/auth" className="w-full">
                <Button variant="ghost" className="text-purple-600 hover:bg-black hover:text-white w-full">
                  Sign In
                </Button>
              </Link>
              <Link to="/auth?tab=signup" className="w-full">
                <Button 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 w-full"
                  onClick={() => {
                    setIsMenuOpen(false);
                    window.scrollTo(0, 0);
                  }}
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
