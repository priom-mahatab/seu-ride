import { Button } from "@/components/ui/button";
import { Car, Menu } from "lucide-react";
import { Link } from "react-router-dom";


const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <Car className="text-primary-foreground" size={20} />
            </div>
            <Link to="/" className="text-lg font-semibold">RideSEU</Link>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#ride" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Ride
            </a>
            <a href="#drive" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Drive
            </a>
            <a href="#business" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Business
            </a>
            <a href="#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              About
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="hidden sm:inline-flex text-sm font-medium" asChild>
              <Link to="/login">Log in</Link>
            </Button>
            <Button variant="ghost" className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium px-4" asChild>
              <Link to="/signup">Sign up</Link>
            </Button>
            {/* <Button variant="ghost" size="sm" className="md:hidden">
              <Menu size={20} />
            </Button> */}
          </div>
        </div>
      </div>
    </header>
  )
};

export default Header;
