import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { CreditCard, MapPin, User, Mail, Phone, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export function Checkout() {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    // Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Shipping Address
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    // Payment
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate order processing
    setTimeout(() => {
      setOrderPlaced(true);
      clearCart();
      toast.success('Order placed successfully!');
      
      // Redirect to order confirmation page
      setTimeout(() => {
        navigate('/order-confirmation');
      }, 2000);
    }, 1500);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto text-center py-16">
          <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
          <h1 className="text-3xl font-serif text-[#8b6f63] mb-4">Order Confirmed!</h1>
          <p className="text-[#8b6f63]/70 mb-8">
            Thank you for your purchase. We've sent a confirmation email to {formData.email}
          </p>
          <p className="text-sm text-[#8b6f63]/50">
            Redirecting you to homepage...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif text-[#8b6f63] mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Personal Information */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <User className="text-[#d4a5a5]" size={24} />
                <h2 className="text-xl font-serif text-[#8b6f63]">Personal Information</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#8b6f63] mb-2">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#8b6f63] mb-2">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#8b6f63] mb-2">
                    <Mail className="inline mr-1" size={14} />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#8b6f63] mb-2">
                    <Phone className="inline mr-1" size={14} />
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <MapPin className="text-[#d4a5a5]" size={24} />
                <h2 className="text-xl font-serif text-[#8b6f63]">Shipping Address</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[#8b6f63] mb-2">Street Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">State/Province</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">ZIP/Postal Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">Country</label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <CreditCard className="text-[#d4a5a5]" size={24} />
                <h2 className="text-xl font-serif text-[#8b6f63]">Payment Information</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-[#8b6f63] mb-2">Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    placeholder="1234 5678 9012 3456"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#8b6f63] mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    name="cardName"
                    value={formData.cardName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">Expiry Date</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#8b6f63] mb-2">CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      placeholder="123"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-[#fef5f1] text-[#8b6f63] focus:outline-none focus:ring-2 focus:ring-[#d4a5a5]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#fef5f1] rounded-lg p-6 sticky top-24">
              <h2 className="text-xl font-serif text-[#8b6f63] mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-[#8b6f63]">
                      {item.name} x {item.quantity}
                    </span>
                    <span className="text-[#8b6f63]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#8b6f63]/20 pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-[#8b6f63]">
                  <span>Subtotal</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#8b6f63]">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-[#8b6f63]">
                  <span>Tax</span>
                  <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
                </div>
                <div className="border-t border-[#8b6f63]/20 pt-3">
                  <div className="flex justify-between text-lg text-[#8b6f63]">
                    <span>Total</span>
                    <span>${(getCartTotal() * 1.1).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors"
              >
                Place Order
              </button>

              <p className="text-xs text-[#8b6f63]/50 text-center mt-4">
                By placing your order, you agree to our terms and conditions
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}