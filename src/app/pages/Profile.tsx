import { useState } from 'react';
import { Link } from 'react-router';
import { User, Package, Heart, Settings, LogOut, MapPin, Phone, Mail } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Profile() {
  const { cartItems } = useCart();
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'addresses'>('orders');

  // Mock user data
  const userData = {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    phone: '+1 (555) 123-4567',
    memberSince: 'March 2024',
    totalOrders: 12,
    points: 450
  };

  // Mock orders data
  const orders = [
    {
      id: '1001',
      date: 'March 20, 2026',
      status: 'Delivered',
      total: 156.50,
      items: [
        { name: 'Soft Pie Liquid Highlighter', quantity: 2, image: 'cosmetics liquid highlighter' },
        { name: 'Rose Glow Serum', quantity: 1, image: 'rose gold serum bottle' }
      ]
    },
    {
      id: '1002',
      date: 'March 15, 2026',
      status: 'In Transit',
      total: 89.00,
      items: [
        { name: 'Soft Kiss Dewy Lip Balm', quantity: 1, image: 'nude lip balm stick' },
        { name: 'Hydrating Body Butter', quantity: 1, image: 'cream body butter jar' }
      ]
    },
    {
      id: '1003',
      date: 'March 10, 2026',
      status: 'Processing',
      total: 124.00,
      items: [
        { name: 'Rose Petal Perfume', quantity: 1, image: 'pink perfume bottle elegant' }
      ]
    }
  ];

  // Mock wishlist data
  const wishlist = [
    { id: 4, name: 'Soft Pie Tinted Lip Oil', price: 28.00, image: 'pink tinted lip oil' },
    { id: 9, name: 'Silky Hair Serum', price: 35.00, image: 'hair serum dropper bottle' },
    { id: 11, name: 'Rose Petal Perfume', price: 65.00, image: 'pink perfume bottle elegant' }
  ];

  // Mock addresses
  const addresses = [
    {
      id: 1,
      type: 'Home',
      name: 'Sarah Johnson',
      address: '123 Beauty Lane',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      isDefault: true
    },
    {
      id: 2,
      type: 'Work',
      name: 'Sarah Johnson',
      address: '456 Office Boulevard',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90012',
      isDefault: false
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'text-green-600 bg-green-50';
      case 'In Transit':
        return 'text-blue-600 bg-blue-50';
      case 'Processing':
        return 'text-orange-600 bg-orange-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const handleLogout = () => {
    // Add logout logic here
    console.log('Logging out...');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
            {/* User Info */}
            <div className="text-center mb-6 pb-6 border-b border-[#8b6f63]/20">
              <div className="w-24 h-24 bg-[#fef5f1] rounded-full mx-auto mb-4 flex items-center justify-center">
                <User size={40} className="text-[#d4a5a5]" />
              </div>
              <h2 className="text-xl text-[#8b6f63] mb-1">{userData.name}</h2>
              <p className="text-sm text-[#8b6f63]/70">{userData.email}</p>
              <div className="mt-4 flex items-center justify-center gap-4 text-sm">
                <div className="text-center">
                  <p className="text-[#d4a5a5]">{userData.totalOrders}</p>
                  <p className="text-[#8b6f63]/70">Orders</p>
                </div>
                <div className="text-center">
                  <p className="text-[#d4a5a5]">{userData.points}</p>
                  <p className="text-[#8b6f63]/70">Points</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'orders'
                    ? 'bg-[#fef5f1] text-[#d4a5a5]'
                    : 'text-[#8b6f63] hover:bg-[#fef5f1]'
                }`}
              >
                <Package size={20} />
                <span>My Orders</span>
              </button>
              <button
                onClick={() => setActiveTab('wishlist')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'wishlist'
                    ? 'bg-[#fef5f1] text-[#d4a5a5]'
                    : 'text-[#8b6f63] hover:bg-[#fef5f1]'
                }`}
              >
                <Heart size={20} />
                <span>Wishlist</span>
              </button>
              <button
                onClick={() => setActiveTab('addresses')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'addresses'
                    ? 'bg-[#fef5f1] text-[#d4a5a5]'
                    : 'text-[#8b6f63] hover:bg-[#fef5f1]'
                }`}
              >
                <MapPin size={20} />
                <span>Addresses</span>
              </button>
              <Link
                to="/settings"
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#8b6f63] hover:bg-[#fef5f1] transition-colors"
              >
                <Settings size={20} />
                <span>Settings</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div>
              <h1 className="text-2xl font-serif text-[#8b6f63] mb-6">My Orders</h1>
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 pb-4 border-b border-[#8b6f63]/20">
                      <div>
                        <p className="text-sm text-[#8b6f63]/70">Order #{order.id}</p>
                        <p className="text-sm text-[#8b6f63]/70">{order.date}</p>
                      </div>
                      <div className="flex items-center gap-4 mt-2 md:mt-0">
                        <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                        <p className="text-lg text-[#8b6f63]">${order.total.toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-[#fef5f1] rounded-lg overflow-hidden flex-shrink-0">
                            <ImageWithFallback
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <p className="text-[#8b6f63]">{item.name}</p>
                            <p className="text-sm text-[#8b6f63]/70">Quantity: {item.quantity}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#8b6f63]/20 flex gap-3">
                      <Link 
    to="/order-tracking" 
    className="px-4 py-2 bg-[#d4a5a5] text-white rounded-full text-sm hover:bg-[#c89a9a] transition-colors inline-block text-center"
  >
    Track Order
  </Link>
                      <button className="px-4 py-2 border border-[#d4a5a5] text-[#d4a5a5] rounded-full text-sm hover:bg-[#fef5f1] transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Wishlist Tab */}
          {activeTab === 'wishlist' && (
            <div>
              <h1 className="text-2xl font-serif text-[#8b6f63] mb-6">My Wishlist</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {wishlist.map(item => (
                  <div key={item.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="aspect-square bg-[#fef5f1] overflow-hidden">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-[#8b6f63] mb-2">{item.name}</h3>
                      <p className="text-lg text-[#8b6f63] mb-4">${item.price.toFixed(2)}</p>
                      <div className="flex gap-2">
                        <Link
                          to={`/product/${item.id}`}
                          className="flex-1 px-4 py-2 bg-[#d4a5a5] text-white text-sm rounded-full hover:bg-[#c89a9a] transition-colors text-center"
                        >
                          Add to Cart
                        </Link>
                        <button className="px-4 py-2 border border-[#d4a5a5] text-[#d4a5a5] text-sm rounded-full hover:bg-[#fef5f1] transition-colors">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Addresses Tab */}
          {activeTab === 'addresses' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-serif text-[#8b6f63]">Saved Addresses</h1>
                <button className="px-4 py-2 bg-[#d4a5a5] text-white rounded-full text-sm hover:bg-[#c89a9a] transition-colors">
                  Add New Address
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {addresses.map(address => (
                  <div key={address.id} className="bg-white rounded-lg shadow-sm p-6 relative">
                    {address.isDefault && (
                      <span className="absolute top-4 right-4 px-3 py-1 bg-[#d4a5a5] text-white text-xs rounded-full">
                        Default
                      </span>
                    )}
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={18} className="text-[#d4a5a5]" />
                        <span className="text-[#8b6f63]">{address.type}</span>
                      </div>
                      <p className="text-[#8b6f63]">{address.name}</p>
                      <p className="text-sm text-[#8b6f63]/70">{address.address}</p>
                      <p className="text-sm text-[#8b6f63]/70">
                        {address.city}, {address.state} {address.zipCode}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 px-4 py-2 border border-[#d4a5a5] text-[#d4a5a5] text-sm rounded-full hover:bg-[#fef5f1] transition-colors">
                        Edit
                      </button>
                      <button className="flex-1 px-4 py-2 border border-red-300 text-red-600 text-sm rounded-full hover:bg-red-50 transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}