import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
} from 'react';
import {
  UtensilsCrossed,
  ChefHat,
  ShieldCheck,
  LogOut,
  Wifi,
  WifiOff,
  RefreshCw,
  Volume2,
  VolumeX,
  Bell,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Clock,
  Receipt,
  Printer,
  Search,
  BarChart3,
  LayoutGrid,
  Users,
  FileText,
  Download,
  Edit3,
  XCircle,
  Lock,
  Sparkles,
  IndianRupee,
  CreditCard,
  Smartphone,
  Banknote,
  AlertTriangle,
  History,
  Check,
  X,
  Image as ImageIcon,
  TrendingUp,
} from 'lucide-react';

// ============================================================================
// CONSTANTS & SEED DATA (INDIAN RESTAURANT - INR ₹)
// ============================================================================

const CHANNEL_NAME = 'restaurant_os_realtime_sync_v1';
const STORAGE_KEY = 'restaurant_os_state_v1';

const CATEGORIES = [
  'Starters',
  'Main Course',
  'Biryani',
  'Beverages',
  'Desserts',
];

const nowIso = (minsAgo = 0) =>
  new Date(Date.now() - minsAgo * 60000).toISOString();

const SEED_STAFF = [
  {
    id: 'STF-101',
    name: 'Vikram Rao',
    role: 'OWNER',
    pin: '1111',
    passwordHash: 'demo-hash:1111',
    tokenVersion: 1,
    active: true,
    archivedAt: null,
    shift: 'All Day',
    lastActive: 'Just now',
  },
  {
    id: 'STF-102',
    name: 'Arjun Reddy',
    role: 'WAITER',
    pin: '2222',
    passwordHash: 'demo-hash:2222',
    tokenVersion: 1,
    active: true,
    archivedAt: null,
    shift: 'Lunch & Dinner',
    lastActive: '2m ago',
  },
  {
    id: 'STF-103',
    name: 'Priya Nair',
    role: 'WAITER',
    pin: '2223',
    passwordHash: 'demo-hash:2223',
    tokenVersion: 1,
    active: true,
    archivedAt: null,
    shift: 'Dinner',
    lastActive: '5m ago',
  },
  {
    id: 'STF-104',
    name: 'Chef Ramesh',
    role: 'KITCHEN',
    pin: '3333',
    passwordHash: 'demo-hash:3333',
    tokenVersion: 1,
    active: true,
    archivedAt: null,
    shift: 'Main Kitchen',
    lastActive: 'Just now',
  },
  {
    id: 'STF-105',
    name: 'Chef Kavita',
    role: 'KITCHEN',
    pin: '3334',
    passwordHash: 'demo-hash:3334',
    tokenVersion: 1,
    active: false,
    archivedAt: nowIso(180),
    shift: 'Tandoor & Prep',
    lastActive: '2h ago',
  },
];

const SEED_TABLES = Array.from({ length: 12 }, (_, idx) => {
  const num = idx + 1;
  return {
    id: `TBL-${num}`,
    number: num,
    name: `Table ${num}`,
    seats: num <= 4 ? 2 : num <= 9 ? 4 : 6,
    zone: num <= 6 ? 'Main Hall' : num <= 10 ? 'Courtyard' : 'Family Booth',
    status:
      num === 2 || num === 5
        ? 'Occupied'
        : num === 8
        ? 'Billing Pending'
        : 'Available',
    activeOrderId:
      num === 2
        ? 'ORD-1001'
        : num === 5
        ? 'ORD-1002'
        : num === 8
        ? 'ORD-1003'
        : null,
  };
});

const SEED_MENU = [
  {
    id: 'ITM-1',
    name: 'Paneer Tikka',
    category: 'Starters',
    price: 290,
    isVeg: true,
    available: true,
    discountPct: 0,
    description:
      'Charcoal-grilled cottage cheese marinated in hung curd, Kashmiri chilli, and ajwain.',
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=500&q=70',
  },
  {
    id: 'ITM-2',
    name: 'Chicken 65',
    category: 'Starters',
    price: 330,
    isVeg: false,
    available: true,
    discountPct: 0,
    description:
      'Crisp South Indian spiced chicken tossed with curry leaves, green chillies, and garlic.',
    image:
      'https://images.unsplash.com/photo-1610057099443-f4811e1490a4?auto=format&fit=crop&w=500&q=70',
  },
  {
    id: 'ITM-3',
    name: 'Butter Naan',
    category: 'Main Course',
    price: 75,
    isVeg: true,
    available: true,
    discountPct: 0,
    description:
      'Soft leavened tandoor flatbread brushed with cultured white butter.',
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=70',
  },
  {
    id: 'ITM-4',
    name: 'Paneer Butter Masala',
    category: 'Main Course',
    price: 360,
    isVeg: true,
    available: true,
    discountPct: 10,
    description:
      'Velvety tomato-cashew gravy simmered with tender paneer cubes and kasuri methi.',
    image:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=70',
  },
  {
    id: 'ITM-5',
    name: 'Hyderabadi Dum Biryani',
    category: 'Biryani',
    price: 440,
    isVeg: false,
    available: true,
    discountPct: 0,
    description:
      'Aromatic long-grain basmati layered with spiced chicken, saffron milk, and fried onions.',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=70',
  },
  {
    id: 'ITM-6',
    name: 'Subz Handi Biryani',
    category: 'Biryani',
    price: 370,
    isVeg: true,
    available: true,
    discountPct: 0,
    description:
      'Slow-cooked seasonal vegetables and basmati rice infused with whole garam masala.',
    image:
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=500&q=70',
  },
  {
    id: 'ITM-7',
    name: 'Masala Chai',
    category: 'Beverages',
    price: 80,
    isVeg: true,
    available: true,
    discountPct: 0,
    description:
      'Assam CTC tea simmered with crushed cardamom, ginger, and farm-fresh milk.',
    image:
      'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=500&q=70',
  },
  {
    id: 'ITM-8',
    name: 'Mango Lassi',
    category: 'Beverages',
    price: 140,
    isVeg: true,
    available: true,
    discountPct: 0,
    description:
      'Chilled Alphonso mango yogurt smoothie with a hint of rosewater.',
    image:
      'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=500&q=70',
  },
  {
    id: 'ITM-9',
    name: 'Gulab Jamun',
    category: 'Desserts',
    price: 160,
    isVeg: true,
    available: true,
    discountPct: 0,
    description: 'Warm khoya dumplings soaked in saffron-cardamom sugar syrup.',
    image:
      'https://images.unsplash.com/photo-1666190092159-3171a0pg1207?auto=format&fit=crop&w=500&q=70',
  },
];

const SEED_ORDERS = [
  {
    id: 'ORD-1001',
    idempotencyKey: 'seed-1001',
    tableId: 'TBL-2',
    tableNumber: 2,
    waiterId: 'STF-102',
    waiterName: 'Arjun Reddy',
    status: 'Preparing',
    paymentStatus: 'Unpaid',
    createdAt: nowIso(18),
    updatedAt: nowIso(12),
    items: [
      {
        menuItemId: 'ITM-5',
        name: 'Hyderabadi Dum Biryani',
        category: 'Biryani',
        price: 440,
        qty: 2,
        isVeg: false,
        note: 'Less spicy',
      },
      {
        menuItemId: 'ITM-7',
        name: 'Masala Chai',
        category: 'Beverages',
        price: 80,
        qty: 2,
        isVeg: true,
        note: '',
      },
    ],
  },
  {
    id: 'ORD-1002',
    idempotencyKey: 'seed-1002',
    tableId: 'TBL-5',
    tableNumber: 5,
    waiterId: 'STF-103',
    waiterName: 'Priya Nair',
    status: 'Pending',
    paymentStatus: 'Unpaid',
    createdAt: nowIso(6),
    updatedAt: nowIso(6),
    items: [
      {
        menuItemId: 'ITM-1',
        name: 'Paneer Tikka',
        category: 'Starters',
        price: 290,
        qty: 1,
        isVeg: true,
        note: 'Extra cheese',
      },
      {
        menuItemId: 'ITM-4',
        name: 'Paneer Butter Masala',
        category: 'Main Course',
        price: 324,
        qty: 1,
        isVeg: true,
        note: 'No onions',
      },
      {
        menuItemId: 'ITM-3',
        name: 'Butter Naan',
        category: 'Main Course',
        price: 75,
        qty: 3,
        isVeg: true,
        note: '',
      },
    ],
  },
  {
    id: 'ORD-1003',
    idempotencyKey: 'seed-1003',
    tableId: 'TBL-8',
    tableNumber: 8,
    waiterId: 'STF-102',
    waiterName: 'Arjun Reddy',
    status: 'Served',
    paymentStatus: 'Unpaid',
    createdAt: nowIso(45),
    updatedAt: nowIso(15),
    items: [
      {
        menuItemId: 'ITM-6',
        name: 'Subz Handi Biryani',
        category: 'Biryani',
        price: 370,
        qty: 2,
        isVeg: true,
        note: '',
      },
      {
        menuItemId: 'ITM-9',
        name: 'Gulab Jamun',
        category: 'Desserts',
        price: 160,
        qty: 2,
        isVeg: true,
        note: 'Warm',
      },
    ],
  },
  {
    id: 'ORD-0998',
    idempotencyKey: 'seed-0998',
    tableId: 'TBL-4',
    tableNumber: 4,
    waiterId: 'STF-103',
    waiterName: 'Priya Nair',
    status: 'Completed',
    paymentStatus: 'Paid',
    paymentMethod: 'UPI',
    subtotal: 1210,
    discountAmount: 100,
    gstAmount: 55.5,
    totalPaid: 1166,
    createdAt: nowIso(150),
    updatedAt: nowIso(95),
    items: [
      {
        menuItemId: 'ITM-2',
        name: 'Chicken 65',
        category: 'Starters',
        price: 330,
        qty: 1,
        isVeg: false,
        note: '',
      },
      {
        menuItemId: 'ITM-5',
        name: 'Hyderabadi Dum Biryani',
        category: 'Biryani',
        price: 440,
        qty: 2,
        isVeg: false,
        note: '',
      },
    ],
  },
];

const SEED_AUDIT_LOGS = [
  {
    id: 'AUD-1',
    timestamp: nowIso(150),
    actor: 'Priya Nair (WAITER)',
    action: 'PAYMENT_SETTLED',
    detail: 'Settled ORD-0998 via UPI (₹1,166)',
  },
  {
    id: 'AUD-2',
    timestamp: nowIso(45),
    actor: 'Arjun Reddy (WAITER)',
    action: 'ORDER_SUBMITTED',
    detail: 'Submitted ORD-1003 for Table 8',
  },
  {
    id: 'AUD-3',
    timestamp: nowIso(12),
    actor: 'Chef Ramesh (KITCHEN)',
    action: 'STATUS_CHANGED',
    detail: 'ORD-1001 moved to Preparing',
  },
];

const INITIAL_STATE = {
  gstRate: 5, // 5% Indian restaurant GST default
  ownerPassword: '', // Optional strong owner password (fallback to PIN in demo; production uses bcrypt/Argon2)
  ownerTokenVersion: 1,
  tables: SEED_TABLES,
  menu: SEED_MENU,
  orders: SEED_ORDERS,
  staff: SEED_STAFF,
  auditLogs: SEED_AUDIT_LOGS,
  revision: 1,
};

// ============================================================================
// UTILITIES & HELPERS
// ============================================================================

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(Number(amount) || 0));

const computeOrderSubtotal = (order) =>
  (order?.items || []).reduce((sum, item) => sum + item.price * item.qty, 0);

const formatElapsed = (isoString, nowMs) => {
  const diffSec = Math.max(
    0,
    Math.floor((nowMs - new Date(isoString).getTime()) / 1000)
  );
  const mins = Math.floor(diffSec / 60);
  const secs = diffSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const hashDemoCredential = (value) => {
  // Demo-only digest for localStorage persistence; production MUST hash with bcrypt or Argon2 on the server.
  let acc = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    acc ^= value.charCodeAt(i);
    acc = Math.imul(acc, 16777619);
  }
  return `fnv1a:${(acc >>> 0).toString(16)}`;
};

const evaluatePasswordStrength = (pwd) => {
  if (!pwd) return { score: 0, label: 'Empty' };
  let score = 0;
  if (pwd.length >= 8) score += 1;
  if (pwd.length >= 12) score += 1;
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score += 1;
  if (/\d/.test(pwd) || /[^A-Za-z0-9]/.test(pwd)) score += 1;
  const labels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
  return { score, label: labels[score] };
};

const loadPersistedState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_STATE,
      ...parsed,
      tables: Array.isArray(parsed.tables)
        ? parsed.tables
        : INITIAL_STATE.tables,
      menu: Array.isArray(parsed.menu) ? parsed.menu : INITIAL_STATE.menu,
      orders: Array.isArray(parsed.orders)
        ? parsed.orders
        : INITIAL_STATE.orders,
      staff: Array.isArray(parsed.staff)
        ? parsed.staff.map((s) => ({
            tokenVersion: 1,
            archivedAt: null,
            passwordHash: s.passwordHash || hashDemoCredential(s.pin || '0000'),
            ...s,
          }))
        : INITIAL_STATE.staff,
      auditLogs: Array.isArray(parsed.auditLogs)
        ? parsed.auditLogs
        : INITIAL_STATE.auditLogs,
      ownerTokenVersion: parsed.ownerTokenVersion || 1,
    };
  } catch {
    return INITIAL_STATE;
  }
};

// ============================================================================
// ERROR BOUNDARY
// ============================================================================

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error',
    };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-stone-950 text-stone-100 p-6">
          <div className="max-w-md w-full bg-stone-900 border border-red-500/40 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-red-400 font-semibold">
              <AlertTriangle className="w-5 h-5" />
              <span>System Guardrail Triggered</span>
            </div>
            <p className="text-sm text-stone-300">{this.state.message}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-amber-500 text-stone-950 font-semibold text-sm"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const [state, setState] = useState(loadPersistedState);
  const [session, setSession] = useState(null); // { id, name, role }
  const [activeView, setActiveView] = useState('WAITER'); // RBAC-enforced view
  const [isConnected, setIsConnected] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toast, setToast] = useState(null);
  const [nowMs, setNowMs] = useState(Date.now());
  const [receiptOrder, setReceiptOrder] = useState(null);

  // Login form state
  const [loginRole, setLoginRole] = useState('OWNER');
  const [loginPin, setLoginPin] = useState('1111');
  const [loginError, setLoginError] = useState('');
  const sessionRef = useRef(null);

  // Pending queue while disconnected (auto-flushes on reconnect)
  const offlineQueueRef = useRef([]);
  const channelRef = useRef(null);
  const idempotencySetRef = useRef(
    new Set(state.orders.map((o) => o.idempotencyKey).filter(Boolean))
  );
  const prevPendingCountRef = useRef(
    state.orders.filter((o) => o.status === 'Pending').length
  );

  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  const showToast = useCallback((message, tone = 'info') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  // Live elapsed timer tick for KDS
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const enforceSessionRevocation = useCallback(
    (nextState, eventType = null) => {
      const currSession = sessionRef.current;
      if (!currSession) return;

      if (currSession.role === 'OWNER') {
        const currentOwner = nextState.staff.find(
          (s) => s.id === currSession.id
        );
        if (
          !currentOwner ||
          !currentOwner.active ||
          (currentOwner.tokenVersion || 1) !==
            (currSession.tokenVersion || 1) ||
          (nextState.ownerTokenVersion || 1) !== (currSession.tokenVersion || 1)
        ) {
          setSession(null);
          setLoginError(
            'Your owner session was revoked after a security update. Please sign in again.'
          );
          showToast(
            eventType === 'OWNER_PASSWORD_CHANGED'
              ? 'Owner password changed — signed out of stale sessions.'
              : 'Owner session revoked.',
            'warn'
          );
        }
        return;
      }

      const member = nextState.staff.find((s) => s.id === currSession.id);
      if (
        !member ||
        !member.active ||
        (member.tokenVersion || 1) !== (currSession.tokenVersion || 1)
      ) {
        setSession(null);
        setLoginError(
          'Your staff account was deactivated, deleted, or revoked. Please contact the owner.'
        );
        showToast('Session revoked by Owner (STAFF_REVOKED).', 'warn');
      }
    },
    [showToast]
  );

  // BroadcastChannel + localStorage cross-tab/multi-device sync
  useEffect(() => {
    let bc = null;
    try {
      if ('BroadcastChannel' in window) {
        bc = new BroadcastChannel(CHANNEL_NAME);
        channelRef.current = bc;
        bc.onmessage = (event) => {
          const msg = event.data;
          if (!msg) return;
          if (msg.type === 'STATE_SYNC' && msg.payload) {
            setState((prev) => {
              const nextPayload =
                (msg.payload?.revision || 0) >= (prev.revision || 0)
                  ? msg.payload
                  : prev;
              enforceSessionRevocation(nextPayload, msg.eventType || null);
              return nextPayload;
            });
          } else if (
            msg.type === 'STAFF_REVOKED' ||
            msg.type === 'OWNER_PASSWORD_CHANGED'
          ) {
            if (msg.payload) {
              setState(msg.payload);
              enforceSessionRevocation(msg.payload, msg.type);
            }
          }
        };
      }
    } catch {
      // Fallback to storage event
    }

    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setState(parsed);
          enforceSessionRevocation(parsed);
        } catch {
          // Ignore malformed storage event
        }
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      window.removeEventListener('storage', onStorage);
      if (bc) bc.close();
    };
  }, [enforceSessionRevocation]);

  // Commit state mutation with offline queue & BroadcastChannel sync
  const commitMutation = useCallback(
    (mutatorFn, auditEntry = null, broadcastEventType = 'STATE_SYNC') => {
      const apply = (prev) => {
        const next = mutatorFn(prev);
        const logs = auditEntry
          ? [
              {
                id: `AUD-${Date.now()}-${Math.random()
                  .toString(36)
                  .slice(2, 6)}`,
                timestamp: new Date().toISOString(),
                ...auditEntry,
              },
              ...prev.auditLogs,
            ].slice(0, 120)
          : next.auditLogs;

        const finalized = {
          ...next,
          auditLogs: logs,
          revision: (prev.revision || 0) + 1,
        };

        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(finalized));
        } catch {
          // Storage quota fallback
        }

        if (isConnected && channelRef.current) {
          try {
            channelRef.current.postMessage({
              type: 'STATE_SYNC',
              eventType: broadcastEventType,
              payload: finalized,
            });
            if (
              broadcastEventType === 'STAFF_REVOKED' ||
              broadcastEventType === 'OWNER_PASSWORD_CHANGED'
            ) {
              channelRef.current.postMessage({
                type: broadcastEventType,
                payload: finalized,
              });
            }
          } catch {
            // Ignore postMessage failure
          }
        }
        enforceSessionRevocation(finalized, broadcastEventType);
        return finalized;
      };

      if (!isConnected) {
        offlineQueueRef.current.push({
          mutatorFn,
          auditEntry,
          broadcastEventType,
        });
        showToast(
          'Offline mode: action queued for auto-sync on reconnect.',
          'warn'
        );
        return;
      }

      setState(apply);
    },
    [enforceSessionRevocation, isConnected, showToast]
  );

  // Reconnect simulation & flush queued mutations
  const toggleConnection = () => {
    if (!isConnected) {
      setIsConnected(true);
      const queued = [...offlineQueueRef.current];
      offlineQueueRef.current = [];
      if (queued.length > 0) {
        setState((prev) => {
          let curr = prev;
          for (const q of queued) {
            curr = q.mutatorFn(curr);
            if (q.auditEntry) {
              curr = {
                ...curr,
                auditLogs: [
                  {
                    id: `AUD-${Date.now()}-${Math.random()
                      .toString(36)
                      .slice(2, 6)}`,
                    timestamp: new Date().toISOString(),
                    ...q.auditEntry,
                  },
                  ...curr.auditLogs,
                ],
              };
            }
          }
          curr = { ...curr, revision: (curr.revision || 0) + 1 };
          localStorage.setItem(STORAGE_KEY, JSON.stringify(curr));
          channelRef.current?.postMessage({
            type: 'STATE_SYNC',
            payload: curr,
          });
          return curr;
        });
        showToast(
          `Reconnected & synced ${queued.length} queued operation(s).`,
          'success'
        );
      } else {
        showToast('Reconnected to real-time sync bus.', 'success');
      }
    } else {
      setIsConnected(false);
      showToast('Simulated network disconnect. Changes will queue.', 'warn');
    }
  };

  // KDS sound alert when new Pending orders arrive
  useEffect(() => {
    const pendingCount = state.orders.filter(
      (o) => o.status === 'Pending'
    ).length;
    if (
      pendingCount > prevPendingCountRef.current &&
      soundEnabled &&
      session?.role === 'KITCHEN'
    ) {
      playChime();
      showToast('New order arrived in Kitchen Display System!', 'info');
    }
    prevPendingCountRef.current = pendingCount;
  }, [state.orders, soundEnabled, session?.role, showToast]);

  // Sign-in handler with RBAC validation
  const handleLogin = (roleOverride, pinOverride) => {
    const targetRole = roleOverride || loginRole;
    const targetPin = pinOverride || loginPin;
    const trimmed = targetPin.trim();
    const member = state.staff.find((s) => {
      if (s.role !== targetRole || !s.active) return false;
      if (targetRole === 'OWNER' && state.ownerPassword) {
        return s.pin === trimmed || state.ownerPassword === trimmed;
      }
      return s.pin === trimmed;
    });
    if (!member) {
      setLoginError('Invalid credentials or inactive staff account.');
      return;
    }
    setLoginError('');
    setSession({
      id: member.id,
      name: member.name,
      role: member.role,
      tokenVersion: member.tokenVersion || 1,
    });
    setActiveView(member.role);
    showToast(`Signed in as ${member.name} (${member.role})`, 'success');
  };

  const handleQuickSwitch = (role) => {
    const demoMember = state.staff.find((s) => s.role === role && s.active);
    if (!demoMember) {
      showToast(`No active ${role} account available.`, 'warn');
      return;
    }
    setSession({
      id: demoMember.id,
      name: demoMember.name,
      role: demoMember.role,
      tokenVersion: demoMember.tokenVersion || 1,
    });
    setActiveView(demoMember.role);
    showToast(`Switched to ${demoMember.name} (${demoMember.role})`, 'info');
  };

  const handleLogout = () => {
    setSession(null);
    setLoginError('');
  };

  // ==========================================================================
  // SIGN-IN SCREEN
  // ==========================================================================
  if (!session) {
    return (
      <ErrorBoundary>
        <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col justify-between p-4 sm:p-8">
          <header className="max-w-5xl w-full mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-lg tracking-tight">
                  Saffron &amp; Ember OS
                </h1>
                <p className="text-xs text-stone-400">
                  Real-Time Multi-Device Restaurant Platform
                </p>
              </div>
            </div>
            <button
              onClick={toggleConnection}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${
                isConnected
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
              }`}
            >
              {isConnected ? (
                <Wifi className="w-3.5 h-3.5" />
              ) : (
                <WifiOff className="w-3.5 h-3.5" />
              )}
              {isConnected ? 'Sync Online' : 'Offline Queue'}
            </button>
          </header>

          <main className="max-w-5xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-amber-500/15 text-amber-300 border border-amber-500/30">
                <Sparkles className="w-3.5 h-3.5" /> RBAC + BroadcastChannel
                Live Sync
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                One centralized kitchen, waiter &amp; owner workspace.
              </h2>
              <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
                Open this app in multiple browser tabs to test real-time
                synchronization: submit orders as a Waiter, accept &amp; mark
                Ready on Kitchen Display, and monitor GST billing, inventory,
                and audit logs as Owner.
              </p>

              <div className="pt-2 space-y-2">
                <p className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
                  Instant Demo Role Switcher
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    onClick={() => handleQuickSwitch('OWNER')}
                    className="p-3 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-left transition"
                  >
                    <ShieldCheck className="w-4 h-4 text-amber-400 mb-1" />
                    <div className="text-sm font-semibold">Owner / Admin</div>
                    <div className="text-xs text-stone-400">PIN 1111</div>
                  </button>
                  <button
                    onClick={() => handleQuickSwitch('WAITER')}
                    className="p-3 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-left transition"
                  >
                    <UtensilsCrossed className="w-4 h-4 text-sky-400 mb-1" />
                    <div className="text-sm font-semibold">Waiter</div>
                    <div className="text-xs text-stone-400">PIN 2222</div>
                  </button>
                  <button
                    onClick={() => handleQuickSwitch('KITCHEN')}
                    className="p-3 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-left transition"
                  >
                    <ChefHat className="w-4 h-4 text-emerald-400 mb-1" />
                    <div className="text-sm font-semibold">Kitchen Staff</div>
                    <div className="text-xs text-stone-400">PIN 3333</div>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-5 shadow-2xl">
              <div>
                <h3 className="text-lg font-semibold">Role-Based Sign In</h3>
                <p className="text-xs text-stone-400 mt-0.5">
                  Strict access isolation enforces role permissions per session.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'OWNER', label: 'Owner', pin: '1111' },
                  { id: 'WAITER', label: 'Waiter', pin: '2222' },
                  { id: 'KITCHEN', label: 'Kitchen', pin: '3333' },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setLoginRole(r.id);
                      setLoginPin(r.pin);
                      setLoginError('');
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold border transition ${
                      loginRole === r.id
                        ? 'bg-amber-500 text-stone-950 border-amber-400'
                        : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-stone-400 font-medium">
                  Access PIN / Owner Password
                </label>
                <input
                  type="password"
                  value={loginPin}
                  onChange={(e) => setLoginPin(e.target.value)}
                  placeholder="Enter PIN or updated owner password"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              {loginError && (
                <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                  {loginError}
                </div>
              )}

              <button
                onClick={() => handleLogin()}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm transition"
              >
                Enter Dashboard
              </button>
            </div>
          </main>

          <footer className="max-w-5xl w-full mx-auto text-xs text-stone-500 flex justify-between">
            <span>Currency: INR (₹) • 12 Tables • GST Configurable</span>
            <span>Revision #{state.revision || 1}</span>
          </footer>
        </div>
      </ErrorBoundary>
    );
  }

  // RBAC Guardrail: prevent unauthorized dashboard switching
  const canAccessView = (view) => {
    if (session.role === 'OWNER') return true;
    return session.role === view;
  };

  const safeSetView = (view) => {
    if (!canAccessView(view)) {
      showToast(
        `RBAC Blocked: ${session.role} cannot access ${view} dashboard.`,
        'warn'
      );
      return;
    }
    setActiveView(view);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-stone-900/95 backdrop-blur border-b border-stone-800 px-4 py-2.5">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm sm:text-base">
                    Saffron &amp; Ember OS
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {session.role}
                  </span>
                </div>
                <p className="text-[11px] text-stone-400">{session.name}</p>
              </div>
            </div>

            {/* Role Navigation with RBAC badges */}
            <nav className="flex items-center gap-1.5">
              {[
                { id: 'WAITER', label: 'Waiter', icon: UtensilsCrossed },
                { id: 'KITCHEN', label: 'KDS', icon: ChefHat },
                { id: 'OWNER', label: 'Owner', icon: ShieldCheck },
              ].map((tab) => {
                const Icon = tab.icon;
                const allowed = canAccessView(tab.id);
                const active = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => safeSetView(tab.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                      active
                        ? 'bg-amber-500 text-stone-950 border-amber-400'
                        : allowed
                        ? 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
                        : 'bg-stone-950/50 text-stone-600 border-stone-900 cursor-not-allowed'
                    }`}
                    title={allowed ? tab.label : `Locked for ${session.role}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {!allowed && <Lock className="w-3 h-3" />}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleConnection}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border ${
                  isConnected
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                }`}
              >
                {isConnected ? (
                  <Wifi className="w-3.5 h-3.5" />
                ) : (
                  <WifiOff className="w-3.5 h-3.5" />
                )}
                <span className="hidden sm:inline">
                  {isConnected
                    ? 'Synced'
                    : `Queued (${offlineQueueRef.current.length})`}
                </span>
              </button>

              {session.role === 'KITCHEN' && (
                <button
                  onClick={() => setSoundEnabled((s) => !s)}
                  className="p-2 rounded-lg bg-stone-950 border border-stone-800 text-stone-300 hover:text-amber-300"
                  title="Toggle KDS sound alert"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                </button>
              )}

              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs bg-stone-800 hover:bg-stone-700 text-stone-200"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </header>

        {/* Toast Banner */}
        {toast && (
          <div className="fixed bottom-4 right-4 z-50 max-w-sm">
            <div
              className={`px-4 py-3 rounded-xl border shadow-xl text-xs font-medium flex items-center gap-2 ${
                toast.tone === 'success'
                  ? 'bg-emerald-950 border-emerald-500/40 text-emerald-200'
                  : toast.tone === 'warn'
                  ? 'bg-amber-950 border-amber-500/40 text-amber-200'
                  : 'bg-stone-900 border-stone-700 text-stone-100'
              }`}
            >
              <Bell className="w-4 h-4 shrink-0" />
              <span>{toast.message}</span>
            </div>
          </div>
        )}

        {/* Active Dashboard */}
        <main className="flex-1 max-w-[1440px] w-full mx-auto p-4 sm:p-6">
          {activeView === 'WAITER' && (
            <WaiterDashboard
              state={state}
              session={session}
              nowMs={nowMs}
              commitMutation={commitMutation}
              idempotencySetRef={idempotencySetRef}
              showToast={showToast}
              onOpenReceipt={setReceiptOrder}
            />
          )}
          {activeView === 'KITCHEN' && (
            <KitchenDashboard
              state={state}
              session={session}
              nowMs={nowMs}
              commitMutation={commitMutation}
              showToast={showToast}
            />
          )}
          {activeView === 'OWNER' && session.role === 'OWNER' && (
            <OwnerDashboard
              state={state}
              session={session}
              commitMutation={commitMutation}
              showToast={showToast}
              onOpenReceipt={setReceiptOrder}
            />
          )}
        </main>

        {/* Printable Receipt Modal */}
        {receiptOrder && (
          <ReceiptModal
            order={receiptOrder}
            gstRate={state.gstRate}
            onClose={() => setReceiptOrder(null)}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}

// ============================================================================
// 1. WAITER DASHBOARD
// ============================================================================

function WaiterDashboard({
  state,
  session,
  nowMs,
  commitMutation,
  idempotencySetRef,
  showToast,
  onOpenReceipt,
}) {
  const [selectedTableId, setSelectedTableId] = useState(
    state.tables[0]?.id || 'TBL-1'
  );
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]); // { menuItemId, name, category, price, qty, isVeg, note }
  const [tab, setTab] = useState('POS'); // POS | ORDERS

  const selectedTable =
    state.tables.find((t) => t.id === selectedTableId) || state.tables[0];
  const activeOrder = state.orders.find(
    (o) =>
      o.id === selectedTable?.activeOrderId &&
      o.status !== 'Completed' &&
      o.status !== 'Cancelled'
  );

  // Ready order banner notifications for waiter
  const readyOrders = useMemo(
    () =>
      state.orders.filter(
        (o) => o.status === 'Ready' && o.paymentStatus === 'Unpaid'
      ),
    [state.orders]
  );

  const filteredMenu = useMemo(() => {
    return state.menu.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchQ =
        !search.trim() ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchQ;
    });
  }, [state.menu, category, search]);

  const effectivePrice = (item) =>
    item.discountPct
      ? Math.round(item.price * (1 - item.discountPct / 100))
      : item.price;

  const addToCart = (item) => {
    if (!item.available) {
      showToast(`${item.name} is currently unavailable.`, 'warn');
      return;
    }
    const price = effectivePrice(item);
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.menuItemId === item.id && !c.note);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [
        ...prev,
        {
          menuItemId: item.id,
          name: item.name,
          category: item.category,
          price,
          qty: 1,
          isVeg: item.isVeg,
          note: '',
        },
      ];
    });
  };

  const updateCartQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((c, i) => (i === index ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const updateCartNote = (index, note) => {
    setCart((prev) => prev.map((c, i) => (i === index ? { ...c, note } : c)));
  };

  const cartSubtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);

  // Submit new order OR append items to active order with duplicate-order idempotency guard
  const handleSubmitOrder = () => {
    if (!selectedTable || cart.length === 0) return;
    const key = `${selectedTable.id}-${cart
      .map((c) => `${c.menuItemId}:${c.qty}:${c.note}`)
      .join('|')}-${Math.floor(Date.now() / 4000)}`;
    if (idempotencySetRef.current.has(key)) {
      showToast(
        'Duplicate order submission blocked by idempotency guard.',
        'warn'
      );
      return;
    }
    idempotencySetRef.current.add(key);

    if (activeOrder) {
      commitMutation(
        (prev) => ({
          ...prev,
          orders: prev.orders.map((o) =>
            o.id === activeOrder.id
              ? {
                  ...o,
                  status: 'Pending',
                  updatedAt: new Date().toISOString(),
                  items: [...o.items, ...cart],
                }
              : o
          ),
          tables: prev.tables.map((t) =>
            t.id === selectedTable.id ? { ...t, status: 'Occupied' } : t
          ),
        }),
        {
          actor: `${session.name} (WAITER)`,
          action: 'ORDER_APPENDED',
          detail: `Added ${cart.length} item(s) to ${activeOrder.id} (Table ${selectedTable.number})`,
        }
      );
      showToast(
        `Appended items to ${activeOrder.id} & sent to Kitchen!`,
        'success'
      );
    } else {
      const orderId = `ORD-${Math.floor(1004 + Math.random() * 8995)}`;
      const newOrder = {
        id: orderId,
        idempotencyKey: key,
        tableId: selectedTable.id,
        tableNumber: selectedTable.number,
        waiterId: session.id,
        waiterName: session.name,
        status: 'Pending',
        paymentStatus: 'Unpaid',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        items: [...cart],
      };

      commitMutation(
        (prev) => ({
          ...prev,
          orders: [newOrder, ...prev.orders],
          tables: prev.tables.map((t) =>
            t.id === selectedTable.id
              ? { ...t, status: 'Occupied', activeOrderId: orderId }
              : t
          ),
        }),
        {
          actor: `${session.name} (WAITER)`,
          action: 'ORDER_SUBMITTED',
          detail: `Submitted ${orderId} for Table ${selectedTable.number}`,
        }
      );
      showToast(`Order ${orderId} submitted to Kitchen!`, 'success');
    }
    setCart([]);
  };

  const markServed = (orderId) => {
    commitMutation(
      (prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? { ...o, status: 'Served', updatedAt: new Date().toISOString() }
            : o
        ),
      }),
      {
        actor: `${session.name} (WAITER)`,
        action: 'ORDER_SERVED',
        detail: `Marked ${orderId} as Served`,
      }
    );
    showToast(`${orderId} marked as Served.`, 'success');
  };

  const requestBill = (order) => {
    commitMutation(
      (prev) => ({
        ...prev,
        tables: prev.tables.map((t) =>
          t.id === order.tableId ? { ...t, status: 'Billing Pending' } : t
        ),
      }),
      {
        actor: `${session.name} (WAITER)`,
        action: 'BILL_REQUESTED',
        detail: `Billing Pending for Table ${order.tableNumber} (${order.id})`,
      }
    );
    onOpenReceipt(order);
  };

  return (
    <div className="space-y-5">
      {/* Ready Alerts */}
      {readyOrders.length > 0 && (
        <div className="bg-emerald-950/70 border border-emerald-500/40 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-emerald-300 text-xs sm:text-sm font-medium">
            <Bell className="w-4 h-4 shrink-0" />
            <span>
              Kitchen Ready Alert:{' '}
              {readyOrders
                .map((o) => `Table ${o.tableNumber} (${o.id})`)
                .join(', ')}
            </span>
          </div>
          <button
            onClick={() => setTab('ORDERS')}
            className="text-xs px-3 py-1 rounded-lg bg-emerald-500 text-stone-950 font-semibold"
          >
            View Orders
          </button>
        </div>
      )}

      {/* Sub-navigation */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-2">
          <button
            onClick={() => setTab('POS')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border ${
              tab === 'POS'
                ? 'bg-amber-500 text-stone-950 border-amber-400'
                : 'bg-stone-900 text-stone-300 border-stone-800'
            }`}
          >
            Tables &amp; Menu POS
          </button>
          <button
            onClick={() => setTab('ORDERS')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border ${
              tab === 'ORDERS'
                ? 'bg-amber-500 text-stone-950 border-amber-400'
                : 'bg-stone-900 text-stone-300 border-stone-800'
            }`}
          >
            Active &amp; Previous Orders ({state.orders.length})
          </button>
        </div>
        <div className="text-xs text-stone-400">
          Selected:{' '}
          <strong className="text-stone-100">{selectedTable?.name}</strong> (
          {selectedTable?.status})
        </div>
      </div>

      {tab === 'POS' ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          {/* Left: Tables + Menu */}
          <div className="xl:col-span-8 space-y-5">
            {/* 12-Table Grid */}
            <section className="bg-stone-900 border border-stone-800 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4 text-amber-400" /> Restaurant
                  Tables (12)
                </h2>
                <div className="flex gap-3 text-[11px] text-stone-400">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />{' '}
                    Available
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />{' '}
                    Occupied
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />{' '}
                    Billing Pending
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                {state.tables.map((t) => {
                  const isSelected = t.id === selectedTableId;
                  const statusTone =
                    t.status === 'Available'
                      ? 'border-emerald-500/40 bg-emerald-500/5 text-emerald-300'
                      : t.status === 'Billing Pending'
                      ? 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                      : 'border-amber-500/40 bg-amber-500/10 text-amber-300';
                  return (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTableId(t.id)}
                      className={`p-2.5 rounded-xl border text-left transition ${statusTone} ${
                        isSelected
                          ? 'ring-2 ring-amber-400'
                          : 'hover:brightness-110'
                      }`}
                    >
                      <div className="font-bold text-sm text-stone-100">
                        T{t.number}
                      </div>
                      <div className="text-[10px] truncate">{t.status}</div>
                      <div className="text-[10px] text-stone-400">
                        {t.seats} seats
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Menu Catalog */}
            <section className="bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {['All', ...CATEGORIES].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                        category === cat
                          ? 'bg-amber-500 text-stone-950 font-semibold'
                          : 'bg-stone-950 text-stone-300 border border-stone-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="relative w-full sm:w-56">
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search dishes..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-stone-950 border border-stone-800 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredMenu.map((item) => {
                  const price = effectivePrice(item);
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border bg-stone-950 overflow-hidden flex flex-col justify-between ${
                        item.available
                          ? 'border-stone-800'
                          : 'border-stone-900 opacity-60'
                      }`}
                    >
                      <div>
                        <div className="h-28 bg-stone-900 relative overflow-hidden">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-stone-600">
                              <ImageIcon className="w-6 h-6" />
                            </div>
                          )}
                          <span
                            className={`absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold ${
                              item.isVeg
                                ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/40'
                                : 'bg-rose-950/90 text-rose-300 border border-rose-500/40'
                            }`}
                          >
                            {item.isVeg ? 'VEG' : 'NON-VEG'}
                          </span>
                          {item.discountPct > 0 && (
                            <span className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-stone-950">
                              {item.discountPct}% OFF
                            </span>
                          )}
                        </div>
                        <div className="p-3">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-semibold text-sm">
                              {item.name}
                            </h3>
                            <span className="text-sm font-bold text-amber-400 shrink-0">
                              {formatINR(price)}
                            </span>
                          </div>
                          <p className="text-[11px] text-stone-400 line-clamp-2 mt-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <div className="px-3 pb-3">
                        <button
                          disabled={!item.available}
                          onClick={() => addToCart(item)}
                          className="w-full py-1.5 rounded-lg bg-stone-800 hover:bg-amber-500 hover:text-stone-950 disabled:opacity-40 text-xs font-semibold transition"
                        >
                          {item.available ? '+ Add to Order' : 'Unavailable'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right: Cart & Active Table Order */}
          <div className="xl:col-span-4 space-y-4">
            <section className="bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-4 sticky top-20">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div>
                  <h2 className="font-semibold text-sm">
                    {activeOrder
                      ? `Append to ${activeOrder.id}`
                      : `New Order • ${selectedTable?.name}`}
                  </h2>
                  <p className="text-xs text-stone-400">
                    {activeOrder
                      ? `Status: ${activeOrder.status}`
                      : 'Select dishes to send to KDS'}
                  </p>
                </div>
                {activeOrder && (
                  <button
                    onClick={() => requestBill(activeOrder)}
                    className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-semibold flex items-center gap-1"
                  >
                    <Receipt className="w-3.5 h-3.5" /> Bill
                  </button>
                )}
              </div>

              {cart.length === 0 ? (
                <p className="text-xs text-stone-500 py-6 text-center">
                  No items in current ticket. Click dishes to add.
                </p>
              ) : (
                <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                  {cart.map((c, idx) => (
                    <div
                      key={`${c.menuItemId}-${idx}`}
                      className="bg-stone-950 border border-stone-800 rounded-xl p-2.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs font-semibold">
                          {c.name}{' '}
                          <span className="text-stone-400 font-normal">
                            ({formatINR(c.price)})
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => updateCartQty(idx, -1)}
                            className="p-1 rounded bg-stone-800 hover:bg-stone-700"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-5 text-center">
                            {c.qty}
                          </span>
                          <button
                            onClick={() => updateCartQty(idx, 1)}
                            className="p-1 rounded bg-stone-800 hover:bg-stone-700"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <input
                        value={c.note}
                        onChange={(e) => updateCartNote(idx, e.target.value)}
                        placeholder="Special instructions (e.g. less spicy, no onions, extra cheese)"
                        className="w-full px-2.5 py-1.5 rounded-lg bg-stone-900 border border-stone-800 text-[11px] text-stone-200"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-stone-800 pt-3 space-y-2 text-xs">
                <div className="flex justify-between text-stone-400">
                  <span>Ticket Subtotal</span>
                  <span className="text-stone-100 font-semibold">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Est. GST ({state.gstRate}%)</span>
                  <span>{formatINR(cartSubtotal * (state.gstRate / 100))}</span>
                </div>
                <button
                  disabled={cart.length === 0}
                  onClick={handleSubmitOrder}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-stone-950 font-bold text-sm transition"
                >
                  {activeOrder
                    ? 'Send Additional Items to KDS'
                    : 'Submit Order to Kitchen'}
                </button>
              </div>

              {activeOrder && (
                <div className="border-t border-stone-800 pt-3 space-y-2">
                  <div className="text-xs font-semibold text-stone-300 flex items-center justify-between">
                    <span>Active Table Items ({activeOrder.items.length})</span>
                    <span className="text-amber-400">
                      {formatINR(computeOrderSubtotal(activeOrder))}
                    </span>
                  </div>
                  <div className="space-y-1 max-h-36 overflow-y-auto text-xs">
                    {activeOrder.items.map((it, i) => (
                      <div
                        key={i}
                        className="flex justify-between text-stone-400"
                      >
                        <span>
                          {it.qty}x {it.name} {it.note ? `• ${it.note}` : ''}
                        </span>
                        <span>{formatINR(it.price * it.qty)}</span>
                      </div>
                    ))}
                  </div>
                  {activeOrder.status === 'Ready' && (
                    <button
                      onClick={() => markServed(activeOrder.id)}
                      className="w-full py-2 rounded-lg bg-emerald-500 text-stone-950 font-semibold text-xs"
                    >
                      Mark Order as Served
                    </button>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {state.orders.map((order) => (
            <div
              key={order.id}
              className="bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-sm">{order.id}</span>
                  <span className="text-xs text-stone-400 ml-2">
                    Table {order.tableNumber}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-stone-800 text-amber-300">
                  {order.status}
                </span>
              </div>
              <div className="text-xs text-stone-400 flex justify-between">
                <span>Waiter: {order.waiterName}</span>
                <span>Elapsed: {formatElapsed(order.createdAt, nowMs)}</span>
              </div>
              <div className="space-y-1 border-t border-stone-800 pt-2 text-xs">
                {order.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>
                      {it.qty}x {it.name}
                      {it.note ? (
                        <span className="text-amber-300"> ({it.note})</span>
                      ) : (
                        ''
                      )}
                    </span>
                    <span>{formatINR(it.price * it.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-stone-800 pt-2">
                <span className="font-bold text-sm text-amber-400">
                  {formatINR(order.totalPaid || computeOrderSubtotal(order))}
                </span>
                <div className="flex gap-2">
                  {order.status === 'Ready' && (
                    <button
                      onClick={() => markServed(order.id)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500 text-stone-950 text-xs font-semibold"
                    >
                      Serve
                    </button>
                  )}
                  <button
                    onClick={() => onOpenReceipt(order)}
                    className="px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs font-medium"
                  >
                    Receipt
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 2. KITCHEN DISPLAY SYSTEM (KDS)
// ============================================================================

function KitchenDashboard({
  state,
  session,
  nowMs,
  commitMutation,
  showToast,
}) {
  const columns = [
    { key: 'Pending', title: 'New Orders', accent: 'border-amber-500/40' },
    {
      key: 'Preparing',
      title: 'Preparing Orders',
      accent: 'border-sky-500/40',
    },
    { key: 'Ready', title: 'Ready Orders', accent: 'border-emerald-500/40' },
    {
      key: 'Completed',
      title: 'Completed / Archived',
      accent: 'border-stone-700',
    },
  ];

  const transitionOrder = (order, nextStatus) => {
    commitMutation(
      (prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === order.id
            ? { ...o, status: nextStatus, updatedAt: new Date().toISOString() }
            : o
        ),
      }),
      {
        actor: `${session.name} (KITCHEN)`,
        action: 'KDS_STATUS_UPDATE',
        detail: `${order.id} (Table ${order.tableNumber}) -> ${nextStatus}`,
      }
    );
    showToast(`${order.id} moved to ${nextStatus}`, 'success');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-emerald-400" /> Kitchen Display
            System (KDS)
          </h1>
          <p className="text-xs text-stone-400">
            Zero revenue or menu access • Real-time order tickets &amp; elapsed
            timers
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map((col) => {
          const orders = state.orders.filter((o) =>
            col.key === 'Completed'
              ? o.status === 'Completed' || o.status === 'Served'
              : o.status === col.key
          );
          return (
            <section
              key={col.key}
              className={`bg-stone-900 border ${col.accent} rounded-2xl p-3.5 space-y-3 min-h-[420px]`}
            >
              <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                <h2 className="font-semibold text-sm">{col.title}</h2>
                <span className="px-2 py-0.5 rounded-full text-xs bg-stone-800 font-bold">
                  {orders.length}
                </span>
              </div>

              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-stone-950 border border-stone-800 rounded-xl p-3 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-stone-950 font-extrabold text-sm">
                        TABLE {order.tableNumber}
                      </span>
                      <span className="text-xs font-mono text-stone-300 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        {formatElapsed(order.createdAt, nowMs)}
                      </span>
                    </div>

                    <div className="flex justify-between text-[11px] text-stone-400">
                      <span>{order.id}</span>
                      <span>
                        {new Date(order.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    <div className="space-y-1.5 border-t border-stone-800 pt-2">
                      {order.items.map((it, idx) => (
                        <div key={idx} className="text-xs">
                          <div className="flex items-center justify-between font-semibold">
                            <span>
                              {it.qty}× {it.name}
                            </span>
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded ${
                                it.isVeg
                                  ? 'bg-emerald-500/15 text-emerald-300'
                                  : 'bg-rose-500/15 text-rose-300'
                              }`}
                            >
                              {it.isVeg ? 'Veg' : 'Non-Veg'}
                            </span>
                          </div>
                          {it.note && (
                            <div className="text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded px-2 py-0.5 mt-1">
                              Note: {it.note}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="pt-1 flex gap-2">
                      {order.status === 'Pending' && (
                        <button
                          onClick={() => transitionOrder(order, 'Preparing')}
                          className="w-full py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-stone-950 font-bold text-xs"
                        >
                          Accept → Preparing
                        </button>
                      )}
                      {order.status === 'Preparing' && (
                        <button
                          onClick={() => transitionOrder(order, 'Ready')}
                          className="w-full py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs"
                        >
                          Mark Ready
                        </button>
                      )}
                      {order.status === 'Ready' && (
                        <button
                          onClick={() => transitionOrder(order, 'Completed')}
                          className="w-full py-2 rounded-lg bg-stone-700 hover:bg-stone-600 text-stone-100 font-semibold text-xs"
                        >
                          Complete &amp; Archive
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 3. OWNER / ADMIN DASHBOARD
// ============================================================================

function OwnerDashboard({
  state,
  session,
  commitMutation,
  showToast,
  onOpenReceipt,
}) {
  const [section, setSection] = useState('OVERVIEW'); // OVERVIEW | ORDERS | MENU | TABLES | BILLING | REPORTS | STAFF | SETTINGS
  const [settingsTab, setSettingsTab] = useState('SECURITY');

  // Filters for Orders
  const [statusFilter, setStatusFilter] = useState('All');
  const [tableFilter, setTableFilter] = useState('All');
  const [waiterFilter, setWaiterFilter] = useState('All');

  // Menu form state
  const [editingItem, setEditingItem] = useState(null);
  const [menuForm, setMenuForm] = useState({
    name: '',
    category: 'Starters',
    price: 250,
    isVeg: true,
    available: true,
    discountPct: 0,
    description: '',
    image: '',
  });

  // Table form state
  const [newTableSeats, setNewTableSeats] = useState(4);
  const [newTableZone, setNewTableZone] = useState('Main Hall');

  // Billing settlement state
  const [discountInput, setDiscountInput] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [gstInput, setGstInput] = useState(state.gstRate);

  // Staff form state
  const [newStaff, setNewStaff] = useState({
    name: '',
    role: 'WAITER',
    pin: '4444',
  });
  const [staffRoleFilter, setStaffRoleFilter] = useState('ALL'); // ALL | WAITER | KITCHEN
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteConfirmName, setDeleteConfirmName] = useState('');

  // Owner Security / Change Password form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordFeedback, setPasswordFeedback] = useState({
    type: '',
    text: '',
  });

  // KPI calculations
  const kpis = useMemo(() => {
    const paidOrders = state.orders.filter((o) => o.paymentStatus === 'Paid');
    const revenueToday = paidOrders.reduce(
      (sum, o) => sum + (o.totalPaid || computeOrderSubtotal(o)),
      0
    );
    const totalOrders = state.orders.length;
    const occupiedTables = state.tables.filter(
      (t) => t.status !== 'Available'
    ).length;
    const availableTables = state.tables.length - occupiedTables;
    const pendingOrders = state.orders.filter(
      (o) => o.status === 'Pending' || o.status === 'Preparing'
    ).length;
    const completedOrders = state.orders.filter(
      (o) => o.status === 'Completed'
    ).length;
    const avgOrderValue = paidOrders.length
      ? revenueToday / paidOrders.length
      : 0;

    // Item popularity
    const counts = {};
    state.orders.forEach((o) =>
      o.items.forEach((it) => {
        counts[it.name] = (counts[it.name] || 0) + it.qty;
      })
    );
    const rankedItems = Object.entries(counts).sort((a, b) => b[1] - a[1]);

    // Waiter performance
    const waiterSales = {};
    state.orders.forEach((o) => {
      waiterSales[o.waiterName] =
        (waiterSales[o.waiterName] || 0) + computeOrderSubtotal(o);
    });

    // Payment breakdown
    const payBreakdown = { UPI: 0, Cash: 0, Card: 0 };
    paidOrders.forEach((o) => {
      const m = o.paymentMethod || 'UPI';
      payBreakdown[m] =
        (payBreakdown[m] || 0) + (o.totalPaid || computeOrderSubtotal(o));
    });

    return {
      revenueToday,
      totalOrders,
      occupiedTables,
      availableTables,
      pendingOrders,
      completedOrders,
      avgOrderValue,
      rankedItems,
      waiterSales,
      payBreakdown,
    };
  }, [state.orders, state.tables]);

  // CSV Export
  const exportCSV = () => {
    const headers = [
      'OrderID',
      'Table',
      'Waiter',
      'Status',
      'PaymentStatus',
      'Method',
      'Total',
    ];
    const rows = state.orders.map((o) => [
      o.id,
      o.tableNumber,
      o.waiterName,
      o.status,
      o.paymentStatus,
      o.paymentMethod || '-',
      o.totalPaid || computeOrderSubtotal(o),
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `restaurant-report-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('CSV report exported.', 'success');
  };

  // Menu CRUD
  const saveMenuItem = (e) => {
    e.preventDefault();
    if (!menuForm.name.trim()) return;
    if (editingItem) {
      commitMutation(
        (prev) => ({
          ...prev,
          menu: prev.menu.map((m) =>
            m.id === editingItem.id ? { ...editingItem, ...menuForm } : m
          ),
        }),
        {
          actor: `${session.name} (OWNER)`,
          action: 'MENU_UPDATED',
          detail: `Updated ${menuForm.name} (₹${menuForm.price})`,
        }
      );
      setEditingItem(null);
      showToast('Menu item updated & synced to waiters.', 'success');
    } else {
      const created = { ...menuForm, id: `ITM-${Date.now()}` };
      commitMutation((prev) => ({ ...prev, menu: [created, ...prev.menu] }), {
        actor: `${session.name} (OWNER)`,
        action: 'MENU_CREATED',
        detail: `Added ${created.name} (₹${created.price})`,
      });
      showToast('Menu item added & synced to waiters.', 'success');
    }
    setMenuForm({
      name: '',
      category: 'Starters',
      price: 250,
      isVeg: true,
      available: true,
      discountPct: 0,
      description: '',
      image: '',
    });
  };

  const deleteMenuItem = (item) => {
    commitMutation(
      (prev) => ({ ...prev, menu: prev.menu.filter((m) => m.id !== item.id) }),
      {
        actor: `${session.name} (OWNER)`,
        action: 'MENU_DELETED',
        detail: `Deleted ${item.name}`,
      }
    );
    showToast(`Deleted ${item.name}.`, 'info');
  };

  // Table CRUD
  const addTable = () => {
    const nextNum = Math.max(0, ...state.tables.map((t) => t.number)) + 1;
    const tbl = {
      id: `TBL-${nextNum}`,
      number: nextNum,
      name: `Table ${nextNum}`,
      seats: Number(newTableSeats) || 4,
      zone: newTableZone,
      status: 'Available',
      activeOrderId: null,
    };
    commitMutation((prev) => ({ ...prev, tables: [...prev.tables, tbl] }), {
      actor: `${session.name} (OWNER)`,
      action: 'TABLE_ADDED',
      detail: `Added Table ${nextNum}`,
    });
    showToast(`Table ${nextNum} added.`, 'success');
  };

  const resetTable = (table) => {
    commitMutation(
      (prev) => ({
        ...prev,
        tables: prev.tables.map((t) =>
          t.id === table.id
            ? { ...t, status: 'Available', activeOrderId: null }
            : t
        ),
      }),
      {
        actor: `${session.name} (OWNER)`,
        action: 'TABLE_RESET',
        detail: `Reset Table ${table.number}`,
      }
    );
    showToast(`Table ${table.number} reset to Available.`, 'success');
  };

  // Cancel order with audit log
  const cancelOrder = (order) => {
    commitMutation(
      (prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === order.id ? { ...o, status: 'Cancelled' } : o
        ),
        tables: prev.tables.map((t) =>
          t.id === order.tableId
            ? { ...t, status: 'Available', activeOrderId: null }
            : t
        ),
      }),
      {
        actor: `${session.name} (OWNER)`,
        action: 'ORDER_CANCELLED',
        detail: `Cancelled ${order.id} (Table ${order.tableNumber})`,
      }
    );
    showToast(`Order ${order.id} cancelled & logged.`, 'warn');
  };

  // Settle Bill
  const settleOrder = (order) => {
    const subtotal = computeOrderSubtotal(order);
    const discountAmt = Math.min(subtotal, Number(discountInput) || 0);
    const taxable = Math.max(0, subtotal - discountAmt);
    const gstAmt = (taxable * state.gstRate) / 100;
    const totalPaid = Math.round(taxable + gstAmt);

    commitMutation(
      (prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === order.id
            ? {
                ...o,
                status: 'Completed',
                paymentStatus: 'Paid',
                paymentMethod,
                subtotal,
                discountAmount: discountAmt,
                gstAmount: gstAmt,
                totalPaid,
              }
            : o
        ),
        tables: prev.tables.map((t) =>
          t.id === order.tableId
            ? { ...t, status: 'Available', activeOrderId: null }
            : t
        ),
      }),
      {
        actor: `${session.name} (OWNER)`,
        action: 'PAYMENT_SETTLED',
        detail: `Settled ${order.id} via ${paymentMethod} (${formatINR(
          totalPaid
        )})`,
      }
    );
    setDiscountInput(0);
    showToast(
      `Bill settled for ${order.id} (${formatINR(totalPaid)}).`,
      'success'
    );
  };

  const updateGstRate = () => {
    const rate = Math.max(0, Math.min(28, Number(gstInput) || 0));
    commitMutation((prev) => ({ ...prev, gstRate: rate }), {
      actor: `${session.name} (OWNER)`,
      action: 'GST_UPDATED',
      detail: `GST set to ${rate}%`,
    });
    showToast(`GST rate updated to ${rate}%.`, 'success');
  };

  const createStaff = (e) => {
    e.preventDefault();
    if (!newStaff.name.trim()) return;
    const member = {
      id: `STF-${Date.now().toString().slice(-4)}`,
      name: newStaff.name.trim(),
      role: newStaff.role,
      pin: newStaff.pin.trim() || '4444',
      active: true,
      shift: 'Assigned',
      lastActive: 'Just created',
    };
    commitMutation((prev) => ({ ...prev, staff: [...prev.staff, member] }), {
      actor: `${session.name} (OWNER)`,
      action: 'STAFF_CREATED',
      detail: `Created ${member.name} (${member.role})`,
    });
    setNewStaff({ name: '', role: 'WAITER', pin: '4444' });
    showToast('Staff account created.', 'success');
  };

  const toggleStaffActive = (member) => {
    const nextActive = !member.active;
    if (!nextActive && member.role === 'OWNER') {
      const activeOwners = state.staff.filter(
        (s) => s.role === 'OWNER' && s.active
      );
      if (activeOwners.length <= 1) {
        showToast(
          'Safety lock: You cannot deactivate the last active Owner account.',
          'warn'
        );
        return;
      }
    }
    commitMutation(
      (prev) => ({
        ...prev,
        staff: prev.staff.map((s) =>
          s.id === member.id
            ? {
                ...s,
                active: nextActive,
                archivedAt: nextActive ? null : new Date().toISOString(),
                tokenVersion: (s.tokenVersion || 1) + 1,
              }
            : s
        ),
      }),
      {
        actor: `${session.name} (OWNER)`,
        action: nextActive ? 'STAFF_REACTIVATED' : 'STAFF_DEACTIVATED',
        detail: `${member.name} (${member.role}) set to ${
          nextActive ? 'Active' : 'Inactive'
        }; tokenVersion bumped`,
      },
      nextActive ? 'STATE_SYNC' : 'STAFF_REVOKED'
    );
    showToast(
      nextActive
        ? `${member.name} reactivated.`
        : `${member.name} deactivated & sessions revoked.`,
      nextActive ? 'success' : 'warn'
    );
  };

  const confirmHardDeleteStaff = () => {
    if (!deleteTarget || deleteConfirmName !== deleteTarget.name) return;
    const target = deleteTarget;

    commitMutation(
      (prev) => ({
        ...prev,
        // Preserve historical waiterName snapshot and detach foreign-key-like waiterId reference
        orders: prev.orders.map((o) =>
          o.waiterId === target.id ? { ...o, waiterId: null } : o
        ),
        staff: prev.staff.filter((s) => s.id !== target.id),
      }),
      {
        actor: `${session.name} (OWNER)`,
        action: 'STAFF_DELETED',
        detail: `Permanently deleted ${target.name} (${target.role}, ${target.id}); detached historical order references`,
      },
      'STAFF_REVOKED'
    );
    setDeleteTarget(null);
    setDeleteConfirmName('');
    showToast(`${target.name} permanently removed & sessions revoked.`, 'warn');
  };

  const handleOwnerPasswordChange = (e) => {
    e.preventDefault();
    const ownerRecord = state.staff.find(
      (s) => s.id === session.id && s.role === 'OWNER'
    );
    if (!ownerRecord) {
      setPasswordFeedback({ type: 'error', text: 'Owner account not found.' });
      return;
    }

    const currTrimmed = currentPassword.trim();
    const validCurrent =
      currTrimmed === ownerRecord.pin ||
      (state.ownerPassword && currTrimmed === state.ownerPassword);

    if (!validCurrent) {
      setPasswordFeedback({
        type: 'error',
        text: 'Current password/PIN verification failed.',
      });
      return;
    }
    if (newPassword.length < 8) {
      setPasswordFeedback({
        type: 'error',
        text: 'New password must be at least 8 characters.',
      });
      return;
    }
    if (newPassword === currTrimmed) {
      setPasswordFeedback({
        type: 'error',
        text: 'New password must differ from current credential.',
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordFeedback({
        type: 'error',
        text: 'Password confirmation does not match.',
      });
      return;
    }

    const nextHash = hashDemoCredential(newPassword);
    commitMutation(
      (prev) => ({
        ...prev,
        ownerPassword: newPassword,
        ownerTokenVersion: (prev.ownerTokenVersion || 1) + 1,
        staff: prev.staff.map((s) =>
          s.id === ownerRecord.id
            ? {
                ...s,
                passwordHash: nextHash,
                tokenVersion: (s.tokenVersion || 1) + 1,
              }
            : s
        ),
      }),
      {
        actor: `${session.name} (OWNER)`,
        action: 'OWNER_PASSWORD_CHANGED',
        detail: `Updated owner credential hash (${nextHash}) & revoked stale sessions`,
      },
      'OWNER_PASSWORD_CHANGED'
    );

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordFeedback({
      type: 'success',
      text: 'Owner password updated, stale sessions revoked, and audit log recorded.',
    });
    showToast('Owner password changed & synced.', 'success');
  };

  const filteredOrders = state.orders.filter((o) => {
    if (statusFilter !== 'All' && o.status !== statusFilter) return false;
    if (tableFilter !== 'All' && String(o.tableNumber) !== tableFilter)
      return false;
    if (waiterFilter !== 'All' && o.waiterName !== waiterFilter) return false;
    return true;
  });

  const revenueSeries = [
    { label: 'Mon', val: 14200 },
    { label: 'Tue', val: 16800 },
    { label: 'Wed', val: 15100 },
    { label: 'Thu', val: 19400 },
    { label: 'Fri', val: 24900 },
    { label: 'Sat', val: 28600 + kpis.revenueToday },
    { label: 'Sun', val: 22100 },
  ];
  const maxRev = Math.max(...revenueSeries.map((r) => r.val), 1);

  return (
    <div className="space-y-5">
      {/* Owner Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'OVERVIEW', label: 'Overview', icon: BarChart3 },
          { id: 'ORDERS', label: 'Orders', icon: FileText },
          { id: 'MENU', label: 'Menu CRUD', icon: UtensilsCrossed },
          { id: 'TABLES', label: 'Tables', icon: LayoutGrid },
          { id: 'BILLING', label: 'Billing & GST', icon: Receipt },
          { id: 'REPORTS', label: 'Reports & Audit', icon: Download },
          { id: 'STAFF', label: 'Staff & RBAC', icon: Users },
          { id: 'SETTINGS', label: 'Settings', icon: Lock },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setSection(t.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                section === t.id
                  ? 'bg-amber-500 text-stone-950 border-amber-400'
                  : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* OVERVIEW */}
      {section === 'OVERVIEW' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              {
                label: 'Revenue Today',
                value: formatINR(kpis.revenueToday),
                icon: IndianRupee,
              },
              {
                label: 'Total Orders',
                value: kpis.totalOrders,
                icon: FileText,
              },
              {
                label: 'Avg Order Value',
                value: formatINR(kpis.avgOrderValue),
                icon: TrendingUp,
              },
              {
                label: 'Tables (Occ / Avail)',
                value: `${kpis.occupiedTables} / ${kpis.availableTables}`,
                icon: LayoutGrid,
              },
              {
                label: 'Pending / Prep',
                value: kpis.pendingOrders,
                icon: Clock,
              },
              {
                label: 'Completed',
                value: kpis.completedOrders,
                icon: CheckCircle2,
              },
              {
                label: 'UPI Revenue',
                value: formatINR(kpis.payBreakdown.UPI),
                icon: Smartphone,
              },
              {
                label: 'Card + Cash',
                value: formatINR(
                  kpis.payBreakdown.Card + kpis.payBreakdown.Cash
                ),
                icon: CreditCard,
              },
            ].map((k, i) => {
              const Icon = k.icon;
              return (
                <div
                  key={i}
                  className="bg-stone-900 border border-stone-800 rounded-2xl p-4"
                >
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span>{k.label}</span>
                    <Icon className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-xl font-bold mt-1.5">{k.value}</div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* SVG Weekly Revenue Chart */}
            <div className="lg:col-span-2 bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm">
                  Weekly Revenue Trend (INR ₹)
                </h3>
                <span className="text-xs text-emerald-400">Live Synced</span>
              </div>
              <svg viewBox="0 0 560 200" className="w-full h-48">
                {revenueSeries.map((d, i) => {
                  const barH = Math.max(12, (d.val / maxRev) * 140);
                  const x = 32 + i * 74;
                  const y = 160 - barH;
                  return (
                    <g key={d.label}>
                      <rect
                        x={x}
                        y={y}
                        width={42}
                        height={barH}
                        rx={8}
                        className="fill-amber-500/85"
                      />
                      <text
                        x={x + 21}
                        y={182}
                        textAnchor="middle"
                        className="fill-stone-400 text-[11px]"
                      >
                        {d.label}
                      </text>
                      <text
                        x={x + 21}
                        y={y - 6}
                        textAnchor="middle"
                        className="fill-stone-200 text-[10px]"
                      >
                        ₹{Math.round(d.val / 1000)}k
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Popular Items & Waiter Performance */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-4">
              <h3 className="font-semibold text-sm">Top Selling Dishes</h3>
              <div className="space-y-2 text-xs">
                {kpis.rankedItems.slice(0, 5).map(([name, qty]) => (
                  <div key={name} className="flex justify-between">
                    <span className="text-stone-200">{name}</span>
                    <span className="font-bold text-amber-400">{qty} sold</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-stone-800 pt-3 space-y-2 text-xs">
                <div className="font-semibold text-stone-300">
                  Waiter Performance
                </div>
                {Object.entries(kpis.waiterSales).map(([name, amt]) => (
                  <div key={name} className="flex justify-between">
                    <span className="text-stone-400">{name}</span>
                    <span className="text-emerald-300 font-semibold">
                      {formatINR(amt)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ORDERS */}
      {section === 'ORDERS' && (
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-4">
          <div className="flex flex-wrap gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-stone-950 border border-stone-800 text-xs"
            >
              {[
                'All',
                'Pending',
                'Preparing',
                'Ready',
                'Served',
                'Completed',
                'Cancelled',
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select
              value={tableFilter}
              onChange={(e) => setTableFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-stone-950 border border-stone-800 text-xs"
            >
              <option value="All">All Tables</option>
              {state.tables.map((t) => (
                <option key={t.id} value={String(t.number)}>
                  Table {t.number}
                </option>
              ))}
            </select>
            <select
              value={waiterFilter}
              onChange={(e) => setWaiterFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-stone-950 border border-stone-800 text-xs"
            >
              <option value="All">All Waiters</option>
              {[...new Set(state.orders.map((o) => o.waiterName))].map((w) => (
                <option key={w}>{w}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-stone-400 border-b border-stone-800">
                <tr>
                  <th className="py-2 pr-3">Order</th>
                  <th className="py-2 pr-3">Table</th>
                  <th className="py-2 pr-3">Waiter</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 pr-3">Payment</th>
                  <th className="py-2 pr-3">Total</th>
                  <th className="py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/60">
                {filteredOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-2.5 pr-3 font-semibold">{o.id}</td>
                    <td className="py-2.5 pr-3">T{o.tableNumber}</td>
                    <td className="py-2.5 pr-3">{o.waiterName}</td>
                    <td className="py-2.5 pr-3">{o.status}</td>
                    <td className="py-2.5 pr-3">{o.paymentStatus}</td>
                    <td className="py-2.5 pr-3 text-amber-400 font-semibold">
                      {formatINR(o.totalPaid || computeOrderSubtotal(o))}
                    </td>
                    <td className="py-2.5 text-right space-x-2">
                      <button
                        onClick={() => onOpenReceipt(o)}
                        className="px-2 py-1 rounded bg-stone-800 hover:bg-stone-700"
                      >
                        Receipt
                      </button>
                      {o.status !== 'Cancelled' &&
                        o.paymentStatus !== 'Paid' && (
                          <button
                            onClick={() => cancelOrder(o)}
                            className="px-2 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30"
                          >
                            Cancel
                          </button>
                        )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MENU CRUD */}
      {section === 'MENU' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <form
            onSubmit={saveMenuItem}
            className="bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-3"
          >
            <h3 className="font-semibold text-sm">
              {editingItem ? `Edit: ${editingItem.name}` : 'Add Menu Item'}
            </h3>
            <input
              required
              value={menuForm.name}
              onChange={(e) =>
                setMenuForm({ ...menuForm, name: e.target.value })
              }
              placeholder="Dish name"
              className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={menuForm.category}
                onChange={(e) =>
                  setMenuForm({ ...menuForm, category: e.target.value })
                }
                className="px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                value={menuForm.price}
                onChange={(e) =>
                  setMenuForm({ ...menuForm, price: Number(e.target.value) })
                }
                placeholder="Price (INR)"
                className="px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min={0}
                max={80}
                value={menuForm.discountPct}
                onChange={(e) =>
                  setMenuForm({
                    ...menuForm,
                    discountPct: Number(e.target.value),
                  })
                }
                placeholder="Discount %"
                className="px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
              />
              <select
                value={menuForm.isVeg ? 'VEG' : 'NONVEG'}
                onChange={(e) =>
                  setMenuForm({ ...menuForm, isVeg: e.target.value === 'VEG' })
                }
                className="px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
              >
                <option value="VEG">Vegetarian</option>
                <option value="NONVEG">Non-Vegetarian</option>
              </select>
            </div>
            <input
              value={menuForm.image}
              onChange={(e) =>
                setMenuForm({ ...menuForm, image: e.target.value })
              }
              placeholder="Image URL (optional)"
              className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
            />
            <textarea
              rows={2}
              value={menuForm.description}
              onChange={(e) =>
                setMenuForm({ ...menuForm, description: e.target.value })
              }
              placeholder="Description"
              className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
            />
            <label className="flex items-center gap-2 text-xs text-stone-300">
              <input
                type="checkbox"
                checked={menuForm.available}
                onChange={(e) =>
                  setMenuForm({ ...menuForm, available: e.target.checked })
                }
              />
              Available on Waiter POS
            </label>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 py-2 rounded-lg bg-amber-500 text-stone-950 font-bold text-xs"
              >
                {editingItem ? 'Save Changes' : 'Add Dish'}
              </button>
              {editingItem && (
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-3 py-2 rounded-lg bg-stone-800 text-xs"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {state.menu.map((m) => (
              <div
                key={m.id}
                className="bg-stone-900 border border-stone-800 rounded-xl p-3 flex justify-between items-start gap-2"
              >
                <div>
                  <div className="font-semibold text-sm flex items-center gap-2">
                    {m.name}
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-800 text-amber-300">
                      {m.category}
                    </span>
                  </div>
                  <div className="text-xs text-stone-400 mt-0.5">
                    {formatINR(m.price)} • {m.isVeg ? 'Veg' : 'Non-Veg'} •{' '}
                    {m.available ? 'Available' : 'Sold Out'}
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => {
                      setEditingItem(m);
                      setMenuForm(m);
                    }}
                    className="p-1.5 rounded bg-stone-800 hover:bg-stone-700"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteMenuItem(m)}
                    className="p-1.5 rounded bg-rose-500/20 text-rose-300"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TABLES */}
      {section === 'TABLES' && (
        <div className="space-y-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex flex-wrap items-center gap-3">
            <select
              value={newTableSeats}
              onChange={(e) => setNewTableSeats(e.target.value)}
              className="px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
            >
              <option value={2}>2 Seats</option>
              <option value={4}>4 Seats</option>
              <option value={6}>6 Seats</option>
              <option value={8}>8 Seats</option>
            </select>
            <input
              value={newTableZone}
              onChange={(e) => setNewTableZone(e.target.value)}
              className="px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
              placeholder="Zone"
            />
            <button
              onClick={addTable}
              className="px-4 py-2 rounded-lg bg-amber-500 text-stone-950 font-semibold text-xs"
            >
              + Add Table
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {state.tables.map((t) => (
              <div
                key={t.id}
                className="bg-stone-900 border border-stone-800 rounded-xl p-3.5 space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm">{t.name}</span>
                  <span className="text-[11px] text-amber-300">{t.status}</span>
                </div>
                <div className="text-xs text-stone-400">
                  {t.seats} seats • {t.zone}
                </div>
                <button
                  onClick={() => resetTable(t)}
                  className="w-full py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-xs font-medium flex items-center justify-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Table
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BILLING & GST */}
      {section === 'BILLING' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-3">
            <h3 className="font-semibold text-sm">
              GST &amp; Settlement Controls
            </h3>
            <div className="flex gap-2">
              <input
                type="number"
                value={gstInput}
                onChange={(e) => setGstInput(e.target.value)}
                className="w-24 px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
              />
              <button
                onClick={updateGstRate}
                className="px-3 py-2 rounded-lg bg-amber-500 text-stone-950 font-semibold text-xs"
              >
                Update GST %
              </button>
            </div>
            <div className="space-y-1.5 text-xs">
              <label className="text-stone-400">Discount (INR ₹)</label>
              <input
                type="number"
                min={0}
                value={discountInput}
                onChange={(e) => setDiscountInput(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-800"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['UPI', 'Cash', 'Card'].map((m) => (
                <button
                  key={m}
                  onClick={() => setPaymentMethod(m)}
                  className={`py-2 rounded-lg text-xs font-semibold border ${
                    paymentMethod === m
                      ? 'bg-emerald-500 text-stone-950 border-emerald-400'
                      : 'bg-stone-950 border-stone-800'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-3">
            <h3 className="font-semibold text-sm">
              Unpaid &amp; Pending Bills
            </h3>
            {state.orders
              .filter(
                (o) => o.paymentStatus === 'Unpaid' && o.status !== 'Cancelled'
              )
              .map((o) => {
                const sub = computeOrderSubtotal(o);
                const gst = (sub * state.gstRate) / 100;
                return (
                  <div
                    key={o.id}
                    className="bg-stone-950 border border-stone-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold">
                        {o.id} • Table {o.tableNumber}
                      </div>
                      <div className="text-stone-400">
                        Subtotal {formatINR(sub)} + GST {formatINR(gst)}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onOpenReceipt(o)}
                        className="px-3 py-1.5 rounded-lg bg-stone-800 text-stone-200"
                      >
                        Preview
                      </button>
                      <button
                        onClick={() => settleOrder(o)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500 text-stone-950 font-bold"
                      >
                        Settle ({paymentMethod})
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* REPORTS & AUDIT LOGS */}
      {section === 'REPORTS' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-900 border border-stone-800 rounded-2xl p-4">
            <div>
              <h3 className="font-semibold text-sm">
                Export &amp; Security Audit Trail
              </h3>
              <p className="text-xs text-stone-400">
                Every cancellation, menu edit, and payment is immutably logged.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={exportCSV}
                className="px-3.5 py-2 rounded-lg bg-amber-500 text-stone-950 font-semibold text-xs flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-lg bg-stone-800 text-stone-100 font-semibold text-xs flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Print / PDF
              </button>
            </div>
          </div>

          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
              <History className="w-3.5 h-3.5" /> Audit Logs (
              {state.auditLogs.length})
            </h4>
            <div className="space-y-1.5 max-h-80 overflow-y-auto text-xs">
              {state.auditLogs.map((log) => (
                <div
                  key={log.id}
                  className="bg-stone-950 border border-stone-800/80 rounded-lg px-3 py-2 flex flex-wrap justify-between gap-2"
                >
                  <span>
                    <strong className="text-amber-400">{log.action}</strong> —{' '}
                    {log.detail}
                  </span>
                  <span className="text-stone-500">
                    {log.actor} • {new Date(log.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STAFF & RBAC */}
      {section === 'STAFF' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <form
            onSubmit={createStaff}
            className="bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-3"
          >
            <h3 className="font-semibold text-sm">Create Staff Account</h3>
            <input
              required
              value={newStaff.name}
              onChange={(e) =>
                setNewStaff({ ...newStaff, name: e.target.value })
              }
              placeholder="Full name"
              className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
            />
            <select
              value={newStaff.role}
              onChange={(e) =>
                setNewStaff({ ...newStaff, role: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
            >
              <option value="WAITER">WAITER</option>
              <option value="KITCHEN">KITCHEN</option>
              <option value="OWNER">OWNER</option>
            </select>
            <input
              value={newStaff.pin}
              onChange={(e) =>
                setNewStaff({ ...newStaff, pin: e.target.value })
              }
              placeholder="Access PIN"
              className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-800 text-xs"
            />
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-amber-500 text-stone-950 font-bold text-xs"
            >
              Add Staff Member
            </button>
          </form>

          <div className="lg:col-span-2 bg-stone-900 border border-stone-800 rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold text-sm">
                Staff Directory &amp; Offboarding
              </h3>
              <div className="flex gap-1.5">
                {[
                  { id: 'ALL', label: 'All' },
                  { id: 'WAITER', label: 'Waiters' },
                  { id: 'KITCHEN', label: 'Chefs / Kitchen' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStaffRoleFilter(f.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                      staffRoleFilter === f.id
                        ? 'bg-amber-500 text-stone-950 border-amber-400'
                        : 'bg-stone-950 text-stone-300 border-stone-800'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {state.staff
              .filter((s) =>
                staffRoleFilter === 'ALL' ? true : s.role === staffRoleFilter
              )
              .map((s) => {
                const isOffboardable =
                  s.role === 'WAITER' || s.role === 'KITCHEN';
                return (
                  <div
                    key={s.id}
                    className="bg-stone-950 border border-stone-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-sm flex items-center gap-2">
                        {s.name}
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-800 text-stone-300">
                          v{s.tokenVersion || 1}
                        </span>
                      </div>
                      <div className="text-stone-400">
                        Role: {s.role} • PIN: {s.pin} • Shift: {s.shift}
                        {s.archivedAt
                          ? ` • Archived ${new Date(
                              s.archivedAt
                            ).toLocaleDateString()}`
                          : ''}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={
                          s.role === 'OWNER' &&
                          s.active &&
                          state.staff.filter(
                            (m) => m.role === 'OWNER' && m.active
                          ).length <= 1
                        }
                        onClick={() => toggleStaffActive(s)}
                        className={`px-3 py-1.5 rounded-lg font-semibold disabled:opacity-40 disabled:cursor-not-allowed ${
                          s.active
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-stone-800 text-stone-400'
                        }`}
                      >
                        {s.active ? 'Deactivate' : 'Reactivate'}
                      </button>
                      {isOffboardable && (
                        <button
                          type="button"
                          onClick={() => {
                            setDeleteTarget(s);
                            setDeleteConfirmName('');
                          }}
                          className="px-3 py-1.5 rounded-lg font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/25 flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete Permanently
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* SETTINGS -> SECURITY */}
      {section === 'SETTINGS' && (
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-5 max-w-2xl">
          <div className="flex gap-2 border-b border-stone-800 pb-3">
            <button
              type="button"
              onClick={() => setSettingsTab('SECURITY')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                settingsTab === 'SECURITY'
                  ? 'bg-amber-500 text-stone-950'
                  : 'bg-stone-950 text-stone-300 border border-stone-800'
              }`}
            >
              Security &amp; Password
            </button>
          </div>

          {settingsTab === 'SECURITY' && (
            <form onSubmit={handleOwnerPasswordChange} className="space-y-4">
              <div>
                <h3 className="text-base font-bold">Change Owner Password</h3>
                <p className="text-xs text-stone-400 mt-0.5">
                  Demo builds store a digest in localStorage for multi-tab sync;
                  production systems must hash and verify passwords with bcrypt
                  or Argon2 on the server.
                </p>
              </div>

              <div className="space-y-1.5 text-xs">
                <label className="text-stone-400">Current Password / PIN</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current owner PIN or password"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1.5">
                  <label className="text-stone-400">
                    New Password (min 8 chars)
                  </label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Strong new password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800"
                  />
                  <div className="text-[11px] text-stone-400">
                    Strength:{' '}
                    <strong className="text-amber-300">
                      {evaluatePasswordStrength(newPassword).label}
                    </strong>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-stone-400">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800"
                  />
                </div>
              </div>

              {passwordFeedback.text && (
                <div
                  className={`text-xs px-3.5 py-2.5 rounded-xl border ${
                    passwordFeedback.type === 'success'
                      ? 'bg-emerald-950/70 border-emerald-500/40 text-emerald-200'
                      : 'bg-rose-950/70 border-rose-500/40 text-rose-200'
                  }`}
                >
                  {passwordFeedback.text}
                </div>
              )}

              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs"
              >
                Update Password &amp; Revoke Stale Sessions
              </button>
            </form>
          )}
        </div>
      )}

      {/* Typed-Name Hard Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-rose-500/40 rounded-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <h3 className="font-bold text-base text-rose-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Permanently Delete Staff
              </h3>
              <button
                type="button"
                onClick={() => {
                  setDeleteTarget(null);
                  setDeleteConfirmName('');
                }}
                className="p-1.5 rounded-lg bg-stone-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">
              This removes <strong>{deleteTarget.name}</strong> (
              {deleteTarget.role}) and revokes active sessions. Historical
              orders keep their{' '}
              <code className="text-amber-300">waiterName</code> snapshot while{' '}
              <code className="text-amber-300">waiterId</code> is detached so
              revenue reports stay intact. Type{' '}
              <strong>{deleteTarget.name}</strong> to confirm:
            </p>
            <input
              value={deleteConfirmName}
              onChange={(e) => setDeleteConfirmName(e.target.value)}
              placeholder={`Type "${deleteTarget.name}"`}
              className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setDeleteTarget(null);
                  setDeleteConfirmName('');
                }}
                className="px-4 py-2 rounded-xl bg-stone-800 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleteConfirmName !== deleteTarget.name}
                onClick={confirmHardDeleteStaff}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white text-xs font-bold"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PRINTABLE RECEIPT MODAL
// ============================================================================

function ReceiptModal({ order, gstRate, onClose }) {
  const subtotal = order.subtotal ?? computeOrderSubtotal(order);
  const discount = order.discountAmount ?? 0;
  const taxable = Math.max(0, subtotal - discount);
  const gst = order.gstAmount ?? (taxable * gstRate) / 100;
  const total = order.totalPaid ?? Math.round(taxable + gst);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
      <div className="bg-stone-900 border border-stone-700 rounded-2xl max-w-md w-full p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div>
            <h3 className="font-bold text-base">
              Saffron &amp; Ember Tax Invoice
            </h3>
            <p className="text-xs text-stone-400">
              {order.id} • Table {order.tableNumber} • Waiter:{' '}
              {order.waiterName}
            </p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg bg-stone-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1.5 text-xs">
          {order.items.map((it, idx) => (
            <div key={idx} className="flex justify-between">
              <span>
                {it.qty}× {it.name}
              </span>
              <span>{formatINR(it.price * it.qty)}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-stone-800 pt-3 space-y-1.5 text-xs">
          <div className="flex justify-between text-stone-400">
            <span>Subtotal</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-emerald-400">
              <span>Discount</span>
              <span>-{formatINR(discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-stone-400">
            <span>GST ({gstRate}%)</span>
            <span>{formatINR(gst)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-amber-400 pt-1">
            <span>Grand Total</span>
            <span>{formatINR(total)}</span>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={() => window.print()}
            className="flex-1 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs flex items-center justify-center gap-1.5"
          >
            <Printer className="w-4 h-4" /> Print Receipt
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-stone-800 text-xs font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
