// API Base URL - replace with your actual API endpoint
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://api.cursornails.com';

// Types for our data structures
export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: string;
  icon: string;
  features: string[];
  category: string;
  isActive: boolean;
}

export interface AddOn {
  id: number;
  name: string;
  price: number;
  description: string;
  isActive: boolean;
}

export interface TeamMember {
  id: number;
  name: string;
  position: string;
  experience: string;
  specialties: string[];
  image: string;
  bio: string;
  certifications: string[];
  isActive: boolean;
  workingHours: string[];
}

export interface ContactInfo {
  id: number;
  type: 'address' | 'phone' | 'email';
  icon: string;
  title: string;
  details: string[];
  isActive: boolean;
}

export interface SocialLink {
  id: number;
  name: string;
  icon: string;
  url: string;
  color: string;
  isActive: boolean;
}

export interface TimeSlot {
  id: string;
  time: string;
  isAvailable: boolean;
}

export interface WorkingHours {
  day: string;
  open: string;
  close: string;
  isOpen: boolean;
}

// Generic API error handler
const handleApiError = (error: any) => {
  console.error('API Error:', error);
  throw new Error(error.message || 'An error occurred while fetching data');
};

// Generic fetch wrapper with error handling
const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    handleApiError(error);
  }
};

// Services API
export const servicesApi = {
  // Get all services
  getAll: async (): Promise<Service[]> => {
    try {
      return await apiFetch('/services');
    } catch (error) {
      // Fallback to mock data if API fails
      console.warn('API failed, using fallback data');
      return getMockServices();
    }
  },

  // Get service by ID
  getById: async (id: number): Promise<Service> => {
    try {
      return await apiFetch(`/services/${id}`);
    } catch (error) {
      const services = getMockServices();
      const service = services.find(s => s.id === id);
      if (!service) throw new Error('Service not found');
      return service;
    }
  },

  // Get add-ons
  getAddOns: async (): Promise<AddOn[]> => {
    try {
      return await apiFetch('/services/addons');
    } catch (error) {
      return getMockAddOns();
    }
  }
};

// Team API
export const teamApi = {
  // Get all team members
  getAll: async (): Promise<TeamMember[]> => {
    try {
      return await apiFetch('/team');
    } catch (error) {
      return getMockTeamMembers();
    }
  },

  // Get team member by ID
  getById: async (id: number): Promise<TeamMember> => {
    try {
      return await apiFetch(`/team/${id}`);
    } catch (error) {
      const members = getMockTeamMembers();
      const member = members.find(m => m.id === id);
      if (!member) throw new Error('Team member not found');
      return member;
    }
  }
};

// Contact API
export const contactApi = {
  // Get contact information
  getInfo: async (): Promise<ContactInfo[]> => {
    try {
      return await apiFetch('/contact/info');
    } catch (error) {
      return getMockContactInfo();
    }
  },

  // Get social links
  getSocialLinks: async (): Promise<SocialLink[]> => {
    try {
      return await apiFetch('/contact/social');
    } catch (error) {
      return getMockSocialLinks();
    }
  },

  // Submit contact form
  submitForm: async (formData: any): Promise<{ success: boolean; message: string }> => {
    try {
      return await apiFetch('/contact/submit', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
    } catch (error) {
      // Simulate successful submission for demo
      return { success: true, message: 'Message sent successfully!' };
    }
  }
};

// Reservation API
export const reservationApi = {
  // Get available time slots for a date
  getTimeSlots: async (date: string): Promise<TimeSlot[]> => {
    try {
      return await apiFetch(`/reservations/timeslots?date=${date}`);
    } catch (error) {
      return getMockTimeSlots();
    }
  },

  // Get working hours
  getWorkingHours: async (): Promise<WorkingHours[]> => {
    try {
      return await apiFetch('/reservations/working-hours');
    } catch (error) {
      return getMockWorkingHours();
    }
  },

  // Submit reservation
  submitReservation: async (reservationData: any): Promise<{ success: boolean; message: string; reservationId?: string }> => {
    try {
      return await apiFetch('/reservations', {
        method: 'POST',
        body: JSON.stringify(reservationData),
      });
    } catch (error) {
      // Simulate successful submission for demo
      return { 
        success: true, 
        message: 'Reservation submitted successfully!',
        reservationId: `RES-${Date.now()}`
      };
    }
  }
};

// Mock data fallbacks (remove these when you have a real API)
const getMockServices = (): Service[] => [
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
    description: 'Long-lasting gel polish with extended durability',
    price: 45,
    duration: '45 min',
    icon: '✨',
    features: ['Nail Shaping', 'Cuticle Care', 'Gel Polish', 'Hand Massage', 'Lasts 2-3 Weeks'],
    category: 'manicure',
    isActive: true
  },
  {
    id: 3,
    name: 'Acrylic Extensions',
    description: 'Professional acrylic nail extensions with custom design',
    price: 65,
    duration: '90 min',
    icon: '💎',
    features: ['Acrylic Extensions', 'Nail Shaping', 'Design Work', 'Polish Application'],
    category: 'extensions',
    isActive: true
  },
  {
    id: 4,
    name: 'Classic Pedicure',
    description: 'Relaxing foot care with nail shaping and polish',
    price: 45,
    duration: '45 min',
    icon: '🦶',
    features: ['Foot Soak', 'Nail Shaping', 'Cuticle Care', 'Polish Application', 'Foot Massage'],
    category: 'pedicure',
    isActive: true
  },
  {
    id: 5,
    name: 'Gel Pedicure',
    description: 'Long-lasting gel pedicure with extended durability',
    price: 55,
    duration: '60 min',
    icon: '🌟',
    features: ['Foot Soak', 'Nail Shaping', 'Cuticle Care', 'Gel Polish', 'Foot Massage', 'Lasts 3-4 Weeks'],
    category: 'pedicure',
    isActive: true
  },
  {
    id: 6,
    name: 'Nail Art',
    description: 'Custom nail art designs and decorations',
    price: 15,
    duration: '15 min',
    icon: '🎨',
    features: ['Custom Design', 'Hand-Painted Art', 'Stickers & Decals', '3D Elements'],
    category: 'art',
    isActive: true
  }
];

const getMockAddOns = (): AddOn[] => [
  { id: 1, name: 'Nail Repair', price: 10, description: 'Fix broken or damaged nails', isActive: true },
  { id: 2, name: 'Cuticle Oil', price: 8, description: 'Nourishing cuticle treatment', isActive: true },
  { id: 3, name: 'Hand & Foot Mask', price: 12, description: 'Deep moisturizing treatment', isActive: true },
  { id: 4, name: 'Extra Long', price: 15, description: 'Additional length for extensions', isActive: true },
  { id: 5, name: 'Rush Service', price: 20, description: 'Priority booking and faster service', isActive: true }
];

const getMockTeamMembers = (): TeamMember[] => [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "Lead Nail Artist & Owner",
    experience: "8+ years",
    specialties: ["Nail Art Design", "Acrylic Extensions", "Gel Applications"],
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
    bio: "Sarah founded Cursor Nails with a vision to create a luxury nail salon that combines artistic excellence with exceptional customer service.",
    certifications: ["Licensed Nail Technician", "Advanced Nail Art Certification", "Gel Polish Specialist"],
    isActive: true,
    workingHours: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  },
  {
    id: 2,
    name: "Emily Chen",
    position: "Senior Nail Artist",
    experience: "6+ years",
    specialties: ["Gel Manicures", "Pedicures", "Nail Art"],
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
    bio: "Emily specializes in creating stunning gel manicures and pedicures. Her attention to detail and gentle touch make her a favorite among clients.",
    certifications: ["Licensed Nail Technician", "Gel Polish Specialist", "Pedicure Specialist"],
    isActive: true,
    workingHours: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    position: "Nail Art Specialist",
    experience: "5+ years",
    specialties: ["Custom Nail Art", "3D Designs", "Hand-Painted Art"],
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
    bio: "Maria is our creative genius, specializing in custom nail art and 3D designs. Her artistic background brings a unique perspective to every nail design.",
    certifications: ["Licensed Nail Technician", "Advanced Nail Art", "3D Nail Design"],
    isActive: true,
    workingHours: ["Wednesday", "Thursday", "Friday", "Saturday"]
  },
  {
    id: 4,
    name: "Jessica Kim",
    position: "Junior Nail Artist",
    experience: "3+ years",
    specialties: ["Classic Manicures", "Basic Nail Art", "Customer Service"],
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
    bio: "Jessica brings fresh energy and enthusiasm to our team. She excels in classic manicures and is rapidly developing her skills in nail art design.",
    certifications: ["Licensed Nail Technician", "Basic Nail Art"],
    isActive: true,
    workingHours: ["Tuesday", "Wednesday", "Thursday", "Friday"]
  }
];

const getMockContactInfo = (): ContactInfo[] => [
  {
    id: 1,
    type: 'address',
    icon: '📍',
    title: 'Visit Us',
    details: ['123 Nail Art Street', 'Beauty District', 'New York, NY 10001'],
    isActive: true
  },
  {
    id: 2,
    type: 'phone',
    icon: '📞',
    title: 'Call Us',
    details: ['+1 (555) 123-4567', '+1 (555) 987-6543 (Booking)', 'Mon-Sun: 9:00 AM - 6:00 PM'],
    isActive: true
  },
  {
    id: 3,
    type: 'email',
    icon: '✉️',
    title: 'Email Us',
    details: ['info@cursornails.com', 'booking@cursornails.com', 'support@cursornails.com'],
    isActive: true
  }
];

const getMockSocialLinks = (): SocialLink[] => [
  { id: 1, name: 'Instagram', icon: '📷', url: 'https://instagram.com/cursornails', color: '#E4405F', isActive: true },
  { id: 2, name: 'Facebook', icon: '📘', url: 'https://facebook.com/cursornails', color: '#1877F2', isActive: true },
  { id: 3, name: 'TikTok', icon: '🎵', url: 'https://tiktok.com/@cursornails', color: '#000000', isActive: true },
  { id: 4, name: 'Pinterest', icon: '📌', url: 'https://pinterest.com/cursornails', color: '#BD081C', isActive: true },
  { id: 5, name: 'YouTube', icon: '📺', url: 'https://youtube.com/cursornails', color: '#FF0000', isActive: true }
];

const getMockTimeSlots = (): TimeSlot[] => [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
].map((time, index) => ({
  id: `slot-${index}`,
  time,
  isAvailable: Math.random() > 0.3 // 70% chance of being available
}));

const getMockWorkingHours = (): WorkingHours[] => [
  { day: 'Monday', open: 'Closed', close: 'Closed', isOpen: false },
  { day: 'Tuesday', open: '9:00 AM', close: '6:00 PM', isOpen: true },
  { day: 'Wednesday', open: '9:00 AM', close: '6:00 PM', isOpen: true },
  { day: 'Thursday', open: '9:00 AM', close: '6:00 PM', isOpen: true },
  { day: 'Friday', open: '9:00 AM', close: '6:00 PM', isOpen: true },
  { day: 'Saturday', open: '9:00 AM', close: '6:00 PM', isOpen: true },
  { day: 'Sunday', open: '10:00 AM', close: '4:00 PM', isOpen: true }
];
