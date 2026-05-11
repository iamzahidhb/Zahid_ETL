import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Plus, 
  Trash2, 
  Image as ImageIcon, 
  Users, 
  BarChart3, 
  Loader2, 
  AlertCircle,
  LogIn,
  Edit2,
  X,
  Check,
  Settings,
  Mail,
  LogOut,
  Calendar,
  Shield,
  Key,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';

type Tab = 'gallery' | 'partners' | 'stats' | 'messages' | 'recognitions';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

interface Partner {
  id: number;
  name: string;
  logo: string;
  imageUrl?: string;
}

interface Stat {
  id: number;
  label: string;
  value: string;
}

interface Recognition {
  id: number;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  type: 'primary' | 'secondary' | 'banner';
}

interface Message {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at: string;
}

export default function Admin() {
  const { user, isAdmin, loading, setAuth } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('gallery');
  const [items, setItems] = useState<any[]>([]);
  const [fetching, setFetching] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Login Form states
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });

  // Content Form states
  const [galleryForm, setGalleryForm] = useState({ title: '', category: '', imageUrl: '' });
  const [partnerForm, setPartnerForm] = useState({ name: '', logo: '', imageUrl: '' });
  const [statForm, setStatForm] = useState({ label: '', value: '' });
  const [recognitionForm, setRecognitionForm] = useState({ title: '', subtitle: '', description: '', imageUrl: '', type: 'primary' });

  useEffect(() => {
    if (isAdmin) {
      fetchItems();
    }
  }, [isAdmin, activeTab]);

  const fetchItems = async () => {
    setFetching(true);
    setError(null);
    try {
      const endpoint = activeTab === 'messages' ? '/api/messages' : `/api/${activeTab}`;
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error(`Failed to fetch ${activeTab}`);
      const data = await response.json();
      setItems(data);
    } catch (err: any) {
      console.error(`Error fetching ${activeTab}:`, err);
      setError(`Failed to load ${activeTab} data. ${err.message}`);
    } finally {
      setFetching(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setError(null);
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Login failed');
      }

      const { user } = await response.json();
      setAuth({
        user,
        isAdmin: user.role === 'admin' || user.role === 'super-admin',
        isSuperAdmin: user.role === 'super-admin'
      });
    } catch (err: any) {
      console.error("Login failed:", err);
      setError(err.message || "Invalid username or password. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  const handleLogout = () => {
    setAuth(null);
  };

  const handleOpenEdit = (item: any) => {
    setEditingId(item.id);
    if (activeTab === 'gallery') {
      setGalleryForm({ title: item.title, category: item.category, imageUrl: item.imageUrl || '' });
    } else if (activeTab === 'partners') {
      setPartnerForm({ name: item.name, logo: item.logo || '', imageUrl: item.imageUrl || '' });
    } else if (activeTab === 'stats') {
      setStatForm({ label: item.label, value: item.value });
    } else if (activeTab === 'recognitions') {
      setRecognitionForm({ 
        title: item.title, 
        subtitle: item.subtitle || '', 
        description: item.description || '', 
        imageUrl: item.imageUrl || '', 
        type: item.type || 'primary' 
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setGalleryForm({ title: '', category: '', imageUrl: '' });
    setPartnerForm({ name: '', logo: '', imageUrl: '' });
    setStatForm({ label: '', value: '' });
    setRecognitionForm({ title: '', subtitle: '', description: '', imageUrl: '', type: 'primary' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setError(null);
    try {
      const data: any = activeTab === 'gallery' ? galleryForm :
                   activeTab === 'partners' ? partnerForm : 
                   activeTab === 'stats' ? statForm :
                   recognitionForm;
      
      const method = editingId ? 'PUT' : 'POST';
      const endpoint = editingId ? `/api/${activeTab}/${editingId}` : `/api/${activeTab}`;

      const response = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!response.ok) throw new Error('Failed to save data');
      
      handleCancelEdit();
      fetchItems();
    } catch (err: any) {
      console.error("Error saving document:", err);
      setError(`Failed to save. ${err.message}`);
    } finally {
      setProcessing(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    setProcessing(true);
    try {
      const endpoint = activeTab === 'messages' ? `/api/messages/${id}` : `/api/${activeTab}/${id}`;
      const response = await fetch(endpoint, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete item');
      fetchItems();
    } catch (err: any) {
      console.error("Error deleting document:", err);
      setError(`Failed to delete. ${err.message}`);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-material-blue w-12 h-12" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-6">
        <div className="max-w-md w-full">
          <div className="bg-white/70 backdrop-blur-xl border border-white p-10 rounded-[40px] shadow-2xl space-y-8">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-material-blue/10 rounded-[28px] flex items-center justify-center mx-auto">
                <Shield size={40} className="text-material-blue" />
              </div>
              <div className="space-y-1">
                <h1 className="text-3xl font-black text-slate-900">Admin Area</h1>
                <p className="text-slate-500 font-medium">Use your custom ID to sign in.</p>
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-red-50 border border-red-200 text-red-700 rounded-3xl space-y-3"
              >
                <div className="flex items-center gap-3 font-black text-sm uppercase tracking-wide">
                  <AlertCircle size={20} /> Authentication Error
                </div>
                <div className="text-sm font-medium leading-relaxed opacity-90">
                  {error}
                </div>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">User ID</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"><LogIn size={18} /></span>
                  <input 
                    type="text" required
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                    placeholder="Enter ID..."
                    value={loginForm.username}
                    onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Password</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"><Key size={18} /></span>
                  <input 
                    type="password" required
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                    placeholder="••••••••"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                  />
                </div>
              </div>
              <button 
                disabled={processing}
                type="submit"
                className="w-full bg-material-blue hover:bg-material-blue-dark text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
              >
                {processing ? <Loader2 className="animate-spin" size={20} /> : <><Shield size={20} /> Sign In with ID</>}
              </button>
            </form>
            
            <div className="pt-4 text-center border-t border-slate-100">
               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                 System Version 2.4.0
               </p>
            </div>
          </div>
          
          <div className="mt-8 bg-blue-50/50 p-6 rounded-3xl border border-blue-100/50 text-center">
             <p className="text-xs text-blue-600/70 font-medium">
               Authorized personnel only. All access attempts are logged and monitored for security.
             </p>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
        <div className="max-w-md w-full bg-white border border-red-100 p-10 rounded-3xl shadow-xl text-center space-y-6">
          <AlertCircle size={60} className="text-red-500 mx-auto" />
          <h2 className="text-2xl font-bold text-slate-900">Access Denied</h2>
          <p className="text-slate-600 font-medium leading-relaxed">
            Your account <span className="text-material-blue font-bold">({user.username})</span> is not authorized for administrative access.
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 rounded-xl transition-all"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-material-blue font-bold text-sm uppercase tracking-widest">
              <Settings size={16} /> Admin Dashboard
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Manage Your Website</h1>
            <p className="text-slate-500 font-medium max-w-xl">
              From here you can add, update, or remove content across major sections of your main landing page.
            </p>
          </div>
          
          <div className="flex items-center gap-4 bg-white p-2 pl-3 rounded-2xl border border-slate-100 shadow-sm">
             <div className="text-right">
               <p className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1">Authenticated as</p>
               <p className="text-xs font-bold text-slate-900 leading-none">{user.username}</p>
             </div>
             <button 
               onClick={handleLogout}
               className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
               title="Sign Out"
             >
               <LogOut size={20} />
             </button>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Tabs */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white p-3 rounded-3xl border border-slate-100 shadow-sm">
              <p className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Collections</p>
              <div className="space-y-1">
                {[
                  { id: 'gallery' as Tab, label: 'Gallery Items', icon: <ImageIcon size={18} />, count: activeTab === 'gallery' ? items.length : '...' },
                  { id: 'partners' as Tab, label: 'Our Partners', icon: <Users size={18} />, count: activeTab === 'partners' ? items.length : '...' },
                  { id: 'stats' as Tab, label: 'Achievements', icon: <BarChart3 size={18} />, count: activeTab === 'stats' ? items.length : '...' },
                  { id: 'recognitions' as Tab, label: 'Recognitions', icon: <Award size={18} />, count: activeTab === 'recognitions' ? items.length : '...' },
                  { id: 'messages' as Tab, label: 'Submissions', icon: <Mail size={18} />, count: activeTab === 'messages' ? items.length : '...' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id); handleCancelEdit(); }}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl font-bold transition-all ${
                      activeTab === tab.id 
                        ? 'bg-material-blue text-white shadow-lg shadow-blue-500/20' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {tab.icon}
                      <span className="text-sm">{tab.label}</span>
                    </div>
                    <span className={`text-[10px] px-2 py-1 rounded-lg ${activeTab === tab.id ? 'bg-white/20' : 'bg-slate-100 text-slate-400'}`}>
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-material-blue/5 p-6 rounded-3xl border border-material-blue/10">
               <h4 className="font-bold text-slate-900 text-sm mb-2">Pro Tip</h4>
               <p className="text-xs text-slate-600 leading-relaxed font-medium">
                 Changes you make here are reflected instantly on the homepage. Use high-quality image URLs for the gallery.
               </p>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-8">
            
            {/* Form Section */}
            {activeTab !== 'messages' && (
              <div className="bg-white overflow-hidden rounded-[32px] border border-slate-100 shadow-sm">
                <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      {editingId ? 'Edit Existing Entry' : `Add to ${activeTab}`}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">Fill in the details below</p>
                  </div>
                  {editingId && (
                    <button 
                      onClick={handleCancelEdit}
                      className="flex items-center gap-2 text-xs font-bold text-red-500 bg-red-50 px-4 py-2 rounded-xl border border-red-100 hover:bg-red-100 transition-colors"
                    >
                      <X size={14} /> Cancel Editing
                    </button>
                  )}
                </div>
                
                <div className="p-8">
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activeTab === 'gallery' && (
                      <>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Display Title</label>
                          <input 
                            type="text" required
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            placeholder="Project name..."
                            value={galleryForm.title}
                            onChange={(e) => setGalleryForm({...galleryForm, title: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Category</label>
                          <input 
                            type="text" required
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            placeholder="e.g. Infrastructure, Security..."
                            value={galleryForm.category}
                            onChange={(e) => setGalleryForm({...galleryForm, category: e.target.value})}
                          />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Image URL</label>
                          <div className="flex gap-4">
                            <input 
                              type="url" required
                              className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                              placeholder="https://images.unsplash.com/..."
                              value={galleryForm.imageUrl}
                              onChange={(e) => setGalleryForm({...galleryForm, imageUrl: e.target.value})}
                            />
                            {galleryForm.imageUrl && (
                              <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                                 <img src={galleryForm.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                              </div>
                            )}
                          </div>
                        </div>
                      </>
                    )}

                    {activeTab === 'partners' && (
                      <>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Partner Name</label>
                          <input 
                            type="text" required
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            value={partnerForm.name}
                            onChange={(e) => setPartnerForm({...partnerForm, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Logo Text/Alias</label>
                          <input 
                            type="text"
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            value={partnerForm.logo}
                            onChange={(e) => setPartnerForm({...partnerForm, logo: e.target.value})}
                            placeholder="e.g. DELL"
                          />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Logo Image URL (Optional)</label>
                          <div className="flex gap-4">
                            <input 
                              type="url"
                              className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                              placeholder="https://..."
                              value={partnerForm.imageUrl}
                              onChange={(e) => setPartnerForm({...partnerForm, imageUrl: e.target.value})}
                            />
                            {partnerForm.imageUrl && (
                              <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                                 <img src={partnerForm.imageUrl} alt="Preview" className="w-full h-full object-contain" />
                              </div>
                            )}
                          </div>
                        </div>
                      </>
                    )}

                    {activeTab === 'recognitions' && (
                      <>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Title</label>
                          <input 
                            type="text" required
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            placeholder="e.g. Member: Bangladesh Computer Samity"
                            value={recognitionForm.title}
                            onChange={(e) => setRecognitionForm({...recognitionForm, title: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Subtitle</label>
                          <input 
                            type="text"
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            placeholder="Optional extra info"
                            value={recognitionForm.subtitle}
                            onChange={(e) => setRecognitionForm({...recognitionForm, subtitle: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Type</label>
                          <select 
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            value={recognitionForm.type}
                            onChange={(e) => setRecognitionForm({...recognitionForm, type: e.target.value as any})}
                          >
                            <option value="primary">Primary (Gray Box)</option>
                            <option value="secondary">Secondary (Dark Box)</option>
                            <option value="banner">Banner (Blue Long Box)</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Image URL (Optional)</label>
                          <input 
                            type="url"
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            placeholder="https://..."
                            value={recognitionForm.imageUrl}
                            onChange={(e) => setRecognitionForm({...recognitionForm, imageUrl: e.target.value})}
                          />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Full Description</label>
                          <textarea 
                            rows={3}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            placeholder="Longer text if needed"
                            value={recognitionForm.description}
                            onChange={(e) => setRecognitionForm({...recognitionForm, description: e.target.value})}
                          />
                        </div>
                      </>
                    )}

                    {activeTab === 'stats' && (
                      <>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Stat Label</label>
                          <input 
                            type="text" required
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            value={statForm.label}
                            onChange={(e) => setStatForm({...statForm, label: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase px-1">Value (e.g. 100+)</label>
                          <input 
                            type="text" required
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-material-blue/20 outline-none transition-all font-medium text-slate-700"
                            value={statForm.value}
                            onChange={(e) => setStatForm({...statForm, value: e.target.value})}
                          />
                        </div>
                      </>
                    )}

                    <div className="md:col-span-2 pt-2">
                      <button 
                        disabled={processing}
                        type="submit"
                        className="w-full sm:w-auto bg-material-blue text-white font-black px-12 py-5 rounded-[20px] shadow-xl shadow-blue-500/20 hover:bg-material-blue-dark transition-all disabled:opacity-50 flex items-center justify-center gap-3 active:scale-[0.98]"
                      >
                        {processing ? (
                          <Loader2 className="animate-spin" size={20} />
                        ) : editingId ? (
                          <><Check size={20} /> Save Changes</>
                        ) : (
                          <><Plus size={20} /> Add Entry</>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* List Section */}
            <div className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-material-blue rounded-full"></span>
                  Current {activeTab} Records
                </h3>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white px-3 py-1.5 rounded-lg border border-slate-100">
                  {items.length} TOTAL
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl flex items-center gap-3 font-medium text-sm">
                  <AlertCircle size={18} /> {error}
                </div>
              )}

              {fetching ? (
                <div className="h-48 flex flex-col items-center justify-center bg-white rounded-[32px] border border-slate-100 border-dashed">
                  <Loader2 className="animate-spin text-material-blue w-10 h-10 mb-4" />
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Synchronizing...</p>
                </div>
              ) : items.length === 0 ? (
                <div className="bg-white p-20 rounded-[32px] border border-slate-100 text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-400">
                    {activeTab === 'messages' ? <Mail size={32} /> : <ImageIcon size={32} />}
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-900 font-bold">No Records Found</p>
                    <p className="text-slate-400 text-sm">There are no items currently in the {activeTab} collection.</p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {items.map((item) => (
                    <motion.div 
                      layout
                      key={item.id} 
                      className="bg-white group p-4 rounded-3xl border border-slate-100 hover:border-material-blue/20 hover:shadow-lg hover:shadow-slate-200/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-5">
                        {activeTab === 'gallery' && (
                          <div className="w-14 h-14 bg-slate-100 rounded-2xl overflow-hidden border border-slate-50 shrink-0 group-hover:scale-105 transition-transform">
                            {item.imageUrl ? (
                              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" /> ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-300"><ImageIcon size={20} /></div>
                            )}
                          </div>
                        )}
                        {activeTab === 'partners' && (
                          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shrink-0 overflow-hidden">
                            {item.imageUrl ? (
                              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain" />
                            ) : (
                              <span className="text-[10px] font-black text-slate-400 uppercase">{item.logo}</span>
                            )}
                          </div>
                        )}
                        {activeTab === 'recognitions' && (
                          <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center border border-amber-100 shrink-0">
                             <Award size={24} />
                          </div>
                        )}
                        {activeTab === 'messages' && (
                          <div className="w-14 h-14 bg-blue-50 text-material-blue rounded-2xl flex items-center justify-center border border-blue-100 shrink-0 capitalize font-black text-xl">
                             {item.name?.charAt(0)}
                          </div>
                        )}
                        {activeTab === 'stats' && (
                          <div className="w-14 h-14 bg-blue-50 text-material-blue rounded-2xl flex items-center justify-center border border-blue-100 shrink-0 font-black text-xs">
                             {item.value || '0'}
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                             <h4 className="font-bold text-slate-900">{item.title || item.name || item.label}</h4>
                             {activeTab === 'messages' && <span className="text-[10px] text-slate-400 font-medium">({item.email})</span>}
                          </div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                            {activeTab === 'messages' ? (
                              <span className="flex items-center gap-1"><Calendar size={10} /> {new Date(item.created_at).toLocaleString()}</span>
                            ) : (
                              item.category || item.logo || item.label
                            )}
                          </p>
                          {activeTab === 'messages' && (
                            <p className="mt-2 text-sm text-slate-600 line-clamp-2 bg-slate-50 p-2 rounded-lg border border-slate-100 italic">
                             "{item.message}"
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 self-end sm:self-center">
                        {activeTab !== 'messages' && (
                          <button 
                            onClick={() => handleOpenEdit(item)}
                            className="p-3 text-slate-400 hover:text-material-blue hover:bg-blue-50 rounded-2xl transition-all"
                            title="Edit Item"
                          >
                            <Edit2 size={18} />
                          </button>
                        )}
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                          title="Delete Item"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
