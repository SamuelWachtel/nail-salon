import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Service, 
  AddOn
} from '../services/api';

interface AdminSection {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

const Admin: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Temporarily set to true for debugging
  const [apiKey, setApiKey] = useState('debug-key');

  const sections: AdminSection[] = [
    { id: 'overview', title: 'Overview', description: 'System overview and statistics', icon: '📊', color: 'from-blue-500 to-indigo-600' },
    { id: 'services', title: 'Services', description: 'Manage nail services and pricing', icon: '💅', color: 'from-pink-500 to-rose-600' },
    { id: 'addons', title: 'Add-ons', description: 'Manage service add-ons', icon: '✨', color: 'from-purple-500 to-violet-600' },
    { id: 'team', title: 'Team', description: 'Manage team members and staff', icon: '👥', color: 'from-emerald-500 to-teal-600' },
    { id: 'contact', title: 'Contact Info', description: 'Manage contact information', icon: '📞', color: 'from-amber-500 to-orange-600' },
    { id: 'social', title: 'Social Links', description: 'Manage social media links', icon: '🔗', color: 'from-cyan-500 to-blue-600' },
    { id: 'schedule', title: 'Schedule', description: 'Manage time slots and working hours', icon: '📅', color: 'from-lime-500 to-green-600' },
    { id: 'settings', title: 'Settings', description: 'API configuration and system settings', icon: '⚙️', color: 'from-slate-500 to-gray-600' }
  ];

  const handleAuthentication = () => {
    if (apiKey.trim()) {
      setIsAuthenticated(true);
      localStorage.setItem('adminApiKey', apiKey);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setApiKey('');
    localStorage.removeItem('adminApiKey');
  };

  useEffect(() => {
    const savedApiKey = localStorage.getItem('adminApiKey');
    if (savedApiKey) {
      setApiKey(savedApiKey);
      setIsAuthenticated(true);
    }
  }, []);

  // Temporarily skip authentication for debugging
  if (false && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20"
          >
            <div className="text-center mb-8">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="text-7xl mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
              >
                🔐
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-3"
              >
                Admin Access
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-slate-600 text-lg"
              >
                Enter your API key to access the admin panel
              </motion.p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-6"
            >
              <div>
                <label htmlFor="apiKey" className="block text-sm font-semibold text-slate-700 mb-3">
                  API Key
                </label>
                <div className="relative">
                  <input
                    type="password"
                    id="apiKey"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 text-lg"
                    placeholder="Enter your API key"
                    onKeyPress={(e) => e.key === 'Enter' && handleAuthentication()}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAuthentication}
                disabled={!apiKey.trim()}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>🚀</span>
                  <span>Access Admin Panel</span>
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div style={{ width: '240px' }} className="bg-gray-200 border-r border-gray-300 flex flex-col">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-300 bg-gray-100">
          <h1 className="text-lg font-semibold text-gray-800">Admin Panel</h1>
          <p className="text-sm text-gray-600">Cursor Nails</p>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 p-4 bg-gray-200">
          <ul className="space-y-2">
            {sections.map((section) => (
              <li key={section.id}>
                <button
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full text-left px-4 py-3 text-sm rounded-md transition-colors ${
                    activeSection === section.id
                      ? 'bg-blue-600 text-white font-medium shadow-md'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {section.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-300 bg-gray-100">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 hover:text-gray-900 rounded-md transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            {activeSection === 'overview' && <OverviewSection />}
            {activeSection === 'services' && <ServicesSection />}
            {activeSection === 'addons' && <AddOnsSection />}
            {activeSection === 'team' && <TeamSection />}
            {activeSection === 'contact' && <ContactSection />}
            {activeSection === 'social' && <SocialSection />}
            {activeSection === 'schedule' && <ScheduleSection />}
            {activeSection === 'settings' && <SettingsSection />}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// Overview Section Component
const OverviewSection: React.FC = () => (
  <div>
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-slate-800 mb-2">Dashboard Overview</h1>
      <p className="text-slate-600 text-lg">Welcome to your admin dashboard. Here's what's happening today.</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg"
      >
        <div className="text-4xl mb-3">💅</div>
        <div className="text-3xl font-bold mb-1">24</div>
        <div className="text-blue-100 font-medium">Active Services</div>
        <div className="text-blue-200 text-sm mt-2">+2 this week</div>
      </motion.div>
      
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-6 rounded-2xl shadow-lg"
      >
        <div className="text-4xl mb-3">✨</div>
        <div className="text-3xl font-bold mb-1">12</div>
        <div className="text-pink-100 font-medium">Add-ons</div>
        <div className="text-pink-200 text-sm mt-2">+1 this week</div>
      </motion.div>
      
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-6 rounded-2xl shadow-lg"
      >
        <div className="text-4xl mb-3">👥</div>
        <div className="text-3xl font-bold mb-1">8</div>
        <div className="text-emerald-100 font-medium">Team Members</div>
        <div className="text-emerald-200 text-sm mt-2">+1 this month</div>
      </motion.div>
      
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-gradient-to-br from-amber-500 to-amber-600 text-white p-6 rounded-2xl shadow-lg"
      >
        <div className="text-4xl mb-3">📅</div>
        <div className="text-3xl font-bold mb-1">48</div>
        <div className="text-amber-100 font-medium">Time Slots</div>
        <div className="text-amber-200 text-sm mt-2">+4 this week</div>
      </motion.div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-800 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-slate-50">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-slate-700">New service "Gel Manicure" added</span>
            <span className="text-slate-400 text-sm ml-auto">2h ago</span>
          </div>
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-slate-50">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-slate-700">Team member Sarah updated profile</span>
            <span className="text-slate-400 text-sm ml-auto">4h ago</span>
          </div>
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-slate-50">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-slate-700">New add-on "Nail Art" created</span>
            <span className="text-slate-400 text-sm ml-auto">1d ago</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-800 mb-4">System Status</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-200">
            <span className="text-green-700 font-medium">API Status</span>
            <span className="text-green-600 text-sm">🟢 Connected</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 border border-blue-200">
            <span className="text-blue-700 font-medium">Database</span>
            <span className="text-blue-600 text-sm">🟢 Online</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50 border border-amber-200">
            <span className="text-amber-700 font-medium">Last Backup</span>
            <span className="text-amber-600 text-sm">2 hours ago</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Services Section Component
const ServicesSection: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState<Partial<Service>>({
    name: '',
    description: '',
    price: 0,
    duration: '',
    icon: '',
    features: [],
    category: '',
    isActive: true
  });

  useEffect(() => {
    // Mock data - replace with actual API call
    setServices([
      {
        id: 1,
        name: 'Classic Manicure',
        description: 'Traditional manicure with nail shaping, cuticle care, and polish application',
        price: 35,
        duration: '30 min',
        icon: '💅',
        features: ['Nail Shaping', 'Cuticle Care', 'Polish Application', 'Hand Massage'],
        category: 'manicure',
        isActive: true
      },
      {
        id: 2,
        name: 'Gel Manicure',
        description: 'Long-lasting gel polish with extended wear',
        price: 45,
        duration: '45 min',
        icon: '✨',
        features: ['Nail Shaping', 'Cuticle Care', 'Gel Polish', 'UV Curing'],
        category: 'manicure',
        isActive: true
      }
    ]);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingService) {
      setServices(services.map(s => s.id === editingService.id ? { ...formData, id: editingService.id } as Service : s));
      setEditingService(null);
    } else {
      const newService = { ...formData, id: Date.now() } as Service;
      setServices([...services, newService]);
    }
    setFormData({ name: '', description: '', price: 0, duration: '', icon: '', features: [], category: '', isActive: true });
    setShowAddForm(false);
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setFormData(service);
    setShowAddForm(true);
  };

  const handleDelete = (id: number) => {
    setServices(services.filter(s => s.id !== id));
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">Services Management</h1>
        <p className="text-slate-600 text-lg">Manage your nail services, pricing, and categories</p>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-2xl">💅</div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-800">All Services</h2>
            <p className="text-slate-500">{services.length} services available</p>
          </div>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddForm(true)}
          className="bg-gradient-to-r from-pink-500 to-rose-600 text-white px-6 py-3 rounded-xl hover:from-pink-600 hover:to-rose-700 transition-all duration-200 font-semibold shadow-lg"
        >
          + Add Service
        </motion.button>
      </div>

      {showAddForm && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-8"
        >
          <h3 className="text-2xl font-semibold text-slate-800 mb-6">
            {editingService ? 'Edit Service' : 'Add New Service'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Service Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-200"
                  placeholder="e.g., Classic Manicure"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Price ($)</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-200"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Duration</label>
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-200"
                  placeholder="e.g., 30 min"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-200"
                  required
                >
                  <option value="">Select category</option>
                  <option value="manicure">Manicure</option>
                  <option value="pedicure">Pedicure</option>
                  <option value="extensions">Extensions</option>
                  <option value="art">Nail Art</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-200"
                rows={3}
                placeholder="Describe the service in detail..."
                required
              />
            </div>
            <div className="flex space-x-4">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-pink-500 to-rose-600 text-white px-8 py-3 rounded-xl hover:from-pink-600 hover:to-rose-700 transition-all duration-200 font-semibold shadow-lg"
              >
                {editingService ? 'Update Service' : 'Add Service'}
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setShowAddForm(false);
                  setEditingService(null);
                  setFormData({ name: '', description: '', price: 0, duration: '', icon: '', features: [], category: '', isActive: true });
                }}
                className="bg-slate-200 text-slate-700 px-8 py-3 rounded-xl hover:bg-slate-300 transition-all duration-200 font-semibold"
              >
                Cancel
              </motion.button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="space-y-4">
        {services.map((service) => (
          <motion.div 
            key={service.id}
            whileHover={{ y: -2 }}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-lg transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{service.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-1">{service.name}</h3>
                  <p className="text-slate-600 mb-2">{service.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-slate-500">
                    <span className="flex items-center space-x-1">
                      <span className="text-green-500">💰</span>
                      <span>${service.price}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <span className="text-blue-500">⏱️</span>
                      <span>{service.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <span className="text-purple-500">🏷️</span>
                      <span className="capitalize">{service.category}</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleEdit(service)}
                  className="text-blue-600 hover:text-blue-800 px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                >
                  ✏️ Edit
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleDelete(service.id)}
                  className="text-red-600 hover:text-red-800 px-4 py-2 rounded-lg hover:bg-red-50 transition-all duration-200 font-medium"
                >
                  🗑️ Delete
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Add-ons Section Component
const AddOnsSection: React.FC = () => {
  const [addOns, setAddOns] = useState<AddOn[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddOn, setEditingAddOn] = useState<AddOn | null>(null);
  const [formData, setFormData] = useState<Partial<AddOn>>({
    name: '',
    price: 0,
    description: '',
    isActive: true
  });

  useEffect(() => {
    // Mock data - replace with actual API call
    setAddOns([
      {
        id: 1,
        name: 'Nail Art Design',
        price: 15,
        description: 'Custom nail art design',
        isActive: true
      },
      {
        id: 2,
        name: 'Gel Top Coat',
        price: 10,
        description: 'Long-lasting gel top coat',
        isActive: true
      }
    ]);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAddOn) {
      setAddOns(addOns.map(a => a.id === editingAddOn.id ? { ...formData, id: editingAddOn.id } as AddOn : a));
      setEditingAddOn(null);
    } else {
      const newAddOn = { ...formData, id: Date.now() } as AddOn;
      setAddOns([...addOns, newAddOn]);
    }
    setFormData({ name: '', price: 0, description: '', isActive: true });
    setShowAddForm(false);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">Add-ons Management</h1>
        <p className="text-slate-600 text-lg">Manage additional services and enhancements</p>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-2xl">✨</div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-800">All Add-ons</h2>
            <p className="text-slate-500">{addOns.length} add-ons available</p>
          </div>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddForm(true)}
          className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-6 py-3 rounded-xl hover:from-purple-600 hover:to-violet-700 transition-all duration-200 font-semibold shadow-lg"
        >
          + Add Add-on
        </motion.button>
      </div>

      {showAddForm && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 mb-8"
        >
          <h3 className="text-2xl font-semibold text-slate-800 mb-6">
            {editingAddOn ? 'Edit Add-on' : 'Add New Add-on'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Add-on Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-200"
                  placeholder="e.g., Nail Art Design"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Price ($)</label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-200"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-200"
                rows={3}
                placeholder="Describe the add-on..."
                required
              />
            </div>
            <div className="flex space-x-4">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-8 py-3 rounded-xl hover:from-purple-600 hover:to-violet-700 transition-all duration-200 font-semibold shadow-lg"
              >
                {editingAddOn ? 'Update Add-on' : 'Add Add-on'}
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setShowAddForm(false);
                  setEditingAddOn(null);
                  setFormData({ name: '', price: 0, description: '', isActive: true });
                }}
                className="bg-slate-200 text-slate-700 px-8 py-3 rounded-xl hover:bg-slate-300 transition-all duration-200 font-semibold"
              >
                Cancel
              </motion.button>
            </div>
          </form>
        </motion.div>
      )}

      <div className="space-y-4">
        {addOns.map((addOn) => (
          <motion.div 
            key={addOn.id}
            whileHover={{ y: -2 }}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 hover:shadow-lg transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-3xl">✨</div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-1">{addOn.name}</h3>
                  <p className="text-slate-600 mb-2">{addOn.description}</p>
                  <div className="flex items-center space-x-2 text-sm text-slate-500">
                    <span className="flex items-center space-x-1">
                      <span className="text-green-500">💰</span>
                      <span>${addOn.price}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <span className="text-green-500">✅</span>
                      <span>Active</span>
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-blue-600 hover:text-blue-800 px-4 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200 font-medium"
                >
                  ✏️ Edit
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-red-600 hover:text-red-800 px-4 py-2 rounded-lg hover:bg-red-50 transition-all duration-200 font-medium"
                >
                  🗑️ Delete
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Team Section Component
const TeamSection: React.FC = () => (
  <div>
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-slate-800 mb-2">Team Management</h1>
      <p className="text-slate-600 text-lg">Manage your team members and staff</p>
    </div>
    
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-4">
        <div className="text-2xl">👥</div>
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">Team Members</h2>
          <p className="text-slate-500">8 team members</p>
        </div>
      </div>
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 font-semibold shadow-lg"
      >
        + Add Member
      </motion.button>
    </div>
    
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <div className="text-center">
        <div className="text-6xl mb-4">👥</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">Team Management</h3>
        <p className="text-slate-600">Team management interface will be implemented here</p>
      </div>
    </div>
  </div>
);

// Contact Section Component
const ContactSection: React.FC = () => (
  <div>
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-slate-800 mb-2">Contact Information</h1>
      <p className="text-slate-600 text-lg">Manage your business contact details</p>
    </div>
    
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-4">
        <div className="text-2xl">📞</div>
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">Contact Details</h2>
          <p className="text-slate-500">Business information</p>
        </div>
      </div>
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3 rounded-xl hover:from-amber-600 hover:to-orange-700 transition-all duration-200 font-semibold shadow-lg"
      >
        + Add Contact
      </motion.button>
    </div>
    
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <div className="text-center">
        <div className="text-6xl mb-4">📞</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">Contact Information</h3>
        <p className="text-slate-600">Contact information management interface will be implemented here</p>
      </div>
    </div>
  </div>
);

// Social Section Component
const SocialSection: React.FC = () => (
  <div>
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-slate-800 mb-2">Social Media Links</h1>
      <p className="text-slate-600 text-lg">Manage your social media presence</p>
    </div>
    
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-4">
        <div className="text-2xl">🔗</div>
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">Social Links</h2>
          <p className="text-slate-500">Online presence</p>
        </div>
      </div>
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all duration-200 font-semibold shadow-lg"
      >
        + Add Link
      </motion.button>
    </div>
    
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <div className="text-center">
        <div className="text-6xl mb-4">🔗</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">Social Media Links</h3>
        <p className="text-slate-600">Social media links management interface will be implemented here</p>
      </div>
    </div>
  </div>
);

// Schedule Section Component
const ScheduleSection: React.FC = () => (
  <div>
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-slate-800 mb-2">Schedule Management</h1>
      <p className="text-slate-600 text-lg">Manage your business hours and time slots</p>
    </div>
    
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-4">
        <div className="text-2xl">📅</div>
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">Business Hours</h2>
          <p className="text-slate-500">48 time slots available</p>
        </div>
      </div>
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-r from-lime-500 to-green-600 text-white px-6 py-3 rounded-xl hover:from-lime-600 hover:to-green-700 transition-all duration-200 font-semibold shadow-lg"
      >
        + Add Time Slot
      </motion.button>
    </div>
    
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <div className="text-center">
        <div className="text-6xl mb-4">📅</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">Schedule Management</h3>
        <p className="text-slate-600">Schedule management interface will be implemented here</p>
      </div>
    </div>
  </div>
);

// Settings Section Component
const SettingsSection: React.FC = () => (
  <div>
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-slate-800 mb-2">System Settings</h1>
      <p className="text-slate-600 text-lg">Configure your system and API settings</p>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
      >
        <div className="text-4xl mb-4">🔧</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-3">API Configuration</h3>
        <p className="text-slate-600 mb-4">Configure API endpoints, authentication, and other system settings.</p>
        <button className="bg-gradient-to-r from-slate-500 to-gray-600 text-white px-4 py-2 rounded-lg hover:from-slate-600 hover:to-gray-700 transition-all duration-200">
          Configure
        </button>
      </motion.div>
      
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
      >
        <div className="text-4xl mb-4">🗄️</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-3">Database Settings</h3>
        <p className="text-slate-600 mb-4">Database connection and configuration settings.</p>
        <button className="bg-gradient-to-r from-slate-500 to-gray-600 text-white px-4 py-2 rounded-lg hover:from-slate-600 hover:to-gray-700 transition-all duration-200">
          Configure
        </button>
      </motion.div>
      
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
      >
        <div className="text-4xl mb-4">📧</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-3">Email Configuration</h3>
        <p className="text-slate-600 mb-4">Email service configuration for notifications and contact forms.</p>
        <button className="bg-gradient-to-r from-slate-500 to-gray-600 text-white px-4 py-2 rounded-lg hover:from-slate-600 hover:to-gray-700 transition-all duration-200">
          Configure
        </button>
      </motion.div>
      
      <motion.div 
        whileHover={{ y: -5 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
      >
        <div className="text-4xl mb-4">🔒</div>
        <h3 className="text-xl font-semibold text-slate-800 mb-3">Security Settings</h3>
        <p className="text-slate-600 mb-4">Security and authentication settings for your admin panel.</p>
        <button className="bg-gradient-to-r from-slate-500 to-gray-600 text-white px-4 py-2 rounded-lg hover:from-slate-600 hover:to-gray-700 transition-all duration-200">
          Configure
        </button>
      </motion.div>
    </div>
  </div>
);

export default Admin;
