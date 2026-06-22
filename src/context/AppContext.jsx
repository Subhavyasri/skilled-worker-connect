import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_WORKERS, MOCK_BOOKINGS, MOCK_USERS, CATEGORIES } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Global States
  const [currentUser, setCurrentUser] = useState(null);
  const [workers, setWorkers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [apiKeys, setApiKeys] = useState({
    geminiKey: '',
    supabaseUrl: '',
    supabaseKey: '',
    useSupabase: false
  });

  // Load from localStorage or seed defaults
  useEffect(() => {
    const savedWorkers = localStorage.getItem('swc_workers');
    const savedBookings = localStorage.getItem('swc_bookings');
    const savedUser = localStorage.getItem('swc_current_user');
    const savedKeys = localStorage.getItem('swc_api_keys');
    const savedNotifications = localStorage.getItem('swc_notifications');

    if (savedWorkers) {
      setWorkers(JSON.parse(savedWorkers));
    } else {
      setWorkers(INITIAL_WORKERS);
      localStorage.setItem('swc_workers', JSON.stringify(INITIAL_WORKERS));
    }

    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    } else {
      setBookings(MOCK_BOOKINGS);
      localStorage.setItem('swc_bookings', JSON.stringify(MOCK_BOOKINGS));
    }

    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    } else {
      // Default to Anil Kumar (User) for quick demo onboarding
      const defaultUser = MOCK_USERS[0];
      setCurrentUser(defaultUser);
      localStorage.setItem('swc_current_user', JSON.stringify(defaultUser));
    }

    if (savedKeys) {
      setApiKeys(JSON.parse(savedKeys));
    }

    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    } else {
      const defaultNotifications = [
        { id: 'n-1', text: 'Welcome to Skilled Worker Connect! Explore workers and AI features.', time: new Date().toLocaleDateString(), read: false }
      ];
      setNotifications(defaultNotifications);
      localStorage.setItem('swc_notifications', JSON.stringify(defaultNotifications));
    }
  }, []);

  // Helpers to persist state changes
  const saveWorkersToLocal = (updatedWorkers) => {
    setWorkers(updatedWorkers);
    localStorage.setItem('swc_workers', JSON.stringify(updatedWorkers));
  };

  const saveBookingsToLocal = (updatedBookings) => {
    setBookings(updatedBookings);
    localStorage.setItem('swc_bookings', JSON.stringify(updatedBookings));
  };

  const saveUserToLocal = (user) => {
    setCurrentUser(user);
    if (user) {
      localStorage.setItem('swc_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('swc_current_user');
    }
  };

  const addNotification = (text) => {
    const newNotif = {
      id: `n-${Date.now()}`,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    };
    const updated = [newNotif, ...notifications];
    setNotifications(updated);
    localStorage.setItem('swc_notifications', JSON.stringify(updated));
  };

  const clearNotifications = () => {
    setNotifications([]);
    localStorage.setItem('swc_notifications', JSON.stringify([]));
  };

  // Authentication Flows
  const login = (email, password, role) => {
    // Standard mock authentication check
    const matched = MOCK_USERS.find(u => u.email === email && u.role === role);
    if (matched) {
      saveUserToLocal(matched);
      addNotification(`Logged in successfully as ${matched.name} (${role})`);
      return { success: true, user: matched };
    }
    
    // Check if worker exists in state
    if (role === 'worker') {
      const workerMatch = workers.find(w => w.phone === email || w.id === email);
      if (workerMatch) {
        const workerUser = {
          id: workerMatch.id,
          email: `${workerMatch.name.toLowerCase().replace(/\s+/g, '')}@example.com`,
          name: workerMatch.name,
          role: 'worker',
          phone: workerMatch.phone,
          avatar: workerMatch.profilePhoto
        };
        saveUserToLocal(workerUser);
        addNotification(`Logged in as worker: ${workerMatch.name}`);
        return { success: true, user: workerUser };
      }
    }

    // Default auto-create client for convenience if testing custom logins
    const newClientUser = {
      id: `user-${Date.now()}`,
      email,
      name: email.split('@')[0].toUpperCase(),
      role: role || 'user',
      phone: '9988776655',
      avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80`
    };
    saveUserToLocal(newClientUser);
    addNotification(`New account auto-provisioned: ${newClientUser.name}`);
    return { success: true, user: newClientUser };
  };

  const signup = (name, email, password, role, phone, additionalData = {}) => {
    if (role === 'worker') {
      // Scaffolding a worker registration
      const newWorker = {
        id: `worker-${Date.now()}`,
        name,
        phone,
        category: additionalData.category || 'plumber',
        experience: parseInt(additionalData.experience) || 1,
        location: additionalData.location || 'Madhapur',
        availabilityStatus: 'available',
        profilePhoto: additionalData.profilePhoto || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
        serviceCostRange: {
          min: parseInt(additionalData.costMin) || 200,
          max: parseInt(additionalData.costMax) || 500,
          unit: additionalData.costUnit || 'hr'
        },
        rating: 5.0,
        reviewCount: 0,
        verified: false, // Needs admin approval!
        about: additionalData.about || `Experienced professional worker in ${additionalData.category || 'general maintenance'}.`,
        gallery: [],
        reviews: []
      };

      const updatedWorkers = [newWorker, ...workers];
      saveWorkersToLocal(updatedWorkers);
      addNotification(`Worker registration submitted. Awaiting Administrator approval for ${name}.`);

      // Log them in as worker
      const workerSession = {
        id: newWorker.id,
        email,
        name,
        role: 'worker',
        phone,
        avatar: newWorker.profilePhoto
      };
      saveUserToLocal(workerSession);
      return { success: true, user: workerSession, workerId: newWorker.id };
    } else {
      // Regular user signup
      const newUser = {
        id: `user-${Date.now()}`,
        email,
        name,
        role: 'user',
        phone,
        avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`
      };
      saveUserToLocal(newUser);
      addNotification(`Welcome ${name}! Your customer account is active.`);
      return { success: true, user: newUser };
    }
  };

  const logout = () => {
    addNotification(`Logged out from ${currentUser?.name || 'session'}`);
    saveUserToLocal(null);
  };

  // Switch between user personas quickly in the UI developer panel
  const switchUserRole = (role) => {
    if (role === 'admin') {
      const adminUser = MOCK_USERS.find(u => u.role === 'admin');
      saveUserToLocal(adminUser);
      addNotification(`Switched environment context to Administrator`);
    } else if (role === 'worker') {
      const workerUser = MOCK_USERS.find(u => u.role === 'worker');
      // If we don't have worker-1 user in session yet, map it
      if (workerUser) {
        saveUserToLocal(workerUser);
      } else {
        const fallbackWorker = {
          id: 'worker-1',
          email: 'ramesh@example.com',
          name: 'Ramesh Kumar',
          role: 'worker',
          phone: '9123456780',
          avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150&auto=format&fit=crop&q=80'
        };
        saveUserToLocal(fallbackWorker);
      }
      addNotification(`Switched environment context to Worker Dashboard`);
    } else {
      const normalUser = MOCK_USERS.find(u => u.role === 'user');
      saveUserToLocal(normalUser);
      addNotification(`Switched environment context to Customer Dashboard`);
    }
  };

  // Admin Actions
  const approveWorker = (workerId) => {
    const updated = workers.map(w => {
      if (w.id === workerId) {
        addNotification(`Worker profile for ${w.name} has been verified & approved!`);
        return { ...w, verified: true };
      }
      return w;
    });
    saveWorkersToLocal(updated);
  };

  const rejectWorker = (workerId) => {
    const worker = workers.find(w => w.id === workerId);
    if (worker) {
      addNotification(`Worker registration for ${worker.name} was declined.`);
    }
    const updated = workers.filter(w => w.id !== workerId);
    saveWorkersToLocal(updated);
  };

  // Worker Actions
  const toggleWorkerAvailability = (workerId, status) => {
    const updated = workers.map(w => {
      if (w.id === workerId) {
        return { ...w, availabilityStatus: status };
      }
      return w;
    });
    saveWorkersToLocal(updated);
    addNotification(`Availability updated to ${status}`);
  };

  // Booking Actions
  const createBooking = (workerId, bookingDetails) => {
    const worker = workers.find(w => w.id === workerId);
    if (!worker) return { success: false, message: 'Worker not found' };

    const newBooking = {
      id: `book-${Date.now()}`,
      workerId,
      workerName: worker.name,
      workerCategory: worker.category,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhone: currentUser.phone || '9988776655',
      date: bookingDetails.date,
      timeSlot: bookingDetails.timeSlot || '10:00 AM - 12:00 PM',
      status: 'requested',
      address: bookingDetails.address,
      details: bookingDetails.details,
      costEstimated: bookingDetails.costEstimated || Math.floor((worker.serviceCostRange.min + worker.serviceCostRange.max) / 2),
      reviewed: false
    };

    const updated = [newBooking, ...bookings];
    saveBookingsToLocal(updated);
    addNotification(`Booking request successfully sent to ${worker.name}`);
    return { success: true, booking: newBooking };
  };

  const updateBookingStatus = (bookingId, status) => {
    const updated = bookings.map(b => {
      if (b.id === bookingId) {
        addNotification(`Booking status for ${b.workerName} updated to: ${status.toUpperCase()}`);
        return { ...b, status };
      }
      return b;
    });
    saveBookingsToLocal(updated);
  };

  // Review & Rating calculations
  const addReview = (bookingId, workerId, rating, text) => {
    // Add review to worker profile
    const updatedWorkers = workers.map(w => {
      if (w.id === workerId) {
        const newReview = {
          id: `rev-${Date.now()}`,
          user: currentUser?.name || 'Anonymous User',
          rating: Number(rating),
          date: new Date().toISOString().split('T')[0],
          text
        };
        const updatedReviews = [newReview, ...(w.reviews || [])];
        const avgRating = Number((updatedReviews.reduce((acc, curr) => acc + curr.rating, 0) / updatedReviews.length).toFixed(1));

        return {
          ...w,
          reviews: updatedReviews,
          rating: avgRating,
          reviewCount: updatedReviews.length
        };
      }
      return w;
    });

    // Mark booking as reviewed
    const updatedBookings = bookings.map(b => {
      if (b.id === bookingId) {
        return { ...b, reviewed: true };
      }
      return b;
    });

    saveWorkersToLocal(updatedWorkers);
    saveBookingsToLocal(updatedBookings);
    addNotification(`Review submitted successfully! Rating: ${rating}★`);
  };

  const updateSettings = (newSettings) => {
    const updated = { ...apiKeys, ...newSettings };
    setApiKeys(updated);
    localStorage.setItem('swc_api_keys', JSON.stringify(updated));
    addNotification(`Settings saved successfully`);
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      workers,
      bookings,
      notifications,
      apiKeys,
      login,
      signup,
      logout,
      switchUserRole,
      approveWorker,
      rejectWorker,
      toggleWorkerAvailability,
      createBooking,
      updateBookingStatus,
      addReview,
      updateSettings,
      addNotification,
      clearNotifications
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
