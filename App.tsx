import React, { useState, useEffect, useMemo } from 'react';
import {
  Heart,
  Droplet,
  UserCheck,
  Activity,
  AlertTriangle,
  Plus,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  ShieldAlert,
  Clock,
  MapPin,
  Phone,
  User,
  Settings,
  Bell,
  LogOut,
  Database,
  Calendar,
  Check,
  ChevronRight,
  RefreshCw,
  Sliders,
  Sparkles,
  Zap,
  Info,
  Building,
  FileText,
  Lock,
  Mail,
  ShieldCheck,
  Award
} from 'lucide-react';

// ==========================================
// CONSTANTS & BLOOD COMPATIBILITY MATRIX
// ==========================================
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Recipients -> Donors compatibility map
const COMPATIBILITY_MAP = {
  'A+': ['A+', 'A-', 'O+', 'O-'],
  'A-': ['A-', 'O-'],
  'B+': ['B+', 'B-', 'O+', 'O-'],
  'B-': ['B-', 'O-'],
  'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  'AB-': ['A-', 'B-', 'AB-', 'O-'],
  'O+': ['O+', 'O-'],
  'O-': ['O-']
};

// Initial Mock Data
const INITIAL_USERS = [
  { id: 'u1', name: 'Dr. Sarah Jenkins', email: 'admin@lifelink.org', role: 'admin', phone: '+1 555-0192', city: 'Metro City' },
  { id: 'u2', name: 'Alexander Wright', email: 'alex@example.com', role: 'donor', phone: '+1 555-0144', city: 'Metro City' },
  { id: 'u3', name: 'Elena Rostova', email: 'elena@example.com', role: 'donor', phone: '+1 555-0188', city: 'Springfield' },
  { id: 'u4', name: 'Michael Chen', email: 'michael@example.com', role: 'recipient', phone: '+1 555-0177', city: 'Metro City' },
  { id: 'u5', name: 'Samantha Carter', email: 'sam@example.com', role: 'donor', phone: '+1 555-0122', city: 'Metro City' }
];

const INITIAL_DONORS = [
  {
    id: 'd1',
    userId: 'u2',
    name: 'Alexander Wright',
    bloodGroup: 'O-',
    age: 29,
    gender: 'Male',
    city: 'Metro City',
    state: 'State Central',
    phone: '+1 555-0144',
    isAvailable: true,
    isVerified: true,
    lastDonationDate: '2024-01-15',
    totalDonations: 6,
    rating: 4.9
  },
  {
    id: 'd2',
    userId: 'u3',
    name: 'Elena Rostova',
    bloodGroup: 'A+',
    age: 34,
    gender: 'Female',
    city: 'Springfield',
    state: 'State East',
    phone: '+1 555-0188',
    isAvailable: true,
    isVerified: true,
    lastDonationDate: '2023-11-20',
    totalDonations: 4,
    rating: 4.8
  },
  {
    id: 'd3',
    userId: 'u5',
    name: 'Samantha Carter',
    bloodGroup: 'B+',
    age: 26,
    gender: 'Female',
    city: 'Metro City',
    state: 'State Central',
    phone: '+1 555-0122',
    isAvailable: true,
    isVerified: false,
    lastDonationDate: '2024-03-01',
    totalDonations: 2,
    rating: 4.7
  }
];

const INITIAL_REQUESTS = [
  {
    id: 'req-101',
    patientName: 'David Miller',
    recipientId: 'u4',
    bloodGroup: 'A+',
    units: 2,
    hospitalName: 'St. Jude Memorial Hospital',
    hospitalAddress: '742 Evergreen Terrace, Bay District',
    city: 'Metro City',
    requiredDate: '2024-05-20',
    requiredTime: '14:00',
    emergencyLevel: 'Critical',
    contactNumber: '+1 555-0177',
    additionalInfo: 'Emergency surgery scheduled. Urgent requirement.',
    status: 'Pending',
    createdAt: '2024-05-18 09:30 AM',
    assignedDonorId: null
  },
  {
    id: 'req-102',
    patientName: 'Grace Hopper',
    recipientId: 'u4',
    bloodGroup: 'O-',
    units: 1,
    hospitalName: 'City General Hospital',
    hospitalAddress: '100 Medical Center Blvd',
    city: 'Metro City',
    requiredDate: '2024-05-22',
    requiredTime: '10:00',
    emergencyLevel: 'Urgent',
    contactNumber: '+1 555-0177',
    additionalInfo: 'Patient undergoing chemotherapy transfusion.',
    status: 'Accepted',
    createdAt: '2024-05-17 14:15 PM',
    assignedDonorId: 'd1'
  }
];

const INITIAL_INVENTORY = [
  { id: 'inv-1', bloodGroup: 'A+', units: 14, bankName: 'Metro Central Blood Bank', city: 'Metro City', expiryDate: '2024-06-15', status: 'Optimal' },
  { id: 'inv-2', bloodGroup: 'A-', units: 4, bankName: 'Metro Central Blood Bank', city: 'Metro City', expiryDate: '2024-05-30', status: 'Low' },
  { id: 'inv-3', bloodGroup: 'B+', units: 18, bankName: 'Metro Central Blood Bank', city: 'Metro City', expiryDate: '2024-06-20', status: 'Optimal' },
  { id: 'inv-4', bloodGroup: 'B-', units: 3, bankName: 'St. Jude Regional Storage', city: 'Springfield', expiryDate: '2024-05-25', status: 'Low' },
  { id: 'inv-5', bloodGroup: 'AB+', units: 8, bankName: 'Metro Central Blood Bank', city: 'Metro City', expiryDate: '2024-06-10', status: 'Optimal' },
  { id: 'inv-6', bloodGroup: 'AB-', units: 2, bankName: 'St. Jude Regional Storage', city: 'Springfield', expiryDate: '2024-05-22', status: 'Critical' },
  { id: 'inv-7', bloodGroup: 'O+', units: 25, bankName: 'Metro Central Blood Bank', city: 'Metro City', expiryDate: '2024-06-28', status: 'Optimal' },
  { id: 'inv-8', bloodGroup: 'O-', units: 3, bankName: 'Metro Central Blood Bank', city: 'Metro City', expiryDate: '2024-05-24', status: 'Low' }
];

const INITIAL_DONATION_HISTORY = [
  { id: 'dh-1', donorId: 'd1', donorName: 'Alexander Wright', recipientName: 'Grace Hopper', bloodGroup: 'O-', units: 1, date: '2024-02-10', hospital: 'City General Hospital', status: 'Completed' },
  { id: 'dh-2', donorId: 'd2', donorName: 'Elena Rostova', recipientName: 'Robert Langdon', bloodGroup: 'A+', units: 1, date: '2023-11-20', hospital: 'Springfield Community Health', status: 'Completed' }
];

const INITIAL_NOTIFICATIONS = [
  { id: 'n1', title: 'Emergency Alert', message: 'Critical request for O- blood at City General Hospital.', time: '10 mins ago', type: 'urgent', read: false },
  { id: 'n2', title: 'Donation Accepted', message: 'Donor Alexander Wright accepted request #req-102.', time: '1 hour ago', type: 'info', read: false },
  { id: 'n3', title: 'Low Inventory Warning', message: 'AB- stock is below critical threshold (2 units).', time: '3 hours ago', type: 'warning', read: true }
];

// SQL Schema Reference for Admin modal
const DATABASE_SCHEMA_SQL = `-- LifeLink Database Schema Architecture (PostgreSQL / Supabase RLS)

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  role VARCHAR(20) CHECK (role IN ('donor', 'recipient', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE donor_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  blood_group VARCHAR(5) NOT NULL,
  age INT NOT NULL,
  gender VARCHAR(10),
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  is_available BOOLEAN DEFAULT true,
  is_verified BOOLEAN DEFAULT false,
  last_donation_date DATE,
  total_donations INT DEFAULT 0
);

CREATE TABLE blood_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_id UUID REFERENCES users(id),
  patient_name TEXT NOT NULL,
  blood_group VARCHAR(5) NOT NULL,
  units INT DEFAULT 1,
  hospital_name TEXT NOT NULL,
  hospital_address TEXT NOT NULL,
  city TEXT NOT NULL,
  required_date DATE NOT NULL,
  emergency_level VARCHAR(20) CHECK (emergency_level IN ('Normal', 'Urgent', 'Critical')),
  status VARCHAR(20) DEFAULT 'Pending',
  assigned_donor_id UUID REFERENCES donor_profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE blood_inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  blood_group VARCHAR(5) NOT NULL,
  units INT DEFAULT 0,
  bank_name TEXT NOT NULL,
  city TEXT NOT NULL,
  expiry_date DATE NOT NULL
);`;

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function App() {
  // Navigation & User Context state
  const [activeTab, setActiveTab] = useState('home'); // home, find-blood, donor-dash, recipient-dash, admin-dash
  const [currentUser, setCurrentUser] = useState(null); // null = visitor
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // login | register
  const [authRole, setAuthRole] = useState('donor');
  
  // App Domain State
  const [donors, setDonors] = useState(INITIAL_DONORS);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [donationHistory, setDonationHistory] = useState(INITIAL_DONATION_HISTORY);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  
  // UI States
  const [toasts, setToasts] = useState([]);
  const [sqlModalOpen, setSqlModalOpen] = useState(false);
  const [createRequestModalOpen, setCreateRequestModalOpen] = useState(false);
  
  // Auth Form State & OTP
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    age: 25,
    gender: 'Male',
    city: 'Metro City',
    state: 'State Central',
    bloodGroup: 'O+'
  });
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState(['', '', '', '']);

  // Helper: Trigger Toast Alert
  const showToast = (title, message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  // Switch Quick Login Demo Helper
  const handleDemoSwitch = (role) => {
    if (role === 'visitor') {
      setCurrentUser(null);
      setActiveTab('home');
      showToast('Session Updated', 'Browsing as Guest Visitor');
      return;
    }
    const foundUser = INITIAL_USERS.find((u) => u.role === role);
    if (foundUser) {
      setCurrentUser(foundUser);
      if (role === 'donor') setActiveTab('donor-dash');
      else if (role === 'recipient') setActiveTab('recipient-dash');
      else if (role === 'admin') setActiveTab('admin-dash');
      showToast('Logged In', `Switched role to ${role.toUpperCase()} (${foundUser.name})`, 'success');
    }
  };

  // Toggle Donor Availability
  const toggleDonorAvailability = () => {
    if (!currentUser || currentUser.role !== 'donor') return;
    setDonors((prev) =>
      prev.map((d) => {
        if (d.userId === currentUser.id) {
          const newStatus = !d.isAvailable;
          showToast(
            'Availability Updated',
            `Status changed to ${newStatus ? 'AVAILABLE' : 'UNAVAILABLE'}`,
            newStatus ? 'success' : 'warning'
          );
          return { ...d, isAvailable: newStatus };
        }
        return d;
      })
    );
  };

  // Current Donor Record (if logged in as donor)
  const currentDonorProfile = useMemo(() => {
    if (!currentUser || currentUser.role !== 'donor') return null;
    return donors.find((d) => d.userId === currentUser.id) || donors[0];
  }, [currentUser, donors]);

  // Auth Handler
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (authMode === 'login') {
      // Find matching demo user or default
      const user = INITIAL_USERS.find((u) => u.email.toLowerCase() === authForm.email.toLowerCase()) || {
        id: 'u-new',
        name: authForm.email.split('@')[0] || 'Authenticated User',
        email: authForm.email,
        role: authRole,
        city: 'Metro City'
      };
      setCurrentUser(user);
      setAuthModalOpen(false);
      showToast('Welcome Back!', `Signed in as ${user.name}`, 'success');
      if (user.role === 'donor') setActiveTab('donor-dash');
      else if (user.role === 'recipient') setActiveTab('recipient-dash');
      else if (user.role === 'admin') setActiveTab('admin-dash');
    } else {
      // Register Flow -> Move to OTP Step
      if (authForm.password !== authForm.confirmPassword) {
        showToast('Error', 'Passwords do not match', 'urgent');
        return;
      }
      setOtpStep(true);
    }
  };

  const handleVerifyOtp = () => {
    const code = otpCode.join('');
    if (code.length < 4) {
      showToast('Verification Required', 'Please enter complete 4-digit demo OTP', 'warning');
      return;
    }
    // Create new user profile
    const newUserId = `u-${Date.now()}`;
    const newUser = {
      id: newUserId,
      name: authForm.name || 'New Member',
      email: authForm.email,
      phone: authForm.phone,
      role: authRole,
      city: authForm.city
    };

    if (authRole === 'donor') {
      const newDonor = {
        id: `d-${Date.now()}`,
        userId: newUserId,
        name: authForm.name,
        bloodGroup: authForm.bloodGroup,
        age: Number(authForm.age) || 25,
        gender: authForm.gender,
        city: authForm.city,
        state: authForm.state,
        phone: authForm.phone,
        isAvailable: true,
        isVerified: false,
        lastDonationDate: 'Never',
        totalDonations: 0,
        rating: 5.0
      };
      setDonors((prev) => [newDonor, ...prev]);
    }

    setCurrentUser(newUser);
    setOtpStep(false);
    setAuthModalOpen(false);
    showToast('Registration Complete', 'Account verified successfully!', 'success');
    if (authRole === 'donor') setActiveTab('donor-dash');
    else setActiveTab('recipient-dash');
  };

  // Donor Accepts Request
  const handleAcceptRequest = (reqId) => {
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id === reqId) {
          return { ...r, status: 'Accepted', assignedDonorId: currentDonorProfile?.id || 'd1' };
        }
        return r;
      })
    );
    showToast('Request Accepted', 'The requester has been notified with your contact details.', 'success');
    
    // Add Notification
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: 'Request Accepted',
        message: `${currentDonorProfile?.name || 'A donor'} accepted blood request #${reqId}.`,
        time: 'Just now',
        type: 'info',
        read: false
      },
      ...prev
    ]);
  };

  // Create Blood Request
  const handleCreateRequest = (newReq) => {
    const created = {
      id: `req-${Math.floor(100 + Math.random() * 900)}`,
      recipientId: currentUser?.id || 'u4',
      status: 'Pending',
      createdAt: 'Just now',
      assignedDonorId: null,
      ...newReq
    };
    setRequests((prev) => [created, ...prev]);
    setCreateRequestModalOpen(false);
    showToast('Request Broadcasted', 'Smart Matching engine is locating compatible donors nearby.', 'success');

    // Notify Admin / System
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `${created.emergencyLevel} Blood Request`,
        message: `${created.units} Unit(s) of ${created.bloodGroup} needed at ${created.hospitalName}.`,
        time: 'Just now',
        type: created.emergencyLevel === 'Critical' ? 'urgent' : 'warning',
        read: false
      },
      ...prev
    ]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col selection:bg-rose-500 selection:text-white">
      {/* Dynamic Toast Layer */}
      <div className="fixed top-20 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start p-4 rounded-xl shadow-xl border backdrop-blur-md transition-all duration-300 animate-slide-in ${
              toast.type === 'urgent'
                ? 'bg-rose-950/90 border-rose-700 text-rose-100'
                : toast.type === 'success'
                ? 'bg-emerald-900/90 border-emerald-600 text-emerald-100'
                : toast.type === 'warning'
                ? 'bg-amber-900/90 border-amber-600 text-amber-100'
                : 'bg-slate-900/90 border-slate-700 text-slate-100'
            }`}
          >
            {toast.type === 'urgent' ? (
              <AlertTriangle className="w-5 h-5 text-rose-400 mr-3 shrink-0 mt-0.5 animate-pulse" />
            ) : toast.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-emerald-400 mr-3 shrink-0 mt-0.5" />
            ) : (
              <Info className="w-5 h-5 text-sky-400 mr-3 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <h4 className="font-semibold text-sm leading-tight">{toast.title}</h4>
              <p className="text-xs text-slate-300 mt-1">{toast.message}</p>
            </div>
          </div>
        ))}
      </div>

      {/* TOP DEMO SWITCHER & PERSISTENCE BAR */}
      <div className="bg-slate-900 text-slate-300 text-xs px-4 py-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded bg-rose-950 text-rose-400 font-mono text-[10px] uppercase font-bold border border-rose-800">
            Demo Mode Active
          </span>
          <span className="text-slate-400 hidden sm:inline">Quickly simulate system roles:</span>
        </div>
        <div className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={() => handleDemoSwitch('visitor')}
            className={`px-2.5 py-1 rounded-lg transition text-xs font-medium ${
              !currentUser ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Visitor
          </button>
          <button
            onClick={() => handleDemoSwitch('donor')}
            className={`px-2.5 py-1 rounded-lg transition text-xs font-medium ${
              currentUser?.role === 'donor' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Donor (Alex)
          </button>
          <button
            onClick={() => handleDemoSwitch('recipient')}
            className={`px-2.5 py-1 rounded-lg transition text-xs font-medium ${
              currentUser?.role === 'recipient' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Recipient (Michael)
          </button>
          <button
            onClick={() => handleDemoSwitch('admin')}
            className={`px-2.5 py-1 rounded-lg transition text-xs font-medium ${
              currentUser?.role === 'admin' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Admin Dashboard
          </button>
        </div>
      </div>

      {/* HEADER / NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-red-700 flex items-center justify-center shadow-lg shadow-rose-500/20 group-hover:scale-105 transition-transform">
              <Droplet className="w-6 h-6 text-white fill-white" />
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                LifeLink
              </span>
              <span className="hidden md:inline-block ml-2 text-[10px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
                SMART BLOOD NETWORK
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'home' ? 'text-rose-600 bg-rose-50' : 'text-slate-600 hover:text-rose-600 hover:bg-slate-50'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('find-blood')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'find-blood' ? 'text-rose-600 bg-rose-50' : 'text-slate-600 hover:text-rose-600 hover:bg-slate-50'
              }`}
            >
              Find Donors & Banks
            </button>

            {currentUser?.role === 'donor' && (
              <button
                onClick={() => setActiveTab('donor-dash')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                  activeTab === 'donor-dash' ? 'text-rose-600 bg-rose-50 font-semibold' : 'text-slate-600 hover:text-rose-600'
                }`}
              >
                <Activity className="w-4 h-4 text-rose-500" />
                <span>Donor Hub</span>
              </button>
            )}

            {currentUser?.role === 'recipient' && (
              <button
                onClick={() => setActiveTab('recipient-dash')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                  activeTab === 'recipient-dash' ? 'text-rose-600 bg-rose-50 font-semibold' : 'text-slate-600 hover:text-rose-600'
                }`}
              >
                <Heart className="w-4 h-4 text-rose-500" />
                <span>Recipient Hub</span>
              </button>
            )}

            {currentUser?.role === 'admin' && (
              <button
                onClick={() => setActiveTab('admin-dash')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition flex items-center space-x-1.5 ${
                  activeTab === 'admin-dash' ? 'text-rose-600 bg-rose-50 font-semibold' : 'text-slate-600 hover:text-rose-600'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-rose-500" />
                <span>Admin Console</span>
              </button>
            )}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-3">
            {currentUser ? (
              <div className="flex items-center space-x-3">
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-semibold text-slate-800">{currentUser.name}</div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-rose-600">{currentUser.role}</div>
                </div>
                <button
                  onClick={() => {
                    setCurrentUser(null);
                    setActiveTab('home');
                    showToast('Logged Out', 'Successfully signed out.');
                  }}
                  className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setAuthMode('login');
                    setAuthModalOpen(true);
                  }}
                  className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-rose-600 transition"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setAuthMode('register');
                    setAuthModalOpen(true);
                  }}
                  className="px-4 py-2 text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-lg shadow-rose-600/25 transition"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* MAIN VIEWPORT BODY */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            donors={donors}
            requests={requests}
            inventory={inventory}
            onFindBloodClick={() => setActiveTab('find-blood')}
            onBecomeDonorClick={() => {
              if (currentUser?.role === 'donor') setActiveTab('donor-dash');
              else {
                setAuthRole('donor');
                setAuthMode('register');
                setAuthModalOpen(true);
              }
            }}
          />
        )}

        {activeTab === 'find-blood' && (
          <FindBloodView
            donors={donors}
            inventory={inventory}
            onRequestClick={() => {
              if (!currentUser) {
                setAuthMode('login');
                setAuthModalOpen(true);
                showToast('Authentication Required', 'Please sign in to post a blood request', 'warning');
              } else {
                setActiveTab('recipient-dash');
                setCreateRequestModalOpen(true);
              }
            }}
          />
        )}

        {activeTab === 'donor-dash' && (
          <DonorDashboardView
            currentUser={currentUser}
            donorProfile={currentDonorProfile}
            onToggleAvailability={toggleDonorAvailability}
            requests={requests}
            donationHistory={donationHistory}
            onAcceptRequest={handleAcceptRequest}
          />
        )}

        {activeTab === 'recipient-dash' && (
          <RecipientDashboardView
            currentUser={currentUser}
            requests={requests}
            donors={donors}
            inventory={inventory}
            createModalOpen={createRequestModalOpen}
            setCreateModalOpen={setCreateRequestModalOpen}
            onCreateRequest={handleCreateRequest}
          />
        )}

        {activeTab === 'admin-dash' && (
          <AdminDashboardView
            donors={donors}
            setDonors={setDonors}
            requests={requests}
            setRequests={setRequests}
            inventory={inventory}
            setInventory={setInventory}
            notifications={notifications}
            onOpenSqlSchema={() => setSqlModalOpen(true)}
            showToast={showToast}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Droplet className="w-6 h-6 text-rose-500 fill-rose-500" />
                <span className="text-xl font-bold text-white">LifeLink</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Empowering communities with smart, automated blood donation matching and real-time bank inventory management.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Quick Navigation</h4>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => setActiveTab('home')} className="hover:text-rose-400">Home</button></li>
                <li><button onClick={() => setActiveTab('find-blood')} className="hover:text-rose-400">Find Compatible Donors</button></li>
                <li><button onClick={() => setActiveTab('find-blood')} className="hover:text-rose-400">Blood Bank Stock Search</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Medical Disclaimer</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Blood compatibility matching in this platform serves as an initial locator reference. Final cross-matching must be performed by certified medical staff.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Emergency Contact</h4>
              <div className="flex items-center space-x-2 text-xs text-rose-400 font-semibold mb-2">
                <Phone className="w-4 h-4" />
                <span>24/7 Helpline: 1-800-LIFELINK</span>
              </div>
              <p className="text-[11px] text-slate-500">Supported by Global Red Cross Standards</p>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-6 flex flex-wrap items-center justify-between text-xs text-slate-500">
            <p>© {new Date().getFullYear()} LifeLink Network. All rights reserved.</p>
            <div className="flex space-x-4">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <button onClick={() => setSqlModalOpen(true)} className="text-rose-400 hover:underline flex items-center gap-1">
                <Database className="w-3 h-3" /> System Architecture SQL
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* AUTH MODAL */}
      {authModalOpen && (
        <AuthModal
          mode={authMode}
          setMode={setAuthMode}
          role={authRole}
          setRole={setAuthRole}
          onClose={() => {
            setAuthModalOpen(false);
            setOtpStep(false);
          }}
          authForm={authForm}
          setAuthForm={setAuthForm}
          handleSubmit={handleAuthSubmit}
          otpStep={otpStep}
          otpCode={otpCode}
          setOtpCode={setOtpCode}
          handleVerifyOtp={handleVerifyOtp}
        />
      )}

      {/* SQL SCHEMA VIEW MODAL */}
      {sqlModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 text-slate-200 rounded-2xl max-w-3xl w-full p-6 shadow-2xl relative max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div className="flex items-center space-x-2">
                <Database className="w-6 h-6 text-rose-500" />
                <h3 className="text-lg font-bold text-white">LifeLink Database Architecture (PostgreSQL Schema)</h3>
              </div>
              <button onClick={() => setSqlModalOpen(false)} className="text-slate-400 hover:text-white p-1">
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Relational structure configured for Supabase RLS policies and scalable real-time blood dispatcher triggers.
            </p>
            <pre className="bg-slate-950 p-4 rounded-xl text-emerald-400 font-mono text-xs overflow-x-auto flex-1 border border-slate-800">
              {DATABASE_SCHEMA_SQL}
            </pre>
            <div className="mt-4 text-right">
              <button
                onClick={() => setSqlModalOpen(false)}
                className="px-4 py-2 bg-rose-600 text-white font-medium rounded-xl text-xs hover:bg-rose-700 transition"
              >
                Close Schema Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 1. LANDING PAGE / HOME VIEW
// ==========================================
function HomeView({ donors, requests, inventory, onFindBloodClick, onBecomeDonorClick }) {
  // Matrix preview interaction state
  const [selectedRecipientGroup, setSelectedRecipientGroup] = useState('A+');

  const totalDonorsCount = donors.length + 1284;
  const totalRequestsCount = requests.length + 940;
  const totalCompletedDonations = 1120;
  const totalAvailableUnits = inventory.reduce((acc, curr) => acc + curr.units, 0);

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-white to-slate-50 border-b border-rose-100/60 pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-rose-100 border border-rose-200 text-rose-700 text-xs font-semibold animate-pulse">
              <Sparkles className="w-4 h-4 text-rose-600" />
              <span>Smart Emergency Dispatch Active</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
              Every Drop Counts. <br />
              <span className="bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 bg-clip-text text-transparent">
                Every Life Matters.
              </span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Connect with verified blood donors instantaneously. Our intelligent matching system bridges critical delays between hospitals, donors, and patients.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={onFindBloodClick}
                className="w-full sm:w-auto px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-2xl shadow-xl shadow-rose-600/30 hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Search className="w-5 h-5" />
                <span>Find Blood Donors</span>
              </button>
              <button
                onClick={onBecomeDonorClick}
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl shadow-lg hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2 border border-slate-700"
              >
                <Droplet className="w-5 h-5 text-rose-500 fill-rose-500" />
                <span>Become a Donor</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Statistics Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center text-rose-600 mb-4">
              <UserCheck className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-900">{totalDonorsCount}</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Registered Donors</div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 mb-4">
              <Activity className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-900">{totalRequestsCount}</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Blood Requests</div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-900">{totalCompletedDonations}</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Lives Saved</div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600 mb-4">
              <Droplet className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-900">{totalAvailableUnits}</div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Available Bank Units</div>
          </div>
        </div>
      </section>

      {/* Interactive Blood Group Compatibility Matrix Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-rose-950 text-rose-400 text-xs font-mono mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>Smart ABO/Rh Matrix</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">Interactive Compatibility Checker</h2>
            <p className="text-slate-400 text-sm mb-6">
              Select a recipient blood group to inspect compatible donor blood types in real-time.
            </p>

            {/* Selector Buttons */}
            <div className="flex flex-wrap gap-2 mb-8">
              {BLOOD_GROUPS.map((bg) => (
                <button
                  key={bg}
                  onClick={() => setSelectedRecipientGroup(bg)}
                  className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                    selectedRecipientGroup === bg
                      ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/50 scale-105'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {bg}
                </button>
              ))}
            </div>

            {/* Matrix Output Box */}
            <div className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs text-slate-400">Recipient Requires:</span>
                <span className="text-lg font-black text-rose-500">{selectedRecipientGroup}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block mb-2">Can Receive Blood From:</span>
                <div className="flex flex-wrap gap-2">
                  {COMPATIBILITY_MAP[selectedRecipientGroup].map((match) => (
                    <span
                      key={match}
                      className="px-3 py-1.5 bg-emerald-950 text-emerald-300 border border-emerald-800 rounded-lg font-mono font-bold text-xs flex items-center space-x-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{match}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900">How LifeLink Works</h2>
          <p className="text-slate-500 text-sm mt-2">Connecting life-savers and patients in 3 streamlined steps.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center relative">
            <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center font-black text-xl mx-auto mb-4 border border-rose-100">
              1
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Submit Request</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Recipients post requirements detailing location, emergency level, and required blood units.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center relative">
            <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center font-black text-xl mx-auto mb-4 border border-rose-100">
              2
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Smart Donor Match</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Our system immediately filters nearby available donors matching exact ABO/Rh medical compatibility rules.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center relative">
            <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center font-black text-xl mx-auto mb-4 border border-rose-100">
              3
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Direct Contact & Transfusion</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Donors accept the dispatch prompt, providing rapid response and saving critical lives.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ==========================================
// 2. FIND BLOOD & BLOOD BANKS SEARCH VIEW
// ==========================================
function FindBloodView({ donors, inventory, onRequestClick }) {
  const [searchCity, setSearchCity] = useState('');
  const [searchBloodGroup, setSearchBloodGroup] = useState('All');

  // Filter Donors
  const filteredDonors = useMemo(() => {
    return donors.filter((d) => {
      const matchCity = searchCity === '' || d.city.toLowerCase().includes(searchCity.toLowerCase());
      const matchBg = searchBloodGroup === 'All' || d.bloodGroup === searchBloodGroup;
      return d.isAvailable && matchCity && matchBg;
    });
  }, [donors, searchCity, searchBloodGroup]);

  // Filter Inventory
  const filteredInventory = useMemo(() => {
    return inventory.filter((inv) => {
      const matchCity = searchCity === '' || inv.city.toLowerCase().includes(searchCity.toLowerCase());
      const matchBg = searchBloodGroup === 'All' || inv.bloodGroup === searchBloodGroup;
      return matchCity && matchBg;
    });
  }, [inventory, searchCity, searchBloodGroup]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-rose-600 to-red-700 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold">Emergency Blood Finder</h1>
          <p className="text-rose-100 text-sm max-w-xl">
            Locate verified active donors and check real-time stock levels across regional blood storage banks.
          </p>
        </div>
        <button
          onClick={onRequestClick}
          className="px-6 py-3.5 bg-white text-rose-600 hover:bg-rose-50 font-bold rounded-2xl shadow-lg transition shrink-0 text-sm"
        >
          + Create Emergency Request
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by city name (e.g. Metro City)..."
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-rose-500"
          />
        </div>
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={searchBloodGroup}
            onChange={(e) => setSearchBloodGroup(e.target.value)}
            className="w-full sm:w-auto py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-rose-500"
          >
            <option value="All">All Blood Groups</option>
            {BLOOD_GROUPS.map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid Display */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Donor Directory Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <UserCheck className="w-5 h-5 text-rose-600" />
              <span>Available Donors ({filteredDonors.length})</span>
            </h3>
          </div>

          {filteredDonors.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-xs">
              No matching active donors found for this filter.
            </div>
          ) : (
            filteredDonors.map((d) => (
              <div key={d.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between hover:border-rose-300 transition">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center font-black text-lg">
                    {d.bloodGroup}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-bold text-slate-900 text-sm">{d.name}</h4>
                      {d.isVerified && (
                        <ShieldCheck className="w-4 h-4 text-emerald-500" title="Verified Medical Clearance" />
                      )}
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-slate-500 mt-1">
                      <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />{d.city}</span>
                      <span>• {d.totalDonations} Donations</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium text-[11px] border border-emerald-200 mb-2">
                    Available Now
                  </span>
                  <div className="text-xs font-semibold text-slate-700">{d.phone}</div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Regional Blood Banks Stock Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Building className="w-5 h-5 text-sky-600" />
              <span>Blood Bank Reserves ({filteredInventory.length})</span>
            </h3>
          </div>

          {filteredInventory.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-xs">
              No hospital inventories matched.
            </div>
          ) : (
            filteredInventory.map((inv) => (
              <div key={inv.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center font-black text-lg">
                    {inv.bloodGroup}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{inv.bankName}</h4>
                    <p className="text-xs text-slate-500">{inv.city} • Expiry: {inv.expiryDate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-black text-slate-900">{inv.units} <span className="text-xs font-normal text-slate-500">Units</span></div>
                  <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mt-1 ${
                    inv.units <= 3 ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {inv.units <= 3 ? 'Low Stock' : 'In Reserve'}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. DONOR DASHBOARD VIEW
// ==========================================
function DonorDashboardView({ currentUser, donorProfile, onToggleAvailability, requests, donationHistory, onAcceptRequest }) {
  if (!donorProfile) return null;

  // Filter requests matching donor's blood group
  const compatibleRequests = requests.filter((r) => {
    const allowedSuppliers = COMPATIBILITY_MAP[r.bloodGroup] || [];
    return allowedSuppliers.includes(donorProfile.bloodGroup) && r.status === 'Pending';
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Donor Overview Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center space-x-5">
          <div className="w-16 h-16 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-black text-2xl shadow-lg shadow-rose-600/30">
            {donorProfile.bloodGroup}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-black text-slate-900">{donorProfile.name}</h1>
              {donorProfile.isVerified && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Donor</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {donorProfile.city}, {donorProfile.state} • Last Donation: {donorProfile.lastDonationDate}
            </p>
          </div>
        </div>

        {/* Availability Switch */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center space-x-4 w-full md:w-auto justify-between">
          <div>
            <div className="text-xs font-bold text-slate-800">Donation Availability</div>
            <div className="text-[11px] text-slate-500">
              {donorProfile.isAvailable ? 'You can receive match requests' : 'Hidden from match dispatch'}
            </div>
          </div>
          <button
            onClick={onToggleAvailability}
            className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors duration-300 ${
              donorProfile.isAvailable ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'
            }`}
          >
            <div className="bg-white w-6 h-6 rounded-full shadow-md"></div>
          </button>
        </div>
      </div>

      {/* Main Donor Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Matching Requests Broadcast */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Bell className="w-5 h-5 text-rose-600" />
            <span>Matching Urgent Requests ({compatibleRequests.length})</span>
          </h3>

          {compatibleRequests.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-xs">
              No pending blood requests matching your group ({donorProfile.bloodGroup}) right now.
            </div>
          ) : (
            compatibleRequests.map((req) => (
              <div key={req.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                    req.emergencyLevel === 'Critical' ? 'bg-rose-100 text-rose-700 animate-pulse' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {req.emergencyLevel} Priority
                  </span>
                  <span className="text-xs text-slate-400">{req.createdAt}</span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-900">{req.hospitalName}</h4>
                  <p className="text-xs text-slate-500">{req.hospitalAddress}, {req.city}</p>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400 block">Patient:</span>
                    <span className="font-bold text-slate-800">{req.patientName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Units Needed:</span>
                    <span className="font-bold text-rose-600">{req.units} Unit(s)</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Target Group:</span>
                    <span className="font-bold text-slate-800">{req.bloodGroup}</span>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-3 pt-2">
                  <button
                    onClick={() => onAcceptRequest(req.id)}
                    className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs shadow-md transition"
                  >
                    Accept Request & Share Contact
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Donation History Sidebar */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-500" />
            <span>Donation History</span>
          </h3>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs text-slate-500">Total Contributions</span>
              <span className="text-lg font-black text-slate-900">{donorProfile.totalDonations}</span>
            </div>

            {donationHistory.map((item) => (
              <div key={item.id} className="text-xs border-b border-slate-100 last:border-0 pb-3 last:pb-0 space-y-1">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>{item.hospital}</span>
                  <span className="text-emerald-600">{item.status}</span>
                </div>
                <div className="text-slate-500 flex justify-between">
                  <span>Recipient: {item.recipientName}</span>
                  <span>{item.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl text-xs text-amber-800 space-y-1">
            <div className="font-bold flex items-center space-x-1">
              <Info className="w-4 h-4 text-amber-600" />
              <span>90-Day Eligibility Notice</span>
            </div>
            <p className="text-[11px] leading-relaxed text-amber-700">
              Standard medical regulations mandate a 90-day waiting period between whole blood donations. Ensure medical rest.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. RECIPIENT DASHBOARD VIEW
// ==========================================
function RecipientDashboardView({ currentUser, requests, donors, inventory, createModalOpen, setCreateModalOpen, onCreateRequest }) {
  const [newForm, setNewForm] = useState({
    patientName: '',
    bloodGroup: 'A+',
    units: 1,
    hospitalName: '',
    hospitalAddress: '',
    city: 'Metro City',
    requiredDate: '',
    requiredTime: '12:00',
    emergencyLevel: 'Normal',
    contactNumber: currentUser?.phone || '',
    additionalInfo: ''
  });

  const myRequests = requests.filter((r) => r.recipientId === currentUser?.id || true); // Demo show all requests

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Recipient Dispatch Dashboard</h1>
          <p className="text-xs text-slate-500 mt-1">Manage active blood requirements and track matched donors.</p>
        </div>
        <button
          onClick={() => setCreateModalOpen(true)}
          className="px-6 py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-2xl shadow-lg shadow-rose-600/20 transition text-sm flex items-center space-x-2 shrink-0"
        >
          <Plus className="w-5 h-5" />
          <span>Post Blood Request</span>
        </button>
      </div>

      {/* Active & Past Requests Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Your Active & Past Blood Requests</h3>
          <span className="text-xs text-slate-400 font-medium">Total: {myRequests.length}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                <th className="p-4 pl-6">ID & Patient</th>
                <th className="p-4">Blood Group</th>
                <th className="p-4">Hospital & Location</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Status</th>
                <th className="p-4 pr-6">Matched Donor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {myRequests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/80 transition">
                  <td className="p-4 pl-6 font-medium text-slate-900">
                    <div>{req.patientName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{req.id}</div>
                  </td>
                  <td className="p-4 font-bold text-rose-600">
                    <span className="px-2.5 py-1 bg-rose-50 border border-rose-200 rounded-lg">
                      {req.bloodGroup} ({req.units} U)
                    </span>
                  </td>
                  <td className="p-4 text-slate-600">
                    <div className="font-semibold text-slate-800">{req.hospitalName}</div>
                    <div className="text-[11px] text-slate-400">{req.city}</div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] uppercase ${
                      req.emergencyLevel === 'Critical' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {req.emergencyLevel}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      req.status === 'Accepted'
                        ? 'bg-emerald-100 text-emerald-800'
                        : req.status === 'Pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-slate-700 font-medium">
                    {req.assignedDonorId ? (
                      <span className="text-emerald-600 font-bold flex items-center space-x-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Donor Matched</span>
                      </span>
                    ) : (
                      <span className="text-slate-400 italic">Searching...</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Request Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-900">Create New Blood Request</h3>
              <button onClick={() => setCreateModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onCreateRequest(newForm);
              }}
              className="space-y-4 text-xs"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Patient Name</label>
                  <input
                    type="text"
                    required
                    value={newForm.patientName}
                    onChange={(e) => setNewForm({ ...newForm, patientName: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-rose-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Required Blood Group</label>
                  <select
                    value={newForm.bloodGroup}
                    onChange={(e) => setNewForm({ ...newForm, bloodGroup: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-rose-600"
                  >
                    {BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Units Required</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newForm.units}
                    onChange={(e) => setNewForm({ ...newForm, units: Number(e.target.value) })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Emergency Level</label>
                  <select
                    value={newForm.emergencyLevel}
                    onChange={(e) => setNewForm({ ...newForm, emergencyLevel: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  >
                    <option value="Normal">Normal</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Hospital Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. City General Hospital"
                  value={newForm.hospitalName}
                  onChange={(e) => setNewForm({ ...newForm, hospitalName: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={newForm.city}
                    onChange={(e) => setNewForm({ ...newForm, city: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Contact Phone</label>
                  <input
                    type="text"
                    required
                    value={newForm.contactNumber}
                    onChange={(e) => setNewForm({ ...newForm, contactNumber: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md"
                >
                  Broadcast Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 5. ADMIN DASHBOARD VIEW
// ==========================================
function AdminDashboardView({ donors, setDonors, requests, setRequests, inventory, setInventory, notifications, onOpenSqlSchema, showToast }) {
  const [activeTab, setActiveTab] = useState('overview'); // overview | donors | inventory | requests
  const [newStockGroup, setNewStockGroup] = useState('A+');
  const [newStockUnits, setNewStockUnits] = useState(5);

  // Add Inventory Stock Handlers
  const handleAddStock = (e) => {
    e.preventDefault();
    setInventory((prev) =>
      prev.map((item) => {
        if (item.bloodGroup === newStockGroup) {
          return { ...item, units: item.units + Number(newStockUnits) };
        }
        return item;
      })
    );
    showToast('Stock Updated', `Added ${newStockUnits} units to ${newStockGroup} bank reserve`, 'success');
  };

  // Toggle Verification
  const toggleVerifyDonor = (id) => {
    setDonors((prev) =>
      prev.map((d) => {
        if (d.id === id) {
          const nextVal = !d.isVerified;
          showToast('Verification Status', `${d.name} verification set to ${nextVal}`);
          return { ...d, isVerified: nextVal };
        }
        return d;
      })
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Admin Header */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-rose-950 border border-rose-800 text-rose-400 rounded-md text-xs font-mono mb-2">
            <ShieldAlert className="w-4 h-4" />
            <span>Root System Authority</span>
          </div>
          <h1 className="text-2xl font-black">Admin Management Console</h1>
        </div>

        <button
          onClick={onOpenSqlSchema}
          className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-mono flex items-center space-x-2"
        >
          <Database className="w-4 h-4 text-rose-500" />
          <span>View SQL Schema</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-4">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 text-sm font-bold border-b-2 transition ${
            activeTab === 'overview' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          System Overview
        </button>
        <button
          onClick={() => setActiveTab('donors')}
          className={`pb-3 text-sm font-bold border-b-2 transition ${
            activeTab === 'donors' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Donor Verification ({donors.length})
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          className={`pb-3 text-sm font-bold border-b-2 transition ${
            activeTab === 'inventory' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Blood Bank Reserves
        </button>
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-500 block mb-1 font-semibold">Active Donors</span>
              <span className="text-3xl font-black text-slate-900">{donors.length}</span>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-500 block mb-1 font-semibold">Pending Requests</span>
              <span className="text-3xl font-black text-amber-600">
                {requests.filter((r) => r.status === 'Pending').length}
              </span>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-500 block mb-1 font-semibold">Low Inventory Warnings</span>
              <span className="text-3xl font-black text-rose-600">
                {inventory.filter((inv) => inv.units <= 3).length}
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm mb-4">System Alerts & Realtime Audit Log</h3>
            <div className="space-y-3">
              {notifications.map((n) => (
                <div key={n.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-slate-800 block">{n.title}</span>
                    <span className="text-slate-500">{n.message}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{n.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* DONORS MANAGEMENT TAB */}
      {activeTab === 'donors' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase border-b border-slate-100">
                <th className="p-4 pl-6">Donor Name</th>
                <th className="p-4">Blood Group</th>
                <th className="p-4">City</th>
                <th className="p-4">Verification</th>
                <th className="p-4 pr-6">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {donors.map((d) => (
                <tr key={d.id}>
                  <td className="p-4 pl-6 font-bold text-slate-900">{d.name}</td>
                  <td className="p-4 font-bold text-rose-600">{d.bloodGroup}</td>
                  <td className="p-4 text-slate-600">{d.city}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                      d.isVerified ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {d.isVerified ? 'Verified' : 'Pending Verification'}
                    </span>
                  </td>
                  <td className="p-4 pr-6">
                    <button
                      onClick={() => toggleVerifyDonor(d.id)}
                      className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs"
                    >
                      {d.isVerified ? 'Revoke' : 'Approve Medical Clearance'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* INVENTORY TAB */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <form onSubmit={handleAddStock} className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-wrap items-end gap-4 text-xs">
            <div>
              <label className="block text-slate-700 font-bold mb-1">Blood Group</label>
              <select
                value={newStockGroup}
                onChange={(e) => setNewStockGroup(e.target.value)}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
              >
                {BLOOD_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-slate-700 font-bold mb-1">Add Units</label>
              <input
                type="number"
                min="1"
                value={newStockUnits}
                onChange={(e) => setNewStockUnits(e.target.value)}
                className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl w-32"
              />
            </div>
            <button type="submit" className="px-5 py-2.5 bg-rose-600 text-white font-bold rounded-xl shadow-md">
              + Replenish Stock
            </button>
          </form>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {inventory.map((inv) => (
              <div key={inv.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-xl font-black text-rose-600">{inv.bloodGroup}</span>
                  <div className="text-xs font-bold text-slate-800 mt-1">{inv.units} Units</div>
                </div>
                <div className="mt-4 text-[10px] text-slate-400">Bank: {inv.bankName}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 6. AUTHENTICATION & SIMULATED OTP MODAL
// ==========================================
function AuthModal({ mode, setMode, role, setRole, onClose, authForm, setAuthForm, handleSubmit, otpStep, otpCode, setOtpCode, handleVerifyOtp }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative space-y-6">
        <button onClick={onClose} className="absolute right-5 top-5 text-slate-400 hover:text-slate-600">
          <XCircle className="w-6 h-6" />
        </button>

        {!otpStep ? (
          <div>
            <div className="text-center space-y-1 mb-6">
              <h3 className="text-xl font-extrabold text-slate-900">
                {mode === 'login' ? 'Welcome Back' : 'Create LifeLink Account'}
              </h3>
              <p className="text-xs text-slate-500">
                {mode === 'login' ? 'Sign in to access your donor/recipient hub' : 'Join the smart blood dispatcher network'}
              </p>
            </div>

            {/* Role Tab Selector for Registration */}
            {mode === 'register' && (
              <div className="flex bg-slate-100 p-1 rounded-xl mb-4 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setRole('donor')}
                  className={`flex-1 py-2 rounded-lg transition ${
                    role === 'donor' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Register as Donor
                </button>
                <button
                  type="button"
                  onClick={() => setRole('recipient')}
                  className={`flex-1 py-2 rounded-lg transition ${
                    role === 'recipient' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Register as Recipient
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {mode === 'register' && (
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              )}

              <div>
                <label className="block text-slate-700 font-bold mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              {mode === 'register' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Mobile Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 555-0100"
                        value={authForm.phone}
                        onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">Blood Group</label>
                      <select
                        value={authForm.bloodGroup}
                        onChange={(e) => setAuthForm({ ...authForm, bloodGroup: e.target.value })}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-rose-600"
                      >
                        {BLOOD_GROUPS.map((bg) => (
                          <option key={bg} value={bg}>{bg}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-slate-700 font-bold mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Confirm Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={authForm.confirmPassword}
                    onChange={(e) => setAuthForm({ ...authForm, confirmPassword: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-lg transition mt-2"
              >
                {mode === 'login' ? 'Sign In' : 'Proceed to Verification'}
              </button>
            </form>

            <div className="text-center text-xs text-slate-500 pt-2">
              {mode === 'login' ? (
                <span>
                  Don't have an account?{' '}
                  <button onClick={() => setMode('register')} className="text-rose-600 font-bold hover:underline">
                    Register Now
                  </button>
                </span>
              ) : (
                <span>
                  Already registered?{' '}
                  <button onClick={() => setMode('login')} className="text-rose-600 font-bold hover:underline">
                    Sign In
                  </button>
                </span>
              )}
            </div>
          </div>
        ) : (
          /* STEP 2: SIMULATED OTP STEP */
          <div className="space-y-6 text-center">
            <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">SMS Verification Code</h3>
              <p className="text-xs text-slate-500 mt-1">
                Enter the 4-digit code sent to <span className="font-bold text-slate-700">{authForm.phone || 'your phone'}</span>
              </p>
              <div className="mt-2 inline-block px-3 py-1 bg-amber-50 text-amber-700 rounded text-[11px] font-mono border border-amber-200">
                Demo Code: Any 4 digits (e.g. 1 2 3 4)
              </div>
            </div>

            <div className="flex justify-center space-x-3">
              {[0, 1, 2, 3].map((idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength="1"
                  value={otpCode[idx] || ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    const newOtp = [...otpCode];
                    newOtp[idx] = val;
                    setOtpCode(newOtp);
                  }}
                  className="w-12 h-12 text-center text-xl font-bold bg-slate-50 border border-slate-300 rounded-xl focus:border-rose-500"
                />
              ))}
            </div>

            <button
              onClick={handleVerifyOtp}
              className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-lg transition"
            >
              Verify & Complete Registration
            </button>
          </div>
        )}
      </div>
    </div>
  );
}