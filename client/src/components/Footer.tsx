import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail("");
    }
  };

  return (
    <footer className="bg-black text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-sm font-bold mb-4 tracking-wide">BE THE FIRST TO KNOW</h3>
            <p className="text-sm text-gray-400 mb-4">Sign up for updates from mettä muse.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your e-mail..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white text-black flex-1"
                required
              />
              <Button 
                type="submit"
                variant="outline" 
                className="bg-black text-white border-white hover:bg-white hover:text-black"
              >
                SUBSCRIBE
              </Button>
            </form>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-4 tracking-wide">CONTACT US</h3>
            <p className="text-sm text-gray-400 mb-2">+44 221 133 5360</p>
            <p className="text-sm text-gray-400">customercare@mettamuse.com</p>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-4 tracking-wide">CURRENCY</h3>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-6 h-4 bg-white rounded-sm flex items-center justify-center">
                <span className="text-xs">🇺🇸</span>
              </div>
              <span>• USD</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Transactions will be completed in Euros and a currency reference is available on hover.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">mettä muse</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Stories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Artisans</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Boutiques</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">EU Compliances Docs</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold mb-4 tracking-wide">QUICK LINKS</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Orders & Shipping</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Join/Login as a Seller</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Payment & Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Return & Refunds</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold mb-4 tracking-wide">FOLLOW US</h3>
              <div className="flex gap-3 mb-6">
                <a 
                  href="#" 
                  className="w-8 h-8 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-8 h-8 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>

              <h4 className="text-sm font-bold mb-3 tracking-wide">mettä muse ACCEPTS</h4>
              <div className="flex flex-wrap gap-2">
                <div className="bg-white rounded px-2 py-1 text-xs font-semibold text-gray-800">
                  G Pay
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <div className="w-8 h-5 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="h-full" fill="none">
                      <circle cx="9" cy="12" r="6" fill="#EB001B"/>
                      <circle cx="15" cy="12" r="6" fill="#F79E1B"/>
                    </svg>
                  </div>
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <div className="w-8 h-5 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="h-full">
                      <path fill="#003087" d="M8 6h3.2c2.4 0 3.6 1.2 3.6 3 0 2-1.4 3.2-3.8 3.2H9.6V15H8V6zm1.6 1.2v3.8h1.4c1.6 0 2.4-.8 2.4-2 0-1.1-.7-1.8-2.2-1.8H9.6z"/>
                      <path fill="#0070E0" d="M15.2 6h1.6v9h-1.6V6z"/>
                    </svg>
                  </div>
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <div className="w-8 h-5 flex items-center justify-center text-xs font-bold" style={{color: '#00579f'}}>
                    AMEX
                  </div>
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <div className="w-8 h-5 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="h-full">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                    </svg>
                  </div>
                </div>
                <div className="bg-purple-600 rounded px-2 py-1">
                  <div className="w-8 h-5 flex items-center justify-center text-white text-xs font-bold">
                    Pay
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500 pt-6 border-t border-gray-800">
            Copyright © 2023 mettamuse. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
