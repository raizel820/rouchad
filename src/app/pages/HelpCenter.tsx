import { useState } from 'react';
import { Search, Package, CreditCard, Truck, HelpCircle, User, ShoppingBag, Heart } from 'lucide-react';
import { Link } from 'react-router';

export function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    {
      icon: Package,
      title: 'Orders & Shipping',
      description: 'Track orders, shipping info, and delivery',
      articles: 12,
      link: '/help-center/orders'
    },
    {
      icon: CreditCard,
      title: 'Payment & Billing',
      description: 'Payment methods, invoices, and refunds',
      articles: 8,
      link: '/help-center/payment'
    },
    {
      icon: Truck,
      title: 'Returns & Exchanges',
      description: 'Return policy and exchange process',
      articles: 10,
      link: '/returns-refunds'
    },
    {
      icon: ShoppingBag,
      title: 'Products & Stock',
      description: 'Product information and availability',
      articles: 15,
      link: '/help-center/products'
    },
    {
      icon: User,
      title: 'Account & Profile',
      description: 'Manage your account and preferences',
      articles: 7,
      link: '/help-center/account'
    },
    {
      icon: Heart,
      title: 'Beauty Tips',
      description: 'How to use our products',
      articles: 20,
      link: '/help-center/tips'
    }
  ];

  const popularArticles = [
    {
      title: 'How do I track my order?',
      category: 'Orders & Shipping',
      views: 1245
    },
    {
      title: 'What is your return policy?',
      category: 'Returns & Exchanges',
      views: 987
    },
    {
      title: 'How long does shipping take?',
      category: 'Orders & Shipping',
      views: 856
    },
    {
      title: 'How do I change my delivery address?',
      category: 'Orders & Shipping',
      views: 743
    },
    {
      title: 'Can I cancel my order?',
      category: 'Orders & Shipping',
      views: 698
    },
    {
      title: 'What payment methods do you accept?',
      category: 'Payment & Billing',
      views: 654
    }
  ];

  return (
    <div className="min-h-screen bg-[#fef5f1] py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif text-[#8b6f63] mb-4">How can we help you?</h1>
          <p className="text-[#8b6f63]/70 mb-8">
            Search our help center or browse categories below
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#8b6f63]/50" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for help articles..."
              className="w-full pl-14 pr-6 py-4 bg-white rounded-full text-[#8b6f63] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif text-[#8b6f63] mb-6">Browse by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={category.link}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-[#fef5f1] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#d4a5a5] transition-colors">
                  <category.icon className="text-[#d4a5a5] group-hover:text-white transition-colors" size={24} />
                </div>
                <h3 className="text-[#8b6f63] mb-2 group-hover:text-[#d4a5a5] transition-colors">
                  {category.title}
                </h3>
                <p className="text-sm text-[#8b6f63]/70 mb-3">{category.description}</p>
                <span className="text-xs text-[#8b6f63]/50">{category.articles} articles</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Popular Articles */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif text-[#8b6f63] mb-6">Popular Articles</h2>
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            {popularArticles.map((article, index) => (
              <Link
                key={index}
                to="#"
                className="flex items-center justify-between p-6 border-b border-[#8b6f63]/10 last:border-b-0 hover:bg-[#fef5f1] transition-colors group"
              >
                <div className="flex-1">
                  <h3 className="text-[#8b6f63] mb-1 group-hover:text-[#d4a5a5] transition-colors">
                    {article.title}
                  </h3>
                  <span className="text-sm text-[#8b6f63]/50">{article.category}</span>
                </div>
                <span className="text-sm text-[#8b6f63]/50">{article.views} views</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link
            to="/order-tracking"
            className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow text-center"
          >
            <Package className="text-[#d4a5a5] mx-auto mb-3" size={32} />
            <h3 className="text-[#8b6f63] mb-2">Track Order</h3>
            <p className="text-sm text-[#8b6f63]/70">Check your order status</p>
          </Link>

          <Link
            to="/returns-refunds"
            className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow text-center"
          >
            <Truck className="text-[#d4a5a5] mx-auto mb-3" size={32} />
            <h3 className="text-[#8b6f63] mb-2">Returns & Refunds</h3>
            <p className="text-sm text-[#8b6f63]/70">Start a return or refund</p>
          </Link>

          <Link
            to="/contact"
            className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow text-center"
          >
            <HelpCircle className="text-[#d4a5a5] mx-auto mb-3" size={32} />
            <h3 className="text-[#8b6f63] mb-2">Contact Support</h3>
            <p className="text-sm text-[#8b6f63]/70">Get in touch with us</p>
          </Link>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-[#d4a5a5] to-[#c89a9a] rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-serif mb-2">Still Need Help?</h2>
          <p className="mb-6 opacity-90">
            Can't find what you're looking for? Our support team is ready to assist you.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3 bg-white text-[#d4a5a5] rounded-full hover:bg-[#fef5f1] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
