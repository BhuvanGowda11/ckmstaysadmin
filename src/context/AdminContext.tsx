import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  getDocs
} from 'firebase/firestore';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut as firebaseSignOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { db, auth, handleFirestoreError, OperationType, testFirebaseConnection, sanitizeForFirestore, ensureAnonymousAuth, isFirebaseConfigured } from '../lib/firebase';
import {
  AdminUser,
  AdminRole,
  Resort,
  Homestay,
  TravelPackage,
  Booking,
  Customer,
  Review,
  Coupon,
  CMSContent,
  Settings,
  SystemNotification,
  BookingStatus,
  PaymentStatus
} from '../types';
import {
  INITIAL_ADMIN_USERS,
  INITIAL_RESORTS,
  INITIAL_HOMESTAYS,
  INITIAL_PACKAGES,
  INITIAL_BOOKINGS,
  INITIAL_CUSTOMERS,
  INITIAL_REVIEWS,
  INITIAL_COUPONS,
  INITIAL_CMS,
  INITIAL_SETTINGS,
  INITIAL_NOTIFICATIONS
} from '../data/seedData';

interface AdminContextType {
  currentUser: AdminUser | null;
  isAuthenticated: boolean;
  isFirebaseConnected: boolean;
  activeRole: AdminRole;
  setActiveRole: (role: AdminRole) => void;
  login: (email: string, role: AdminRole) => boolean;
  loginWithGoogle: () => Promise<boolean>;
  logout: () => void;

  activeTab: string;
  setActiveTab: (tab: string) => void;

  resorts: Resort[];
  addResort: (resort: Resort) => Promise<boolean>;
  updateResort: (resort: Resort) => Promise<boolean>;
  deleteResort: (id: string) => Promise<void>;
  togglePublishResort: (id: string) => Promise<void>;

  homestays: Homestay[];
  addHomestay: (homestay: Homestay) => Promise<boolean>;
  updateHomestay: (homestay: Homestay) => Promise<boolean>;
  deleteHomestay: (id: string) => Promise<void>;
  togglePublishHomestay: (id: string) => Promise<void>;

  packages: TravelPackage[];
  addPackage: (pkg: TravelPackage) => Promise<boolean>;
  updatePackage: (pkg: TravelPackage) => Promise<boolean>;
  deletePackage: (id: string) => Promise<void>;
  togglePublishPackage: (id: string) => Promise<void>;

  bookings: Booking[];
  addBooking: (booking: Booking) => Promise<boolean>;
  updateBooking: (booking: Booking) => Promise<boolean>;
  deleteBooking: (id: string) => Promise<void>;
  updateBookingStatus: (id: string, status: BookingStatus) => Promise<void>;
  updatePaymentStatus: (id: string, paymentStatus: PaymentStatus, amountPaid?: number) => Promise<void>;
  assignRoomToBooking: (id: string, roomName: string) => Promise<void>;

  customers: Customer[];
  updateCustomer: (customer: Customer) => Promise<void>;
  toggleBlockCustomer: (id: string) => Promise<void>;

  reviews: Review[];
  updateReviewStatus: (id: string, status: 'approved' | 'rejected') => Promise<void>;
  addAdminReplyToReview: (id: string, replyText: string) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;

  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => Promise<void>;
  updateCoupon: (coupon: Coupon) => Promise<void>;
  deleteCoupon: (id: string) => Promise<void>;
  toggleCouponActive: (id: string) => Promise<void>;

  cms: CMSContent;
  updateCMS: (newCMS: CMSContent) => Promise<void>;

  settings: Settings;
  updateSettings: (newSettings: Settings) => Promise<void>;

  notifications: SystemNotification[];
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  addNotification: (title: string, message: string, type: SystemNotification['type']) => Promise<void>;

  syncAllToFirebase: () => Promise<{ success: boolean; count: number; error?: string }>;
  exportDatabaseJSON: () => void;
  importDatabaseJSON: (jsonString: string) => Promise<boolean>;
  resetToSeedData: () => Promise<void>;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(INITIAL_ADMIN_USERS[0]);
  const [activeRole, setActiveRole] = useState<AdminRole>('super_admin');
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isFirebaseConnected, setIsFirebaseConnected] = useState<boolean>(true);

  // Firestore state collections
  const [resorts, setResorts] = useState<Resort[]>(INITIAL_RESORTS);
  const [homestays, setHomestays] = useState<Homestay[]>(INITIAL_HOMESTAYS);
  const [packages, setPackages] = useState<TravelPackage[]>(INITIAL_PACKAGES);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [cms, setCms] = useState<CMSContent>(INITIAL_CMS);
  const [settings, setSettings] = useState<Settings>(INITIAL_SETTINGS);
  const [notifications, setNotifications] = useState<SystemNotification[]>(INITIAL_NOTIFICATIONS);

  // Test Firebase connection
  useEffect(() => {
    if (!isFirebaseConfigured) {
      setIsFirebaseConnected(false);
      return;
    }
    testFirebaseConnection().then(connected => setIsFirebaseConnected(connected));
  }, []);

  // Listen to Firebase Auth state
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        setCurrentUser({
          id: fbUser.uid,
          name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Admin User',
          email: fbUser.email || 'admin@luxurystays.com',
          role: 'super_admin',
          avatar: fbUser.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
          lastLogin: new Date().toLocaleString(),
          department: 'Executive Operations'
        });
      }
    });
    return () => unsubscribe();
  }, []);

  // Helper function to seed Firestore collection if empty
  const seedCollectionIfEmpty = async <T extends { id: string }>(
    collName: string,
    initialData: T[]
  ) => {
    if (!isFirebaseConfigured) return;
    try {
      await ensureAnonymousAuth();
      const snap = await getDocs(collection(db, collName));
      if (snap.empty) {
        console.log(`Seeding initial Firestore collection '${collName}'...`);
        for (const item of initialData) {
          await setDoc(doc(db, collName, item.id), sanitizeForFirestore(item));
        }
      }
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, collName);
    }
  };

  // Helper function to seed Firestore single doc if empty
  const seedDocIfEmpty = async <T extends object>(
    collName: string,
    docId: string,
    initialData: T
  ) => {
    if (!isFirebaseConfigured) return;
    try {
      await ensureAnonymousAuth();
      const snap = await getDocs(collection(db, collName));
      if (snap.empty) {
        console.log(`Seeding initial Firestore document '${collName}/${docId}'...`);
        await setDoc(doc(db, collName, docId), sanitizeForFirestore(initialData));
      }
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `${collName}/${docId}`);
    }
  };

  // 1. Live Sync Resorts
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    seedCollectionIfEmpty('resorts', INITIAL_RESORTS);
    const unsub = onSnapshot(collection(db, 'resorts'), (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map(doc => doc.data() as Resort);
        setResorts(items);
      }
    }, err => handleFirestoreError(err, OperationType.GET, 'resorts'));
    return () => unsub();
  }, []);

  // 2. Live Sync Homestays
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    seedCollectionIfEmpty('homestays', INITIAL_HOMESTAYS);
    const unsub = onSnapshot(collection(db, 'homestays'), (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map(doc => doc.data() as Homestay);
        setHomestays(items);
      }
    }, err => handleFirestoreError(err, OperationType.GET, 'homestays'));
    return () => unsub();
  }, []);

  // 3. Live Sync Packages
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    seedCollectionIfEmpty('packages', INITIAL_PACKAGES);
    const unsub = onSnapshot(collection(db, 'packages'), (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map(doc => doc.data() as TravelPackage);
        setPackages(items);
      }
    }, err => handleFirestoreError(err, OperationType.GET, 'packages'));
    return () => unsub();
  }, []);

  // 4. Live Sync Bookings
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    seedCollectionIfEmpty('bookings', INITIAL_BOOKINGS);
    const unsub = onSnapshot(collection(db, 'bookings'), (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map(doc => doc.data() as Booking);
        setBookings(items);
      }
    }, err => handleFirestoreError(err, OperationType.GET, 'bookings'));
    return () => unsub();
  }, []);

  // 5. Live Sync Customers
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    seedCollectionIfEmpty('customers', INITIAL_CUSTOMERS);
    const unsub = onSnapshot(collection(db, 'customers'), (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map(doc => doc.data() as Customer);
        setCustomers(items);
      }
    }, err => handleFirestoreError(err, OperationType.GET, 'customers'));
    return () => unsub();
  }, []);

  // 6. Live Sync Reviews
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    seedCollectionIfEmpty('reviews', INITIAL_REVIEWS);
    const unsub = onSnapshot(collection(db, 'reviews'), (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map(doc => doc.data() as Review);
        setReviews(items);
      }
    }, err => handleFirestoreError(err, OperationType.GET, 'reviews'));
    return () => unsub();
  }, []);

  // 7. Live Sync Coupons
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    seedCollectionIfEmpty('coupons', INITIAL_COUPONS);
    const unsub = onSnapshot(collection(db, 'coupons'), (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map(doc => doc.data() as Coupon);
        setCoupons(items);
      }
    }, err => handleFirestoreError(err, OperationType.GET, 'coupons'));
    return () => unsub();
  }, []);

  // 8. Live Sync CMS
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    seedDocIfEmpty('cms', 'main', INITIAL_CMS);
    const unsub = onSnapshot(doc(db, 'cms', 'main'), (docSnap) => {
      if (docSnap.exists()) {
        setCms(docSnap.data() as CMSContent);
      }
    }, err => handleFirestoreError(err, OperationType.GET, 'cms/main'));
    return () => unsub();
  }, []);

  // 9. Live Sync Settings
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    seedDocIfEmpty('settings', 'main', INITIAL_SETTINGS);
    const unsub = onSnapshot(doc(db, 'settings', 'main'), (docSnap) => {
      if (docSnap.exists()) {
        setSettings(docSnap.data() as Settings);
      }
    }, err => handleFirestoreError(err, OperationType.GET, 'settings/main'));
    return () => unsub();
  }, []);

  // 10. Live Sync Notifications
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    seedCollectionIfEmpty('notifications', INITIAL_NOTIFICATIONS);
    const unsub = onSnapshot(collection(db, 'notifications'), (snapshot) => {
      if (!snapshot.empty) {
        const items = snapshot.docs.map(doc => doc.data() as SystemNotification);
        setNotifications(items);
      }
    }, err => handleFirestoreError(err, OperationType.GET, 'notifications'));
    return () => unsub();
  }, []);

  const login = (email: string, role: AdminRole) => {
    const found = INITIAL_ADMIN_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    const userToSet: AdminUser = found
      ? { ...found, role, lastLogin: new Date().toLocaleString() }
      : {
          id: `user-${Date.now()}`,
          name: email.split('@')[0].toUpperCase(),
          email,
          role,
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
          lastLogin: new Date().toLocaleString(),
          department: 'Operations'
        };
    setCurrentUser(userToSet);
    setActiveRole(role);
    return true;
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      return true;
    } catch (e) {
      console.error("Google Auth failed:", e);
      return false;
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (e) {
      console.error(e);
    }
    setCurrentUser(INITIAL_ADMIN_USERS[0]);
    setActiveRole('super_admin');
  };

  // Notification Utility
  const addNotification = async (title: string, message: string, type: SystemNotification['type']) => {
    const id = `notif-${Date.now()}`;
    const newNotif: SystemNotification = {
      id,
      title,
      message,
      timestamp: 'Just now',
      type,
      read: false
    };
    try {
      await setDoc(doc(db, 'notifications', id), newNotif);
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `notifications/${id}`);
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  const markNotificationRead = async (id: string) => {
    const target = notifications.find(n => n.id === id);
    if (target) {
      const updated = { ...target, read: true };
      try {
        await setDoc(doc(db, 'notifications', id), updated);
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `notifications/${id}`);
        setNotifications(prev => prev.map(n => (n.id === id ? updated : n)));
      }
    }
  };

  const markAllNotificationsRead = async () => {
    try {
      for (const n of notifications) {
        if (!n.read) {
          await setDoc(doc(db, 'notifications', n.id), { ...n, read: true });
        }
      }
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, 'notifications');
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    }
  };

  // Resorts Mutations
  const addResort = async (resort: Resort): Promise<boolean> => {
    try {
      await ensureAnonymousAuth();
      const cleaned = sanitizeForFirestore(resort);
      await setDoc(doc(db, 'resorts', resort.id), cleaned);
      addNotification('New Resort Added', `${resort.name} was saved to Firebase Firestore.`, 'system');
      return true;
    } catch (e) {
      const errInfo = handleFirestoreError(e, OperationType.WRITE, `resorts/${resort.id}`);
      setResorts(prev => [resort, ...prev]);
      addNotification(
        'Firestore Write Error',
        `Resort saved locally. Firebase write issue: ${errInfo.error}. Please check Firestore Rules in Firebase Console.`,
        'system'
      );
      return false;
    }
  };

  const updateResort = async (resort: Resort): Promise<boolean> => {
    try {
      await ensureAnonymousAuth();
      const cleaned = sanitizeForFirestore(resort);
      await setDoc(doc(db, 'resorts', resort.id), cleaned);
      return true;
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `resorts/${resort.id}`);
      setResorts(prev => prev.map(r => (r.id === resort.id ? resort : r)));
      return false;
    }
  };

  const deleteResort = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'resorts', id));
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `resorts/${id}`);
      setResorts(prev => prev.filter(r => r.id !== id));
    }
  };

  const togglePublishResort = async (id: string) => {
    const target = resorts.find(r => r.id === id);
    if (target) {
      const updated = { ...target, isPublished: !target.isPublished };
      try {
        await setDoc(doc(db, 'resorts', id), sanitizeForFirestore(updated));
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `resorts/${id}`);
        setResorts(prev => prev.map(r => (r.id === id ? updated : r)));
      }
    }
  };

  // Homestays Mutations
  const addHomestay = async (homestay: Homestay): Promise<boolean> => {
    try {
      await ensureAnonymousAuth();
      await setDoc(doc(db, 'homestays', homestay.id), sanitizeForFirestore(homestay));
      addNotification('New Homestay Added', `${homestay.name} was added to Firebase.`, 'system');
      return true;
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `homestays/${homestay.id}`);
      setHomestays(prev => [homestay, ...prev]);
      return false;
    }
  };

  const updateHomestay = async (homestay: Homestay): Promise<boolean> => {
    try {
      await ensureAnonymousAuth();
      await setDoc(doc(db, 'homestays', homestay.id), sanitizeForFirestore(homestay));
      return true;
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `homestays/${homestay.id}`);
      setHomestays(prev => prev.map(h => (h.id === homestay.id ? homestay : h)));
      return false;
    }
  };

  const deleteHomestay = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'homestays', id));
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `homestays/${id}`);
      setHomestays(prev => prev.filter(h => h.id !== id));
    }
  };

  const togglePublishHomestay = async (id: string) => {
    const target = homestays.find(h => h.id === id);
    if (target) {
      const updated = { ...target, isPublished: !target.isPublished };
      try {
        await setDoc(doc(db, 'homestays', id), updated);
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `homestays/${id}`);
        setHomestays(prev => prev.map(h => (h.id === id ? updated : h)));
      }
    }
  };

  // Packages Mutations
  const addPackage = async (pkg: TravelPackage) => {
    try {
      await setDoc(doc(db, 'packages', pkg.id), pkg);
      addNotification('New Travel Package', `${pkg.title} created in Firebase.`, 'system');
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `packages/${pkg.id}`);
      setPackages(prev => [pkg, ...prev]);
    }
  };

  const updatePackage = async (pkg: TravelPackage) => {
    try {
      await setDoc(doc(db, 'packages', pkg.id), pkg);
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `packages/${pkg.id}`);
      setPackages(prev => prev.map(p => (p.id === pkg.id ? pkg : p)));
    }
  };

  const deletePackage = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'packages', id));
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `packages/${id}`);
      setPackages(prev => prev.filter(p => p.id !== id));
    }
  };

  const togglePublishPackage = async (id: string) => {
    const target = packages.find(p => p.id === id);
    if (target) {
      const updated = { ...target, isPublished: !target.isPublished };
      try {
        await setDoc(doc(db, 'packages', id), updated);
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `packages/${id}`);
        setPackages(prev => prev.map(p => (p.id === id ? updated : p)));
      }
    }
  };

  // Bookings Mutations
  const addBooking = async (booking: Booking) => {
    try {
      await setDoc(doc(db, 'bookings', booking.id), booking);
      addNotification('New Booking', `Booking ${booking.bookingNumber} saved to Firebase.`, 'booking');
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `bookings/${booking.id}`);
      setBookings(prev => [booking, ...prev]);
    }
  };

  const updateBooking = async (booking: Booking) => {
    try {
      await setDoc(doc(db, 'bookings', booking.id), booking);
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `bookings/${booking.id}`);
      setBookings(prev => prev.map(b => (b.id === booking.id ? booking : b)));
    }
  };

  const deleteBooking = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'bookings', id));
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `bookings/${id}`);
      setBookings(prev => prev.filter(b => b.id !== id));
    }
  };

  const updateBookingStatus = async (id: string, status: BookingStatus) => {
    const target = bookings.find(b => b.id === id);
    if (target) {
      const updated = { ...target, status };
      try {
        await setDoc(doc(db, 'bookings', id), updated);
        addNotification('Booking Status Updated', `Booking status changed to ${status.toUpperCase()}.`, 'booking');
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `bookings/${id}`);
        setBookings(prev => prev.map(b => (b.id === id ? updated : b)));
      }
    }
  };

  const updatePaymentStatus = async (id: string, paymentStatus: PaymentStatus, amountPaid?: number) => {
    const target = bookings.find(b => b.id === id);
    if (target) {
      const newPaid = amountPaid !== undefined ? amountPaid : (paymentStatus === 'paid' ? target.totalAmount : target.amountPaid);
      const updated = { ...target, paymentStatus, amountPaid: newPaid };
      try {
        await setDoc(doc(db, 'bookings', id), updated);
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `bookings/${id}`);
        setBookings(prev => prev.map(b => (b.id === id ? updated : b)));
      }
    }
  };

  const assignRoomToBooking = async (id: string, roomName: string) => {
    const target = bookings.find(b => b.id === id);
    if (target) {
      const updated = { ...target, assignedRoomOrVilla: roomName };
      try {
        await setDoc(doc(db, 'bookings', id), updated);
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `bookings/${id}`);
        setBookings(prev => prev.map(b => (b.id === id ? updated : b)));
      }
    }
  };

  // Customers Mutations
  const updateCustomer = async (customer: Customer) => {
    try {
      await setDoc(doc(db, 'customers', customer.id), customer);
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `customers/${customer.id}`);
      setCustomers(prev => prev.map(c => (c.id === customer.id ? customer : c)));
    }
  };

  const toggleBlockCustomer = async (id: string) => {
    const target = customers.find(c => c.id === id);
    if (target) {
      const updated = { ...target, isBlocked: !target.isBlocked };
      try {
        await setDoc(doc(db, 'customers', id), updated);
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `customers/${id}`);
        setCustomers(prev => prev.map(c => (c.id === id ? updated : c)));
      }
    }
  };

  // Reviews Mutations
  const updateReviewStatus = async (id: string, status: 'approved' | 'rejected') => {
    const target = reviews.find(r => r.id === id);
    if (target) {
      const updated = { ...target, status };
      try {
        await setDoc(doc(db, 'reviews', id), updated);
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `reviews/${id}`);
        setReviews(prev => prev.map(r => (r.id === id ? updated : r)));
      }
    }
  };

  const addAdminReplyToReview = async (id: string, replyText: string) => {
    const target = reviews.find(r => r.id === id);
    if (target) {
      const updated: Review = {
        ...target,
        adminReply: {
          replyText,
          repliedBy: currentUser ? currentUser.name : 'Admin',
          repliedAt: new Date().toLocaleString()
        }
      };
      try {
        await setDoc(doc(db, 'reviews', id), updated);
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `reviews/${id}`);
        setReviews(prev => prev.map(r => (r.id === id ? updated : r)));
      }
    }
  };

  const deleteReview = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'reviews', id));
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `reviews/${id}`);
      setReviews(prev => prev.filter(r => r.id !== id));
    }
  };

  // Coupons Mutations
  const addCoupon = async (coupon: Coupon) => {
    try {
      await setDoc(doc(db, 'coupons', coupon.id), coupon);
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `coupons/${coupon.id}`);
      setCoupons(prev => [coupon, ...prev]);
    }
  };

  const updateCoupon = async (coupon: Coupon) => {
    try {
      await setDoc(doc(db, 'coupons', coupon.id), coupon);
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, `coupons/${coupon.id}`);
      setCoupons(prev => prev.map(c => (c.id === coupon.id ? coupon : c)));
    }
  };

  const deleteCoupon = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'coupons', id));
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `coupons/${id}`);
      setCoupons(prev => prev.filter(c => c.id !== id));
    }
  };

  const toggleCouponActive = async (id: string) => {
    const target = coupons.find(c => c.id === id);
    if (target) {
      const updated = { ...target, active: !target.active };
      try {
        await setDoc(doc(db, 'coupons', id), updated);
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, `coupons/${id}`);
        setCoupons(prev => prev.map(c => (c.id === id ? updated : c)));
      }
    }
  };

  // CMS Mutations
  const updateCMS = async (newCMS: CMSContent) => {
    try {
      await setDoc(doc(db, 'cms', 'main'), newCMS);
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, 'cms/main');
      setCms(newCMS);
    }
  };

  // Settings Mutations
  const updateSettings = async (newSettings: Settings) => {
    try {
      await setDoc(doc(db, 'settings', 'main'), newSettings);
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, 'settings/main');
      setSettings(newSettings);
    }
  };

  // Backup & Restore
  const exportDatabaseJSON = () => {
    const dbDump = {
      resorts,
      homestays,
      packages,
      bookings,
      customers,
      reviews,
      coupons,
      cms,
      settings,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(dbDump, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `CKMStay_Admin_Firebase_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
  };

  const importDatabaseJSON = async (jsonString: string): Promise<boolean> => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.resorts && Array.isArray(parsed.resorts)) {
        for (const r of parsed.resorts) await setDoc(doc(db, 'resorts', r.id), r);
      }
      if (parsed.homestays && Array.isArray(parsed.homestays)) {
        for (const h of parsed.homestays) await setDoc(doc(db, 'homestays', h.id), h);
      }
      if (parsed.packages && Array.isArray(parsed.packages)) {
        for (const p of parsed.packages) await setDoc(doc(db, 'packages', p.id), p);
      }
      if (parsed.bookings && Array.isArray(parsed.bookings)) {
        for (const b of parsed.bookings) await setDoc(doc(db, 'bookings', b.id), b);
      }
      if (parsed.customers && Array.isArray(parsed.customers)) {
        for (const c of parsed.customers) await setDoc(doc(db, 'customers', c.id), c);
      }
      if (parsed.reviews && Array.isArray(parsed.reviews)) {
        for (const rev of parsed.reviews) await setDoc(doc(db, 'reviews', rev.id), rev);
      }
      if (parsed.coupons && Array.isArray(parsed.coupons)) {
        for (const cp of parsed.coupons) await setDoc(doc(db, 'coupons', cp.id), cp);
      }
      if (parsed.cms) await setDoc(doc(db, 'cms', 'main'), parsed.cms);
      if (parsed.settings) await setDoc(doc(db, 'settings', 'main'), parsed.settings);

      addNotification('Database Restored', 'Firebase Firestore updated from JSON backup.', 'system');
      return true;
    } catch (e) {
      console.error('Failed to parse or restore backup JSON to Firebase', e);
      return false;
    }
  };

  const resetToSeedData = async () => {
    try {
      await ensureAnonymousAuth();
      for (const r of INITIAL_RESORTS) await setDoc(doc(db, 'resorts', r.id), sanitizeForFirestore(r));
      for (const h of INITIAL_HOMESTAYS) await setDoc(doc(db, 'homestays', h.id), sanitizeForFirestore(h));
      for (const p of INITIAL_PACKAGES) await setDoc(doc(db, 'packages', p.id), sanitizeForFirestore(p));
      for (const b of INITIAL_BOOKINGS) await setDoc(doc(db, 'bookings', b.id), sanitizeForFirestore(b));
      for (const c of INITIAL_CUSTOMERS) await setDoc(doc(db, 'customers', c.id), sanitizeForFirestore(c));
      for (const rev of INITIAL_REVIEWS) await setDoc(doc(db, 'reviews', rev.id), sanitizeForFirestore(rev));
      for (const cp of INITIAL_COUPONS) await setDoc(doc(db, 'coupons', cp.id), sanitizeForFirestore(cp));
      await setDoc(doc(db, 'cms', 'main'), sanitizeForFirestore(INITIAL_CMS));
      await setDoc(doc(db, 'settings', 'main'), sanitizeForFirestore(INITIAL_SETTINGS));
      for (const n of INITIAL_NOTIFICATIONS) await setDoc(doc(db, 'notifications', n.id), sanitizeForFirestore(n));

      addNotification('Reset System', 'Firestore reset to default seed data.', 'system');
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, 'resetToSeedData');
    }
  };

  const syncAllToFirebase = async (): Promise<{ success: boolean; count: number; error?: string }> => {
    try {
      await ensureAnonymousAuth();
      let count = 0;
      for (const r of resorts) {
        await setDoc(doc(db, 'resorts', r.id), sanitizeForFirestore(r));
        count++;
      }
      for (const h of homestays) {
        await setDoc(doc(db, 'homestays', h.id), sanitizeForFirestore(h));
        count++;
      }
      for (const p of packages) {
        await setDoc(doc(db, 'packages', p.id), sanitizeForFirestore(p));
        count++;
      }
      for (const b of bookings) {
        await setDoc(doc(db, 'bookings', b.id), sanitizeForFirestore(b));
        count++;
      }
      for (const c of customers) {
        await setDoc(doc(db, 'customers', c.id), sanitizeForFirestore(c));
        count++;
      }
      for (const rev of reviews) {
        await setDoc(doc(db, 'reviews', rev.id), sanitizeForFirestore(rev));
        count++;
      }
      for (const cp of coupons) {
        await setDoc(doc(db, 'coupons', cp.id), sanitizeForFirestore(cp));
        count++;
      }
      await setDoc(doc(db, 'cms', 'main'), sanitizeForFirestore(cms));
      count++;
      await setDoc(doc(db, 'settings', 'main'), sanitizeForFirestore(settings));
      count++;

      addNotification('Firebase Sync Complete', `Successfully written ${count} items to Firebase Firestore!`, 'system');
      return { success: true, count };
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      addNotification('Firebase Sync Failed', `Error: ${errMsg}. Check Security Rules in Firebase Console.`, 'system');
      return { success: false, count: 0, error: errMsg };
    }
  };

  return (
    <AdminContext.Provider
      value={{
        currentUser,
        isAuthenticated: true,
        isFirebaseConnected,
        activeRole,
        setActiveRole,
        login,
        loginWithGoogle,
        logout,
        activeTab,
        setActiveTab,
        resorts,
        addResort,
        updateResort,
        deleteResort,
        togglePublishResort,
        homestays,
        addHomestay,
        updateHomestay,
        deleteHomestay,
        togglePublishHomestay,
        packages,
        addPackage,
        updatePackage,
        deletePackage,
        togglePublishPackage,
        bookings,
        addBooking,
        updateBooking,
        deleteBooking,
        updateBookingStatus,
        updatePaymentStatus,
        assignRoomToBooking,
        customers,
        updateCustomer,
        toggleBlockCustomer,
        reviews,
        updateReviewStatus,
        addAdminReplyToReview,
        deleteReview,
        coupons,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        toggleCouponActive,
        cms,
        updateCMS,
        settings,
        updateSettings,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        addNotification,
        syncAllToFirebase,
        exportDatabaseJSON,
        importDatabaseJSON,
        resetToSeedData
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within an AdminProvider');
  return context;
};
