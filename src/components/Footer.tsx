import { Link } from 'react-router-dom';
import { Facebook, Youtube, Linkedin, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';
import { EndeavourLogo } from './EndeavourLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-[#1e2235] text-white pt-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-20">
        
        {/* About & Mission */}
        <div className="space-y-6">
          <EndeavourLogo className="h-12" />
          <p className="text-sm text-slate-400 leading-relaxed font-italic italic mb-4">
             "Your Trusted Partner in IT Infrastructure"
          </p>
          <p className="text-sm text-slate-400 leading-relaxed">
            Endeavour Technologies Ltd. was established in 2005 by a group of experts in facility engineering design and management. 
            Endeavour has delivering special particular technical support to customers in variety of industry sector.
          </p>
        </div>

        {/* Quick Links */}
        <div className="lg:pl-8">
          <h4 className="text-lg font-bold mb-8">Quick Links</h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li><Link to="/" className="flex items-center gap-2 hover:text-endeavour-green transition-colors"><ChevronRight size={14} /> Home</Link></li>
            <li><Link to="/about" className="flex items-center gap-2 hover:text-endeavour-green transition-colors"><ChevronRight size={14} /> Partner</Link></li>
            <li><Link to="/about" className="flex items-center gap-2 hover:text-endeavour-green transition-colors"><ChevronRight size={14} /> About Us</Link></li>
            <li><Link to="/contact" className="flex items-center gap-2 hover:text-endeavour-green transition-colors"><ChevronRight size={14} /> Contact Us</Link></li>
            <li><Link to="/services" className="flex items-center gap-2 hover:text-endeavour-green transition-colors"><ChevronRight size={14} /> eShop</Link></li>
          </ul>
        </div>

        {/* Gallery Placeholder */}
        <div>
          <h4 className="text-lg font-bold mb-8">Gallery</h4>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="aspect-square bg-slate-800 rounded-lg hover:border-endeavour-green border border-transparent transition-all cursor-pointer overflow-hidden flex items-center justify-center text-[10px] font-bold text-slate-600">
                IMG
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-lg font-bold border-b border-white/10 pb-4 mb-4">Get In Touch</h4>
          <ul className="space-y-6 text-xs text-slate-400">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-endeavour-blue shrink-0" />
              <span>
                <strong>Corporate Address:</strong> 101/H, West Sultanganj, Rayer Bazar, Beribadh, West Dhanmondi, Dhaka -1209, Bangladesh
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-endeavour-green shrink-0" />
              <span>
                <strong>Registered Address:</strong> Endeavour Technologies Ltd. Suite#O-11, Gulfesha Plaza, 8 Shahid Sangbadik Selina Sarak, Moghbazar Dhaka-1217, Bangladesh
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-endeavour-blue shrink-0" />
              <span>+88-01713198140 / +88-01912008855</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-endeavour-green shrink-0" />
              <span>info@etlbd.com</span>
            </li>
          </ul>
          
          <div className="flex gap-4 pt-4">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-endeavour-blue transition-all"><Facebook size={20} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-endeavour-green transition-all"><Youtube size={20} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-endeavour-blue transition-all"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:row items-center justify-between gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          <p>© Copyright {currentYear} Endeavour Technologies Ltd</p>
          <p>Website designed & developed by OS CLICKS</p>
        </div>
      </div>
    </footer>
  );
}

