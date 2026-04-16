import { Link, useLocation } from 'react-router';
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { categories } from '../data/products';

export function Header() {
  const { getCartCount } = useCart();
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#f5e6e0]">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-4">
          <button 
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <Link to="/" className="text-2xl font-serif text-[#8b6f63]">
            Rare Beauty
          </Link>
          
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-[#fef5f1] rounded-full transition-colors">
              <Search size={20} className="text-[#8b6f63]" />
            </button>
            {isAuthenticated ? (
              <Link 
                to="/profile"
                className="p-2 hover:bg-[#fef5f1] rounded-full transition-colors"
              >
                <User size={20} className="text-[#8b6f63]" />
              </Link>
            ) : (
              <Link 
                to="/login"
                className="hidden sm:block px-4 py-2 text-sm text-[#8b6f63] hover:text-[#d4a5a5] transition-colors"
              >
                Sign In
              </Link>
            )}
            <Link 
              to="/cart" 
              className="p-2 hover:bg-[#fef5f1] rounded-full transition-colors relative"
            >
              <ShoppingBag size={20} className="text-[#8b6f63]" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#d4a5a5] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>
          </div>
        </div>
        
        {/* Navigation - Desktop */}
        <nav className="hidden lg:flex items-center justify-center gap-8 pb-4 border-t border-[#f5e6e0] pt-4">
          <Link 
            to="/" 
            className={`text-sm hover:text-[#d4a5a5] transition-colors ${
              isActive('/') ? 'text-[#d4a5a5]' : 'text-[#8b6f63]'
            }`}
          >
            Home
          </Link>
          {categories.slice(1).map(category => (
            <Link
              key={category}
              to={`/products?category=${category}`}
              className={`text-sm hover:text-[#d4a5a5] transition-colors ${
                location.search.includes(category) ? 'text-[#d4a5a5]' : 'text-[#8b6f63]'
              }`}
            >
              {category}
            </Link>
          ))}
          <Link 
            to="/products" 
            className={`text-sm hover:text-[#d4a5a5] transition-colors ${
              isActive('/products') && !location.search ? 'text-[#d4a5a5]' : 'text-[#8b6f63]'
            }`}
          >
            All Products
          </Link>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden flex flex-col gap-4 pb-4 border-t border-[#f5e6e0] pt-4">
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)}
              className={`text-sm hover:text-[#d4a5a5] transition-colors ${
                isActive('/') ? 'text-[#d4a5a5]' : 'text-[#8b6f63]'
              }`}
            >
              Home
            </Link>
            {categories.slice(1).map(category => (
              <Link
                key={category}
                to={`/products?category=${category}`}
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm hover:text-[#d4a5a5] transition-colors ${
                  location.search.includes(category) ? 'text-[#d4a5a5]' : 'text-[#8b6f63]'
                }`}
              >
                {category}
              </Link>
            ))}
            <Link 
              to="/products"
              onClick={() => setIsMenuOpen(false)}
              className={`text-sm hover:text-[#d4a5a5] transition-colors ${
                isActive('/products') && !location.search ? 'text-[#d4a5a5]' : 'text-[#8b6f63]'
              }`}
            >
              All Products
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}