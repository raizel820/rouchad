import { useState } from 'react';
import { Search, Package, Truck, CheckCircle, MapPin } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function OrderTracking() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isTracking, setIsTracking] = useState(false);

  // Mock order data
  const mockOrder = {
    id: '1001',
    status: 'In Transit',
    estimatedDelivery: 'April 5-7, 2026',
    currentLocation: 'Los Angeles Distribution Center',
    items: [
      {
        id: 1,
        name: 'Soft Pie Liquid Highlighter',
        quantity: 2,
        image: 'cosmetics liquid highlighter'
      },
      {
        id: 5,
        name: 'Rose Glow Serum',
        quantity: 1,
        image: 'rose gold serum bottle'
      }
    ],
    trackingHistory: [
      {
        date: 'April 3, 2026',
        time: '2:45 PM',
        status: 'In Transit',
        location: 'Los Angeles Distribution Center',
        description: 'Package is on the way to destination'
      },
      {
        date: 'April 2, 2026',
        time: '10:30 AM',
        status: 'Shipped',
        location: 'San Francisco Fulfillment Center',
        description: 'Package has been shipped'
      },
      {
        date: 'April 1, 2026',
        time: '3:15 PM',
        status: 'Processing',
        location: 'San Francisco Fulfillment Center',
        description: 'Package is being prepared for shipment'
      },
      {
        date: 'April 1, 2026',
        time: '11:20 AM',
        status: 'Order Placed',
        location: 'Rare Beauty Store',
        description: 'Order has been confirmed'
      }
    ],
    shipping: {
      name: 'Sarah Johnson',
      address: '123 Beauty Lane',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001'
    }
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber) {
      setIsTracking(true);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'In Transit':
        return <Truck className="text-blue-600" size={24} />;
      case 'Shipped':
        return <Package className="text-orange-600" size={24} />;
      case 'Delivered':
        return <CheckCircle className="text-green-600" size={24} />;
      default:
        return <Package className="text-gray-600" size={24} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fef5f1] py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif text-[#8b6f63] mb-2">Track Your Order</h1>
          <p className="text-[#8b6f63]/70">
            Enter your tracking number to see the latest updates
          </p>
        </div>

        {/* Tracking Input */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <form onSubmit={handleTrack} className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b6f63]/50" size={20} />
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Enter tracking number (e.g., RB1234567890)"
                className="w-full pl-12 pr-4 py-3 bg-[#fef5f1] rounded-full text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors"
            >
              Track Order
            </button>
          </form>
          <p className="text-xs text-[#8b6f63]/50 mt-3">
            You can find your tracking number in the order confirmation email
          </p>
        </div>

        {/* Tracking Results - Show when tracking */}
        {(isTracking || trackingNumber) && (
          <div className="space-y-6">
            {/* Current Status */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  {getStatusIcon(mockOrder.status)}
                </div>
                <div>
                  <h2 className="text-2xl font-serif text-[#8b6f63] mb-1">{mockOrder.status}</h2>
                  <p className="text-sm text-[#8b6f63]/70">Order #{mockOrder.id}</p>
                </div>
              </div>

              <div className="bg-[#fef5f1] rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#8b6f63]/70 mb-1">Estimated Delivery</p>
                    <p className="text-lg text-[#8b6f63]">{mockOrder.estimatedDelivery}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#8b6f63]/70 mb-1">Current Location</p>
                    <p className="text-[#8b6f63]">{mockOrder.currentLocation}</p>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative pt-4">
                <div className="absolute top-8 left-0 right-0 h-1 bg-[#f5e6e0]">
                  <div className="absolute top-0 left-0 h-full bg-[#d4a5a5]" style={{ width: '66%' }}></div>
                </div>
                <div className="relative flex justify-between">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-[#d4a5a5] rounded-full flex items-center justify-center mb-2">
                      <CheckCircle size={16} className="text-white" />
                    </div>
                    <span className="text-xs text-[#8b6f63] text-center">Order<br/>Placed</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-[#d4a5a5] rounded-full flex items-center justify-center mb-2">
                      <CheckCircle size={16} className="text-white" />
                    </div>
                    <span className="text-xs text-[#8b6f63] text-center">Processing</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-[#d4a5a5] rounded-full flex items-center justify-center mb-2">
                      <Truck size={16} className="text-white" />
                    </div>
                    <span className="text-xs text-[#8b6f63] text-center">In Transit</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-[#f5e6e0] rounded-full flex items-center justify-center mb-2">
                      <Package size={16} className="text-[#8b6f63]/50" />
                    </div>
                    <span className="text-xs text-[#8b6f63]/50 text-center">Delivered</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg text-[#8b6f63] mb-4">Items in this shipment</h3>
              <div className="space-y-4">
                {mockOrder.items.map(item => (
                  <div key={item.id} className="flex items-center gap-4">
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
            </div>

            {/* Tracking History */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg text-[#8b6f63] mb-6">Tracking History</h3>
              <div className="space-y-6">
                {mockOrder.trackingHistory.map((event, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        index === 0 ? 'bg-[#d4a5a5]' : 'bg-[#f5e6e0]'
                      }`}>
                        {index === 0 ? (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        ) : (
                          <CheckCircle size={20} className="text-[#8b6f63]/50" />
                        )}
                      </div>
                      {index < mockOrder.trackingHistory.length - 1 && (
                        <div className="w-0.5 h-16 bg-[#f5e6e0]"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-[#8b6f63]">{event.status}</p>
                        <span className="text-sm text-[#8b6f63]/70">{event.time}</span>
                      </div>
                      <p className="text-sm text-[#8b6f63]/70 mb-1">{event.description}</p>
                      <div className="flex items-center gap-1 text-xs text-[#8b6f63]/50">
                        <MapPin size={12} />
                        {event.location}
                      </div>
                      <p className="text-xs text-[#8b6f63]/50">{event.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="text-[#d4a5a5]" size={20} />
                <h3 className="text-lg text-[#8b6f63]">Delivery Address</h3>
              </div>
              <div className="text-[#8b6f63]">
                <p>{mockOrder.shipping.name}</p>
                <p>{mockOrder.shipping.address}</p>
                <p>{mockOrder.shipping.city}, {mockOrder.shipping.state} {mockOrder.shipping.zipCode}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
