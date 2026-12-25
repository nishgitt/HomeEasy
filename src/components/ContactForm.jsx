import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, Mail, User, Sparkles } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Log submission to developer console as requested
    console.log('📬 --- New Contact Form Submission Received ---');
    console.log('Sender Name:', formData.name);
    console.log('Sender Email:', formData.email);
    console.log('Subject:', formData.subject);
    console.log('Message:', formData.message);
    console.log('Timestamp:', new Date().toLocaleString());
    console.log('-------------------------------------------');

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 bg-cream-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-widest font-bold text-terracotta-600 bg-terracotta-50 px-3 py-1 rounded-full inline-block border border-terracotta-200">
              Get in Touch
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-espresso-800 leading-tight">
              We'd Love to Hear From You
            </h2>
            <p className="text-espresso-600 font-light text-base leading-relaxed">
              Have questions about private events, catering, bulk sourdough orders, or feedback regarding your recent visit? Drop us a message!
            </p>

            <div className="space-y-4 pt-4 border-t border-sand-200">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-terracotta-100 text-terracotta-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-espresso-800 text-sm">Direct Email</h4>
                  <p className="text-xs text-espresso-600 font-light">hello@autumnleafcafe.in</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-sage-100 text-sage-600 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-espresso-800 text-sm">Customer Feedback</h4>
                  <p className="text-xs text-espresso-600 font-light">We listen to feedback & act almost instantly!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-sand-200 shadow-warm relative">
            
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-sage-100 text-sage-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-espresso-800">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-espresso-600 font-light max-w-md mx-auto">
                  Thank you <span className="font-semibold text-espresso-800">{formData.name}</span>. Your message has been logged to the console and forwarded to our team.
                </p>
                <button
                  onClick={handleReset}
                  className="bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 px-6 py-2.5 rounded-full text-xs font-semibold shadow-md transition-all inline-block"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-espresso-700 mb-1.5">
                      Your Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-espresso-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-sand-50 border border-sand-200 rounded-2xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-espresso-700 mb-1.5">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-espresso-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-sand-50 border border-sand-200 rounded-2xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-espresso-700 mb-1.5">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-sand-50 border border-sand-200 rounded-2xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Private Event Booking">Private Event / Party Booking</option>
                    <option value="Bulk Sourdough Order">Bulk Sourdough Bakery Order</option>
                    <option value="Feedback">Visit Feedback & Suggestions</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-espresso-700 mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-sand-50 border border-sand-200 rounded-2xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 py-3.5 rounded-2xl font-bold text-base shadow-warm transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
