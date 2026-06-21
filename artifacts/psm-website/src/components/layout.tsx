import { Link, useLocation } from "wouter";
import { Trees, Menu, X, Phone, PhoneCall } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "मुख्य पृष्ठ", href: "/" },
    { label: "हमारे बारे में", href: "/about" },
    { label: "मिशन", href: "/mission" },
    { label: "किसान कार्यक्रम", href: "/farmer" },
    { label: "गैलरी", href: "/gallery" },
    { label: "पंजीकरण", href: "/register" },
    { label: "संपर्क", href: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-green-800/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary text-white p-1.5 rounded-lg group-hover:bg-primary/90 transition-colors">
              <Trees className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-primary leading-none text-lg">PSM</span>
              <span className="text-[10px] text-muted-foreground leading-none">पर्यावरण संरक्षण मिशन</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location === item.href 
                    ? "bg-primary/10 text-primary" 
                    : "text-foreground/80 hover:bg-muted hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="ml-4 pl-4 border-l border-border flex items-center gap-3">
              <a href="tel:9451679207" className="text-primary hover:text-primary/80 transition-colors">
                <PhoneCall className="h-5 w-5" />
              </a>
              <Link href="/register">
                <Button className="bg-secondary hover:bg-secondary/90 text-white font-medium">
                  जुड़ें
                </Button>
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-white py-4 px-4 flex flex-col gap-2 shadow-lg">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-md text-base font-medium ${
                  location === item.href 
                    ? "bg-primary/10 text-primary" 
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full mt-4 bg-secondary hover:bg-secondary/90 text-white font-medium">
                मिशन से जुड़ें
              </Button>
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-12 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-white text-primary p-1.5 rounded-lg">
                  <Trees className="h-6 w-6" />
                </div>
                <span className="font-bold text-xl">पर्यावरण संरक्षण मिशन</span>
              </div>
              <p className="text-primary-foreground/80 text-sm mb-4">
                वृक्षारोपण, जल संरक्षण, जैव विविधता संरक्षण, पर्यावरण जागरूकता और रोजगार सृजन हेतु समर्पित एक राष्ट्रीय अभियान।
              </p>
              <div className="text-sm font-medium text-secondary">
                संचालित: बेरोजगार कल्याण फाउंडेशन (Reg. 17/2025)
              </div>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4 border-b border-primary-foreground/20 pb-2 inline-block">महत्वपूर्ण लिंक</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-primary-foreground/80 hover:text-white transition-colors">हमारे बारे में</Link></li>
                <li><Link href="/mission" className="text-primary-foreground/80 hover:text-white transition-colors">मिशन और कार्य योजना</Link></li>
                <li><Link href="/farmer" className="text-primary-foreground/80 hover:text-white transition-colors">किसान समृद्धि कार्यक्रम</Link></li>
                <li><Link href="/gallery" className="text-primary-foreground/80 hover:text-white transition-colors">गैलरी</Link></li>
                <li><Link href="/register" className="text-primary-foreground/80 hover:text-white transition-colors text-secondary font-medium">ऑनलाइन पंजीकरण</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4 border-b border-primary-foreground/20 pb-2 inline-block">संपर्क करें</h3>
              <address className="not-italic text-primary-foreground/80 space-y-2">
                <p><strong>संस्थापक:</strong> रेवती रमण पाण्डेय</p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> 
                  <a href="tel:9451679207" className="hover:text-white">9451679207</a>
                </p>
                <p className="mt-4">
                  <a href="https://wa.me/919451679207" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-md transition-colors text-sm font-medium">
                    WhatsApp पर संपर्क करें
                  </a>
                </p>
              </address>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 pt-6 text-center text-sm text-primary-foreground/60">
            <p>&copy; 2025 पर्यावरण संरक्षण मिशन (PSM). सर्वाधिकार सुरक्षित।</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919451679207" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
      </a>
    </div>
  );
}
