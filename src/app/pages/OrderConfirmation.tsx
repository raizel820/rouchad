import { Link } from 'react-router';
import { CheckCircle, Package, Truck, MapPin, Phone, Mail, Download } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function OrderConfirmation() {
  // Mock order data - in real app, this would come from URL params or state
  const order = {
    id: '1001',
    date: 'April 1, 2026',
    estimatedDelivery: 'April 5-7, 2026',
    trackingNumber: 'RB1234567890',
    email: 'sarah.johnson@example.com',
    items: [
      {
        id: 1,
        name: 'Soft Pie Liquid Highlighter',
        price: 24.00,
        quantity: 2,
        image: 'cosmetics liquid highlighter'
      },
      {
        id: 5,
        name: 'Rose Glow Serum',
        price: 45.00,
        quantity: 1,
        image: 'rose gold serum bottle'
      }
    ],
    shipping: {
      name: 'Sarah Johnson',
      address: '123 Beauty Lane',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      phone: '+1 (555) 123-4567'
    },
    subtotal: 93.00,
    tax: 9.30,
    shipping: 0,
    total: 102.30
  };

  return (
    <div className="min-h-screen bg-[#fef5f1] py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h1 className="text-3xl font-serif text-[#8b6f63] mb-2">Order Confirmed!</h1>
          <p className="text-[#8b6f63]/70">
            Thank you for your purchase. We've sent a confirmation email to <strong>{order.email}</strong>
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-6 pb-6 border-b border-[#8b6f63]/20">
            <div>
              <p className="text-sm text-[#8b6f63]/70">Order Number</p>
              <p className="text-xl text-[#8b6f63]">#{order.id}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#8b6f63]/70">Order Date</p>
              <p className="text-[#8b6f63]">{order.date}</p>
            </div>
          </div>

          {/* Tracking Info */}
          <div className="bg-[#fef5f1] rounded-lg p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#d4a5a5] rounded-full flex items-center justify-center flex-shrink-0">
                <Truck className="text-white" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-[#8b6f63] mb-1">Estimated Delivery</h3>
                <p className="text-2xl font-serif text-[#8b6f63] mb-2">{order.estimatedDelivery}</p>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-[#8b6f63]/70">Tracking Number:</span>
                  <span className="text-[#8b6f63] font-mono">{order.trackingNumber}</span>
                </div>
                <Link 
                  to="/order-tracking"
                  className="inline-block mt-3 px-4 py-2 bg-[#d4a5a5] text-white text-sm rounded-full hover:bg-[#c89a9a] transition-colors"
                >
                  Track Your Order
                </Link>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="mb-6">
            <h3 className="text-lg text-[#8b6f63] mb-4">Order Summary</h3>
            <div className="space-y-4">
              {order.items.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-[#fef5f1] rounded-lg overflow-hidden flex-shrink-0">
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
                  <p className="text-[#8b6f63]">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="border-t border-[#8b6f63]/20 pt-4 space-y-2">
            <div className="flex justify-between text-[#8b6f63]">
              <span>Subtotal</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[#8b6f63]">
              <span>Tax</span>
              <span>${order.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[#8b6f63]">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="flex justify-between text-lg text-[#8b6f63] pt-2 border-t border-[#8b6f63]/20">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Shipping Address */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="text-[#d4a5a5]" size={20} />
            <h3 className="text-lg text-[#8b6f63]">Shipping Address</h3>
          </div>
          <div className="text-[#8b6f63]">
            <p>{order.shipping.name}</p>
            <p>{order.shipping.address}</p>
            <p>{order.shipping.city}, {order.shipping.state} {order.shipping.zipCode}</p>
            <p className="mt-2 flex items-center gap-2">
              <Phone size={16} />
              {order.shipping.phone}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex-1 px-6 py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors flex items-center justify-center gap-2">
            <Download size={20} />
            Download Invoice
          </button>
          <Link 
            to="/"
            className="flex-1 px-6 py-3 border-2 border-[#d4a5a5] text-[#d4a5a5] rounded-full hover:bg-[#fef5f1] transition-colors text-center"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Help Section */}
        <div className="mt-8 text-center">
          <p className="text-sm text-[#8b6f63]/70 mb-2">Need help with your order?</p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/contact" className="text-sm text-[#d4a5a5] hover:underline">
              Contact Support
            </Link>
            <span className="text-[#8b6f63]/30">•</span>
            <Link to="/help-center" className="text-sm text-[#d4a5a5] hover:underline">
              Visit Help Center
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
