import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, Facebook, Youtube, Linkedin, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Failed to submit message');

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again later.');
    }
  };
  const contacts = [
    {
      title: "Corporate Address",
      info: "101/H, West Sultanganj, Rayer Bazar, Beribadh, West Dhanmondi, Dhaka -1209, Bangladesh",
      icon: <MapPin className="text-endeavour-green" />,
      color: "bg-green-50"
    },
    {
      title: "Registered Address",
      info: "Endeavour Technologies Ltd. Suite#O-11, Gulfesha Plaza, 8 Shahid Sangbadik Selina Sarak, Moghbazar Dhaka-1217, Bangladesh",
      icon: <MapPin className="text-endeavour-blue" />,
      color: "bg-blue-50"
    },
    {
      title: "Call Us",
      info: "+88-01713198140 / +88-01912008855",
      icon: <Phone className="text-endeavour-green" />,
      color: "bg-green-50"
    },
    {
      title: "Email Us",
      info: "info@etlbd.com",
      icon: <Mail className="text-endeavour-blue" />,
      color: "bg-blue-50"
    }
  ];

  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-widest"
          >
            <span>Have a project?</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-bold text-dark tracking-tight"
          >
            Get In <span className="text-primary italic">Touch</span>.
          </motion.h1>
          <p className="max-w-2xl mx-auto text-slate-500 text-lg">
            Ready to scale your technical infrastructure? Our consultants are standing by 
            to help you design the perfect solution.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-20">
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-12">
          <div className="grid grid-cols-1 gap-8">
            {contacts.map((contact, i) => (
              <div key={i} className="flex gap-6 items-start group">
                <div className={`w-14 h-14 rounded-2xl ${contact.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                  {contact.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">{contact.title}</h3>
                  <p className="text-dark font-medium leading-relaxed">{contact.info}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-10 border-t border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-widest text-dark mb-6">Connect with us</h3>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-all">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50"
          >
            <h3 className="text-2xl font-bold text-dark mb-8">Send us a message</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+880..."
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 ml-1">Subject</label>
                  <input 
                    type="text" 
                    placeholder="Inquiry about System Integration"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-slate-400 ml-1">Message</label>
                <textarea 
                  required
                  placeholder="Tell us about your project..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                ></textarea>
              </div>

              {status === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-green-50 border border-green-100 text-green-700 rounded-xl flex items-center gap-3 text-sm font-medium"
                >
                  <CheckCircle2 size={18} /> Message sent successfully! We'll get back to you soon.
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-50 border border-red-100 text-red-700 rounded-xl flex items-center gap-3 text-sm font-medium"
                >
                  <AlertCircle size={18} /> {errorMessage}
                </motion.div>
              )}

              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-5 rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-primary/25 transition-all group disabled:opacity-50"
              >
                {status === 'loading' ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>Send Message <Send size={18} className="group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="max-w-7xl mx-auto px-6 pt-10">
        <div className="bg-slate-200 rounded-[3rem] w-full h-[600px] overflow-hidden relative shadow-inner">
          <div className="absolute inset-0 flex items-center justify-center bg-slate-50">
             <div className="text-center space-y-4">
                <Clock className="mx-auto text-slate-300" size={48} />
                <p className="text-slate-400 font-medium">Interactive Map Loading...</p>
                <p className="text-xs text-slate-400">Dhaka Corporate Office</p>
             </div>
          </div>
          {/* Iframe for Google Map could go here */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.123456789!2d90.35!3d23.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ1JzAwLjAiTiA5MMKwMjEnMDAuMCJF!5e0!3m2!1sen!2sbd!4v1234567890123" 
            className="w-full h-full border-0 absolute inset-0 grayscale opacity-80 contrast-125"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
