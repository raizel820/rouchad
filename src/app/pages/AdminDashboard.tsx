import { useState } from 'react';
import { 
  Package, 
  DollarSign, 
  Users, 
  ShoppingBag, 
  TrendingUp,
  Search,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Check,
  X
} from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products' | 'customers'>('overview');

  // Mock data
  const stats = {
    totalOrders: 1234,
    totalRevenue: 45678.90,
    totalCustomers: 3456,
    totalProducts: 48,
    orderGrowth: 12.5,
    revenueGrowth: 18.3,
    customerGrowth: 8.7,
    productGrowth: 4.2
  };

  const recentOrders = [
    {
      id: '1001',
      customer: 'Sarah Johnson',
      date: '2026-04-01',
      total: 156.50,
      status: 'Delivered',
      items: 3
    },
    {
      id: '1002',
      customer: 'Emma Wilson',
      date: '2026-04-01',
      total: 89.00,
      status: 'In Transit',
      items: 2
    },
    {
      id: '1003',
      customer: 'Michael Brown',
      date: '2026-03-31',
      total: 234.00,
      status: 'Processing',
      items: 5
    },
    {
      id: '1004',
      customer: 'Olivia Davis',
      date: '2026-03-31',
      total: 67.50,
      status: 'Pending',
      items: 1
    },
    {
      id: '1005',
      customer: 'James Miller',
      date: '2026-03-30',
      total: 145.00,
      status: 'Delivered',
      items: 3
    }
  ];

  const products = [
    { id: 1, name: 'Soft Pie Liquid Highlighter', price: 24.00, stock: 45, sales: 234, image: 'cosmetics liquid highlighter' },
    { id: 2, name: 'Soft Pie Cream Blush', price: 26.00, stock: 32, sales: 456, image: 'pink cream blush compact' },
    { id: 3, name: 'Soft Kiss Dewy Lip Balm', price: 22.00, stock: 18, sales: 189, image: 'nude lip balm stick' },
    { id: 4, name: 'Rose Glow Serum', price: 45.00, stock: 28, sales: 312, image: 'rose gold serum bottle' },
    { id: 5, name: 'Rose Petal Perfume', price: 65.00, stock: 15, sales: 534, image: 'pink perfume bottle elegant' }
  ];

  const customers = [
    { id: 1, name: 'Sarah Johnson', email: 'sarah.j@example.com', orders: 12, spent: 1245.00, joined: '2024-03-15' },
    { id: 2, name: 'Emma Wilson', email: 'emma.w@example.com', orders: 8, spent: 890.00, joined: '2024-05-20' },
    { id: 3, name: 'Michael Brown', email: 'michael.b@example.com', orders: 15, spent: 2340.00, joined: '2024-01-10' },
    { id: 4, name: 'Olivia Davis', email: 'olivia.d@example.com', orders: 5, spent: 567.50, joined: '2024-08-05' },
    { id: 5, name: 'James Miller', email: 'james.m@example.com', orders: 10, spent: 1450.00, joined: '2024-04-22' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700';
      case 'In Transit':
        return 'bg-blue-100 text-blue-700';
      case 'Processing':
        return 'bg-orange-100 text-orange-700';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-[#fef5f1]">
      {/* Header */}
      <div className="bg-white border-b border-[#f5e6e0]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-serif text-[#8b6f63]">Admin Dashboard</h1>
              <p className="text-sm text-[#8b6f63]/70">Manage your Rare Beauty store</p>
            </div>
            <Link 
              to="/"
              className="px-4 py-2 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors"
            >
              View Store
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm p-2 mb-8 flex gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 rounded-lg text-sm whitespace-nowrap transition-colors ${
              activeTab === 'overview'
                ? 'bg-[#d4a5a5] text-white'
                : 'text-[#8b6f63] hover:bg-[#fef5f1]'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-lg text-sm whitespace-nowrap transition-colors ${
              activeTab === 'orders'
                ? 'bg-[#d4a5a5] text-white'
                : 'text-[#8b6f63] hover:bg-[#fef5f1]'
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 rounded-lg text-sm whitespace-nowrap transition-colors ${
              activeTab === 'products'
                ? 'bg-[#d4a5a5] text-white'
                : 'text-[#8b6f63] hover:bg-[#fef5f1]'
            }`}
          >
            Products
          </button>
          <button
            onClick={() => setActiveTab('customers')}
            className={`px-6 py-3 rounded-lg text-sm whitespace-nowrap transition-colors ${
              activeTab === 'customers'
                ? 'bg-[#d4a5a5] text-white'
                : 'text-[#8b6f63] hover:bg-[#fef5f1]'
            }`}
          >
            Customers
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#fef5f1] rounded-lg flex items-center justify-center">
                    <Package className="text-[#d4a5a5]" size={24} />
                  </div>
                  <span className="text-sm text-green-600 flex items-center gap-1">
                    <TrendingUp size={14} />
                    {stats.orderGrowth}%
                  </span>
                </div>
                <p className="text-2xl text-[#8b6f63] mb-1">{stats.totalOrders}</p>
                <p className="text-sm text-[#8b6f63]/70">Total Orders</p>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#fef5f1] rounded-lg flex items-center justify-center">
                    <DollarSign className="text-[#d4a5a5]" size={24} />
                  </div>
                  <span className="text-sm text-green-600 flex items-center gap-1">
                    <TrendingUp size={14} />
                    {stats.revenueGrowth}%
                  </span>
                </div>
                <p className="text-2xl text-[#8b6f63] mb-1">${stats.totalRevenue.toLocaleString()}</p>
                <p className="text-sm text-[#8b6f63]/70">Total Revenue</p>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#fef5f1] rounded-lg flex items-center justify-center">
                    <Users className="text-[#d4a5a5]" size={24} />
                  </div>
                  <span className="text-sm text-green-600 flex items-center gap-1">
                    <TrendingUp size={14} />
                    {stats.customerGrowth}%
                  </span>
                </div>
                <p className="text-2xl text-[#8b6f63] mb-1">{stats.totalCustomers}</p>
                <p className="text-sm text-[#8b6f63]/70">Total Customers</p>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#fef5f1] rounded-lg flex items-center justify-center">
                    <ShoppingBag className="text-[#d4a5a5]" size={24} />
                  </div>
                  <span className="text-sm text-green-600 flex items-center gap-1">
                    <TrendingUp size={14} />
                    {stats.productGrowth}%
                  </span>
                </div>
                <p className="text-2xl text-[#8b6f63] mb-1">{stats.totalProducts}</p>
                <p className="text-sm text-[#8b6f63]/70">Total Products</p>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-serif text-[#8b6f63]">Recent Orders</h2>
                <button className="text-sm text-[#d4a5a5] hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#8b6f63]/20">
                      <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Order ID</th>
                      <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Customer</th>
                      <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Date</th>
                      <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Total</th>
                      <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Status</th>
                      <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map(order => (
                      <tr key={order.id} className="border-b border-[#8b6f63]/10 hover:bg-[#fef5f1]">
                        <td className="py-3 px-4 text-sm text-[#8b6f63]">#{order.id}</td>
                        <td className="py-3 px-4 text-sm text-[#8b6f63]">{order.customer}</td>
                        <td className="py-3 px-4 text-sm text-[#8b6f63]/70">{order.date}</td>
                        <td className="py-3 px-4 text-sm text-[#8b6f63]">${order.total.toFixed(2)}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button className="text-[#8b6f63] hover:text-[#d4a5a5]">
                            <Eye size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-serif text-[#8b6f63]">All Orders</h2>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b6f63]/50" size={18} />
                  <input
                    type="text"
                    placeholder="Search orders..."
                    className="pl-10 pr-4 py-2 bg-[#fef5f1] rounded-full text-sm text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  />
                </div>
                <select className="px-4 py-2 bg-[#fef5f1] rounded-full text-sm text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]">
                  <option>All Status</option>
                  <option>Pending</option>
                  <option>Processing</option>
                  <option>In Transit</option>
                  <option>Delivered</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#8b6f63]/20">
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Order ID</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Customer</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Date</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Items</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Total</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Status</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order.id} className="border-b border-[#8b6f63]/10 hover:bg-[#fef5f1]">
                      <td className="py-3 px-4 text-sm text-[#8b6f63]">#{order.id}</td>
                      <td className="py-3 px-4 text-sm text-[#8b6f63]">{order.customer}</td>
                      <td className="py-3 px-4 text-sm text-[#8b6f63]/70">{order.date}</td>
                      <td className="py-3 px-4 text-sm text-[#8b6f63]">{order.items}</td>
                      <td className="py-3 px-4 text-sm text-[#8b6f63]">${order.total.toFixed(2)}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <button className="p-1 text-[#8b6f63] hover:text-[#d4a5a5]">
                            <Eye size={18} />
                          </button>
                          <button className="p-1 text-[#8b6f63] hover:text-[#d4a5a5]">
                            <Edit size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-serif text-[#8b6f63]">Products</h2>
              <button className="px-4 py-2 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors">
                Add Product
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {products.map(product => (
                <div key={product.id} className="flex items-center gap-4 p-4 border border-[#8b6f63]/20 rounded-lg hover:bg-[#fef5f1]">
                  <div className="w-16 h-16 bg-[#fef5f1] rounded-lg overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#8b6f63] mb-1">{product.name}</h3>
                    <p className="text-sm text-[#8b6f63]/70">
                      ${product.price.toFixed(2)} • Stock: {product.stock} • Sales: {product.sales}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-[#8b6f63] hover:text-[#d4a5a5]">
                      <Edit size={18} />
                    </button>
                    <button className="p-2 text-red-600 hover:text-red-700">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-serif text-[#8b6f63]">Customers</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b6f63]/50" size={18} />
                <input
                  type="text"
                  placeholder="Search customers..."
                  className="pl-10 pr-4 py-2 bg-[#fef5f1] rounded-full text-sm text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#8b6f63]/20">
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Name</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Email</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Orders</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Total Spent</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Joined</th>
                    <th className="text-left py-3 px-4 text-sm text-[#8b6f63]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map(customer => (
                    <tr key={customer.id} className="border-b border-[#8b6f63]/10 hover:bg-[#fef5f1]">
                      <td className="py-3 px-4 text-sm text-[#8b6f63]">{customer.name}</td>
                      <td className="py-3 px-4 text-sm text-[#8b6f63]/70">{customer.email}</td>
                      <td className="py-3 px-4 text-sm text-[#8b6f63]">{customer.orders}</td>
                      <td className="py-3 px-4 text-sm text-[#8b6f63]">${customer.spent.toFixed(2)}</td>
                      <td className="py-3 px-4 text-sm text-[#8b6f63]/70">{customer.joined}</td>
                      <td className="py-3 px-4">
                        <button className="text-[#8b6f63] hover:text-[#d4a5a5]">
                          <Eye size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
