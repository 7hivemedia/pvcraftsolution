import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Shield, Phone, Mail, Clock } from 'lucide-react';

export default function QuoteForm() {
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  
  // Status states
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = 'Full Name is required';
    if (!email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-()]{7,20}$/.test(phone)) {
      tempErrors.phone = 'Please enter a valid phone number';
    }
    if (!address.trim()) tempErrors.address = 'Property address is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    
    // Simulate real database write or endpoint call
    setTimeout(() => {
      setStatus('success');
      // Reset form
      setName('');
      setEmail('');
      setPhone('');
      setAddress('');
      setMessage('');
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Blur Backlights */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-solar/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Block - Informative Contact Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4 text-left">
              <span className="text-xs font-bold text-solar uppercase tracking-widest block font-mono">
                Get Connected
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
                Request a Free Custom Roof Simulation
              </h2>
              <p className="text-slate-400 leading-relaxed">
                Fill out the quick property details, and our certified solar architects will model your home rooftop using high-precision LIDAR software. We'll present a complete performance projection within 24 hours.
              </p>
            </div>

            {/* Quick badges */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div className="p-2.5 bg-solar/10 rounded-lg text-solar">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Typical response timeframe</p>
                  <p className="text-sm font-semibold text-white">Under 2 hours during business hours</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div className="p-2.5 bg-solar/10 rounded-lg text-solar">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Speak to our office</p>
                  <p className="text-sm font-semibold text-white">+91 1800-202-3111 (Toll Free)</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div className="p-2.5 bg-solar/10 rounded-lg text-solar">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Email our support desk</p>
                  <p className="text-sm font-semibold text-white">design@pvcraftsolution.com</p>
                </div>
              </div>
            </div>

            {/* Confidentiality seal */}
            <div className="flex items-start space-x-3 text-xs text-slate-500 max-w-sm">
              <Shield className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
              <p>
                PVCraft Solution respects your privacy. We strictly never sell your contact info or spam you with constant aggressive cold calls.
              </p>
            </div>
          </div>

          {/* Right Block - Interactive form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-10 shadow-2xl relative">
              
              {/* Success layout */}
              {status === 'success' ? (
                <div className="py-12 text-center space-y-6 animate-fade-in-up">
                  <div className="mx-auto p-4 bg-emerald-500/10 rounded-full w-fit text-emerald-400 border border-emerald-500/20">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold font-display text-white">Proposal Request Received!</h3>
                    <p className="text-sm text-slate-400 max-w-md mx-auto">
                      Thank you! Our lead solar design engineer has received your property details. We are spinning up the LIDAR shading modeler now and will reach out shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 px-6 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-xl text-xs transition-all cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Rohan Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full glass-input rounded-xl px-4 py-3 text-sm text-white ${
                          errors.name ? 'border-red-500/60' : ''
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-400 flex items-center mt-1">
                          <AlertCircle className="h-3.5 w-3.5 mr-1" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="rohan@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full glass-input rounded-xl px-4 py-3 text-sm text-white ${
                          errors.email ? 'border-red-500/60' : ''
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400 flex items-center mt-1">
                          <AlertCircle className="h-3.5 w-3.5 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`w-full glass-input rounded-xl px-4 py-3 text-sm text-white ${
                          errors.phone ? 'border-red-500/60' : ''
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-400 flex items-center mt-1">
                          <AlertCircle className="h-3.5 w-3.5 mr-1" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Property Address */}
                    <div className="space-y-2">
                      <label htmlFor="address" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                        Property Address *
                      </label>
                      <input
                        id="address"
                        type="text"
                        placeholder="DLF Phase 3, Gurugram, Haryana"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className={`w-full glass-input rounded-xl px-4 py-3 text-sm text-white ${
                          errors.address ? 'border-red-500/60' : ''
                        }`}
                      />
                      {errors.address && (
                        <p className="text-xs text-red-400 flex items-center mt-1">
                          <AlertCircle className="h-3.5 w-3.5 mr-1" />
                          {errors.address}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="e.g. My roof was replaced in 2024, South-facing slope has no chimneys..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full glass-input rounded-xl px-4 py-3 text-sm text-white resize-none"
                    />
                  </div>

                  {/* Submission Button */}
                  <div className="pt-2">
                    <button
                      id="submit-form-btn"
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full inline-flex items-center justify-center bg-solar hover:bg-yellow-400 disabled:bg-slate-800 text-slate-950 font-bold px-6 py-4 rounded-xl text-sm transition-all duration-200 uppercase tracking-wider cursor-pointer shadow-lg shadow-solar/10 hover:shadow-solar/20"
                    >
                      {status === 'submitting' ? (
                        <span>Simulating Remote Diagnostics...</span>
                      ) : (
                        <span className="flex items-center justify-center">
                          Generate My Free Design Proposal
                          <Send className="ml-2 h-4 w-4" />
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
