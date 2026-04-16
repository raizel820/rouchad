import { useState } from 'react';
import { Package, RotateCcw, CreditCard, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router';

export function ReturnsRefunds() {
  const [selectedTab, setSelectedTab] = useState<'policy' | 'process' | 'faq'>('policy');

  const returnSteps = [
    {
      icon: Package,
      title: 'Initiate Return',
      description: 'Contact us within 30 days of receiving your order'
    },
    {
      icon: RotateCcw,
      title: 'Pack Your Items',
      description: 'Place items in original packaging with tags attached'
    },
    {
      icon: Package,
      title: 'Ship It Back',
      description: 'Use the prepaid shipping label we provide'
    },
    {
      icon: CreditCard,
      title: 'Get Refunded',
      description: 'Receive your refund within 5-7 business days'
    }
  ];

  const faqs = [
    {
      question: 'What is your return policy?',
      answer: 'We accept returns within 30 days of purchase. Items must be unused, in original packaging with all tags attached. Some items like opened skincare products may not be eligible for return due to hygiene reasons.'
    },
    {
      question: 'How long does it take to process a refund?',
      answer: 'Once we receive your return, we will inspect it and process your refund within 3-5 business days. The refund will appear in your original payment method within 5-7 business days.'
    },
    {
      question: 'Do I have to pay for return shipping?',
      answer: 'Return shipping is free for defective or incorrect items. For other returns, a $5.99 return shipping fee will be deducted from your refund.'
    },
    {
      question: 'Can I exchange an item?',
      answer: 'Yes! If you would like to exchange an item for a different size, color, or product, please contact our customer service team and we will arrange the exchange for you.'
    },
    {
      question: 'What items cannot be returned?',
      answer: 'Due to hygiene reasons, we cannot accept returns on opened skincare products, makeup items, or intimate care products. Sale items marked as "Final Sale" are also non-returnable.'
    },
    {
      question: 'How do I track my return?',
      answer: 'Once you ship your return using our prepaid label, you will receive a tracking number via email. You can use this to monitor the return shipment.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#fef5f1] py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif text-[#8b6f63] mb-2">Returns & Refunds</h1>
          <p className="text-[#8b6f63]/70">
            We want you to love your purchase. If you're not satisfied, we're here to help.
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm p-2 mb-8 flex gap-2">
          <button
            onClick={() => setSelectedTab('policy')}
            className={`flex-1 px-6 py-3 rounded-lg text-sm transition-colors ${
              selectedTab === 'policy'
                ? 'bg-[#d4a5a5] text-white'
                : 'text-[#8b6f63] hover:bg-[#fef5f1]'
            }`}
          >
            Return Policy
          </button>
          <button
            onClick={() => setSelectedTab('process')}
            className={`flex-1 px-6 py-3 rounded-lg text-sm transition-colors ${
              selectedTab === 'process'
                ? 'bg-[#d4a5a5] text-white'
                : 'text-[#8b6f63] hover:bg-[#fef5f1]'
            }`}
          >
            Return Process
          </button>
          <button
            onClick={() => setSelectedTab('faq')}
            className={`flex-1 px-6 py-3 rounded-lg text-sm transition-colors ${
              selectedTab === 'faq'
                ? 'bg-[#d4a5a5] text-white'
                : 'text-[#8b6f63] hover:bg-[#fef5f1]'
            }`}
          >
            FAQ
          </button>
        </div>

        {/* Return Policy Tab */}
        {selectedTab === 'policy' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-serif text-[#8b6f63] mb-4">Our Return Policy</h2>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="text-[#d4a5a5]" size={20} />
                    <h3 className="text-[#8b6f63]">30-Day Return Window</h3>
                  </div>
                  <p className="text-[#8b6f63]/70 ml-7">
                    You have 30 days from the date of delivery to return your items. Returns initiated after this period cannot be accepted.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="text-[#d4a5a5]" size={20} />
                    <h3 className="text-[#8b6f63]">Eligible Items</h3>
                  </div>
                  <p className="text-[#8b6f63]/70 ml-7">
                    Items must be unused, unworn, and in their original condition with all tags attached. Original packaging should be included when possible.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="text-[#d4a5a5]" size={20} />
                    <h3 className="text-[#8b6f63]">Non-Returnable Items</h3>
                  </div>
                  <ul className="text-[#8b6f63]/70 ml-7 space-y-1 list-disc list-inside">
                    <li>Opened or used skincare products</li>
                    <li>Opened makeup items</li>
                    <li>Items marked as "Final Sale"</li>
                    <li>Gift cards</li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CreditCard className="text-[#d4a5a5]" size={20} />
                    <h3 className="text-[#8b6f63]">Refund Method</h3>
                  </div>
                  <p className="text-[#8b6f63]/70 ml-7">
                    Refunds will be issued to your original payment method. Please allow 5-7 business days for the refund to appear in your account.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#d4a5a5]/10 rounded-lg p-6 border border-[#d4a5a5]/30">
              <h3 className="text-[#8b6f63] mb-2">Damaged or Defective Items</h3>
              <p className="text-[#8b6f63]/70 mb-4">
                If you receive a damaged or defective item, please contact us immediately. We will provide a full refund or replacement at no additional cost.
              </p>
              <Link 
                to="/contact"
                className="inline-block px-6 py-2 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors"
              >
                Contact Support
              </Link>
            </div>
          </div>
        )}

        {/* Return Process Tab */}
        {selectedTab === 'process' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-serif text-[#8b6f63] mb-6">How to Return Your Order</h2>
              
              <div className="space-y-6">
                {returnSteps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 bg-[#fef5f1] rounded-full flex items-center justify-center flex-shrink-0">
                      <step.icon className="text-[#d4a5a5]" size={24} />
                    </div>
                    <div>
                      <h3 className="text-[#8b6f63] mb-1">
                        {index + 1}. {step.title}
                      </h3>
                      <p className="text-[#8b6f63]/70">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg text-[#8b6f63] mb-4">Start a Return</h3>
              <p className="text-[#8b6f63]/70 mb-4">
                To initiate a return, please contact our customer service team with your order number and reason for return.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/contact"
                  className="flex-1 px-6 py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors text-center"
                >
                  Contact Us
                </Link>
                <Link 
                  to="/profile"
                  className="flex-1 px-6 py-3 border-2 border-[#d4a5a5] text-[#d4a5a5] rounded-full hover:bg-[#fef5f1] transition-colors text-center"
                >
                  View My Orders
                </Link>
              </div>
            </div>

            <div className="bg-[#fef5f1] rounded-lg p-6">
              <h3 className="text-[#8b6f63] mb-2">💡 Helpful Tips</h3>
              <ul className="space-y-2 text-sm text-[#8b6f63]/70">
                <li>• Keep all original packaging until you're sure you want to keep the item</li>
                <li>• Take photos of any damaged or defective items before returning</li>
                <li>• Save your tracking number when shipping returns</li>
                <li>• Contact us within 30 days to ensure your return is eligible</li>
              </ul>
            </div>
          </div>
        )}

        {/* FAQ Tab */}
        {selectedTab === 'faq' && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-serif text-[#8b6f63] mb-6">Frequently Asked Questions</h2>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group border border-[#8b6f63]/20 rounded-lg overflow-hidden"
                >
                  <summary className="px-6 py-4 cursor-pointer bg-[#fef5f1] hover:bg-[#f5e6e0] transition-colors flex justify-between items-center">
                    <span className="text-[#8b6f63]">{faq.question}</span>
                    <span className="text-[#8b6f63] group-open:rotate-180 transition-transform">
                      ▼
                    </span>
                  </summary>
                  <div className="px-6 py-4 text-[#8b6f63]/70">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* Contact Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-8 text-center">
          <h3 className="text-lg text-[#8b6f63] mb-2">Still Have Questions?</h3>
          <p className="text-[#8b6f63]/70 mb-4">
            Our customer service team is here to help you with any return or refund inquiries.
          </p>
          <Link 
            to="/contact"
            className="inline-block px-6 py-3 bg-[#d4a5a5] text-white rounded-full hover:bg-[#c89a9a] transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
