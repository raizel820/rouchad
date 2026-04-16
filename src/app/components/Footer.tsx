import { useState } from 'react';
import { Link } from 'react-router';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import { toast } from 'sonner';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Successfully subscribed to our newsletter!');
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#fef5f1] mt-20">
      {/* Newsletter Section */}
      <div className="bg-[#f5e6e0] py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-serif text-[#8b6f63] mb-2">
            Sign up now & get 10% off
          </h2>
          <p className="text-sm text-[#8b6f63]/70 mb-6">
            Subscribe to get information on discounts, new products, and more
          </p>
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-full bg-white text-[#8b6f63] placeholder:text-[#8b6f63]/40 focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-serif text-[#8b6f63] mb-4">Rare Beauty</h3>
            <p className="text-sm text-[#8b6f63]/70 mb-4">
              Let beauty be what you feel. Premium cosmetics for everyone.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-white rounded-full hover:bg-[#d4a5a5] hover:text-white transition-colors">
                <Facebook size={18} className="text-[#8b6f63]" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full hover:bg-[#d4a5a5] hover:text-white transition-colors">
                <Instagram size={18} className="text-[#8b6f63]" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full hover:bg-[#d4a5a5] hover:text-white transition-colors">
                <Twitter size={18} className="text-[#8b6f63]" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full hover:bg-[#d4a5a5] hover:text-white transition-colors">
                <Mail size={18} className="text-[#8b6f63]" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm text-[#8b6f63] mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-[#8b6f63]/70">
              <li><Link to="/products?category=Makeup" className="hover:text-[#d4a5a5] transition-colors">Makeup</Link></li>
              <li><Link to="/products?category=Skincare" className="hover:text-[#d4a5a5] transition-colors">Skincare</Link></li>
              <li><Link to="/products?category=Haircare" className="hover:text-[#d4a5a5] transition-colors">Haircare</Link></li>
              <li><Link to="/products?category=Perfume" className="hover:text-[#d4a5a5] transition-colors">Perfume</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-sm text-[#8b6f63] mb-4">Help</h4>
            <ul className="space-y-2 text-sm text-[#8b6f63]/70">
              <li>< Link to="/contact" className="hover:text-[#d4a5a5] transition-colors">Contact Us</  Link></li>
              <li><Link to="/shipping"className="hover:text-[#d4a5a5] transition-colors">Shipping Info</  Link></li>
              <li><Link to="/returns-refunds" className="hover:text-[#d4a5a5] transition-colors">Returns</Link></li>
              <li><Link to="/faqs" className="hover:text-[#d4a5a5] transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-sm text-[#8b6f63] mb-4">About</h4>
            <ul className="space-y-2 text-sm text-[#8b6f63]/70">
              <li><a href="#" className="hover:text-[#d4a5a5] transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-[#d4a5a5] transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-[#d4a5a5] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#d4a5a5] transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#8b6f63]/20 pt-8 text-center">
          <p className="text-sm text-[#8b6f63]/70">
            © {new Date().getFullYear()} Rare Beauty. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
