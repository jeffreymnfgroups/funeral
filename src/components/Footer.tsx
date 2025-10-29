import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <h3 className="text-3xl font-bold mb-4">
              It's time to support zero pollution, with renewable resources
            </h3>
            <div className="flex gap-6 text-sm">
              <p>⚡ 0.0kms to support pollution free</p>
              <p>🌱 0.0kms to support tree initiative</p>
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="secondary" size="lg">
              Learn More
            </Button>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl font-bold">&</div>
            
            <nav className="flex gap-8 text-sm">
              <a href="#home" className="hover:text-accent transition-colors">Home</a>
              <a href="#services" className="hover:text-accent transition-colors">Services</a>
              <a href="#about" className="hover:text-accent transition-colors">About</a>
              <a href="#support" className="hover:text-accent transition-colors">Support</a>
              <a href="#vault" className="hover:text-accent transition-colors">Digital Vault</a>
            </nav>

            <div className="flex gap-4">
              <a href="#" aria-label="Facebook" className="hover:text-accent transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-accent transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-accent transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zM12 15a3 3 0 110-6 3 3 0 010 6zm4.5-8.5a.5.5 0 110-1 .5.5 0 010 1z"/></svg>
              </a>
            </div>
          </div>

          <div className="mt-8 text-center text-sm text-background/60">
            <p>© 2025 Funerals& Tech Limited, UAE. All rights reserved. | <a href="#terms" className="hover:text-accent">Terms of Service</a> · <a href="#privacy" className="hover:text-accent">Privacy Policy</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
