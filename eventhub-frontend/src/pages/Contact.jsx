import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';
import api from '../services/api';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/contact', { name, email, message });
      toast.success('Your message has been sent! We will contact you soon.');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-3xl font-extrabold text-neutral-900">
          Get in Touch
        </h1>
        <p className="text-neutral-600">
          Have questions about registering, creating an event, or integrating our portal? Send us a message and our support team will reply within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto pt-4">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-neutral-900">Contact Information</h2>
            <p className="text-neutral-500 text-sm">
              You can reach us through our official support lines, or drop by our project office during academic lab hours.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
                <FiMail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-neutral-450 font-semibold uppercase">Email Support</div>
                <div className="text-sm font-medium text-neutral-800">support@eventhub.com</div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
                <FiPhone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-neutral-450 font-semibold uppercase">Phone Helpline</div>
                <div className="text-sm font-medium text-neutral-800">+1 (555) 019-2834</div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600">
                <FiMapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-neutral-450 font-semibold uppercase">Office Address</div>
                <div className="text-sm font-medium text-neutral-800">102 Innovation Drive, University Lab Block 4</div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white border border-neutral-100 rounded-2xl p-6 sm:p-8 shadow-card">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-700">Full Name</label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-neutral-200 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 text-sm"
                placeholder="John Doe"
              />
            </div>
            
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-700">Email Address</label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-neutral-200 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 text-sm"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-neutral-700">Message</label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-neutral-200 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 text-sm"
                placeholder="How can we help you?"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors shadow-sm disabled:opacity-50"
            >
              {submitting ? 'Sending...' : (
                <>
                  <span className="mr-2">Send Message</span>
                  <FiSend className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
