import { Button } from "@/components/ui/button";
const Header = () => {
  return <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">&</div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium hover:text-accent transition-colors">
              Home
            </a>
            <a href="#services" className="text-sm font-medium hover:text-accent transition-colors">
              Services
            </a>
            <a href="#about" className="text-sm font-medium hover:text-accent transition-colors">
              About
            </a>
            <a href="#support" className="text-sm font-medium hover:text-accent transition-colors">
              Support
            </a>
            <a href="#vault" className="text-sm font-medium hover:text-accent transition-colors">
              Digital Vault
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
            <Button variant="accent" size="sm" className="bg-gray-500 hover:bg-gray-400">Get Started</Button>
          </div>
        </div>
      </div>
    </header>;
};
export default Header;