import { useState } from 'react';
import {
  Package,
  ShieldCheck,
  LifeBuoy,
  LogOut,
  Plus,
  CheckCircle2,
  Heart,
  LayoutDashboard,
  MapPin,
  Ticket,
  ArrowRight,
  Cpu,
  Download,
  Sparkles,
  Truck,
  Laptop,
  PackageCheck,
  Search,
  Wrench,
  ClipboardCheck,
} from 'lucide-react';

const AVAILABLE_COUPONS = [
  { code: 'QBITS10', label: '10% OFF', type: 'percent', value: 10, desc: '10% off on any Qbits order' },
  { code: 'SAVE2000', label: '৳2,000 OFF', type: 'flat', value: 2000, desc: 'Flat ৳2,000 discount on Mini PCs & Laptops' },
  { code: 'NEWUSER500', label: '৳500 OFF', type: 'flat', value: 500, desc: 'Welcome bonus for Qbits ID members' },
];

const INITIAL_ORDERS = [
  {
    id: 'QB-2026-2055',
    item: 'Qbits Cassiopeia R5 (Ryzen 5 PRO • 16GB / 512GB)',
    image: '/images/qb-f5c410d7e3.webp',
    date: '2026-12-04',
    total: 75000,
    status: 'Out for Delivery',
    stage: 3,
    payment: 'bKash',
    eta: 'Arriving Today • Dhaka Hub',
  },
  {
    id: 'QB-2026-1042',
    item: 'Qbits Lania MX2 (16GB / 512GB)',
    image:
      '/images/qb-96b7747dfd.webp',
    date: '2026-11-18',
    total: 58500,
    status: 'Delivered',
    stage: 4,
    payment: 'SSLCommerz',
    eta: 'Delivered on 2026-11-20',
  },
  {
    id: 'QB-2026-0987',
    item: 'Qbits Lumina 15F Portable Display',
    image:
      '/images/qb-9a126fa6c4.webp',
    date: '2026-10-04',
    total: 26500,
    status: 'Delivered',
    stage: 4,
    payment: 'bKash',
    eta: 'Delivered on 2026-10-06',
  },
];

const PIPELINE_STEPS = [
  { num: '01', stage: 1, title: 'Order Placed', Icon: CheckCircle2 },
  { num: '02', stage: 2, title: 'QA & Packaging', Icon: Laptop },
  { num: '03', stage: 3, title: 'Out for Delivery', Icon: Truck },
  { num: '04', stage: 4, title: 'Delivered', Icon: PackageCheck },
];

const INITIAL_SERVICES = [
  {
    id: 'SRV-2026-3091',
    serviceType: 'Thermal Repaste & Cooling Fan Cleaning',
    device: 'Qbits Cassiopeia R5 (QB-CR5-90412)',
    center: 'Mirpur-2 Service Center, Dhaka',
    date: '2026-12-03',
    cost: 'Free (Warranty)',
    status: 'Diagnostics',
    stage: 2,
    eta: 'Est. Ready: Tomorrow 4:00 PM',
  },
  {
    id: 'SRV-2026-2840',
    serviceType: '16GB DDR4 + 512GB NVMe Upgrade',
    device: 'Qbits Lania MX2 (QB-MX2-8841209)',
    center: 'Mirpur-2 Service Center, Dhaka',
    date: '2026-11-22',
    cost: '৳6,200',
    status: 'Completed',
    stage: 4,
    eta: 'Picked up on 2026-11-23',
  },
];

const SERVICE_PIPELINE_STEPS = [
  { num: '01', stage: 1, title: 'Received', Icon: ClipboardCheck },
  { num: '02', stage: 2, title: 'Diagnostics', Icon: Search },
  { num: '03', stage: 3, title: 'Repair / Upgrade', Icon: Wrench },
  { num: '04', stage: 4, title: 'Ready for Pickup', Icon: PackageCheck },
];

function TrackingPipeline({ steps, currentStage }) {
  const fillWidth =
    currentStage >= 4 ? '100%' : currentStage === 3 ? '72%' : currentStage === 2 ? '42%' : '14%';
  return (
    <div className="relative px-2 pt-2">
      <div className="absolute left-[12.5%] right-[12.5%] top-7 h-1 rounded-full bg-slate-500/20">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
          style={{ width: fillWidth }}
        />
      </div>
      <div className="relative z-10 grid grid-cols-4 gap-1.5 sm:gap-3 text-center">
        {steps.map((s) => {
          const Icon = s.Icon;
          const isDoneOrActive = currentStage >= s.stage;
          const isCurrent = currentStage === s.stage;
          return (
            <div key={s.num} className="flex flex-col items-center gap-2">
              <div
                className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 transition-all ${
                  isDoneOrActive
                    ? 'border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'border-slate-500/25 bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                } ${isCurrent ? 'ring-4 ring-blue-500/20' : ''}`}
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="space-y-0.5">
                <div
                  className={`text-[9px] sm:text-[10px] font-bold tracking-wider ${
                    isDoneOrActive ? 'text-blue-500' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  STEP {s.num}
                </div>
                <div className="text-[11px] sm:text-xs font-semibold leading-tight">{s.title}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const INITIAL_WARRANTIES = [
  {
    id: 'w-1',
    device: 'Qbits Lania MX2 Mini PC',
    serial: 'QB-MX2-8841209',
    purchased: '2026-11-18',
    expires: '2028-11-18',
    status: 'Active (24 Months)',
  },
];

const INITIAL_TICKETS = [
  {
    id: 'TKT-409',
    subject: 'BIOS v2.04 update inquiry',
    device: 'Qbits Lania MX2 Mini PC',
    date: '2026-11-28',
    status: 'Resolved',
  },
];

function GlassDot({ className = 'bg-blue-500' }) {
  return (
    <span className="relative inline-flex items-center justify-center w-2.5 h-2.5 shrink-0">
      <span className={`absolute inset-0 rounded-full opacity-45 blur-[2px] ${className}`} />
      <span className={`relative w-2 h-2 rounded-full ring-1 ring-white/50 ${className}`} />
    </span>
  );
}

export function DashboardPage({
  user,
  favorites = [],
  onToggleFavorite,
  collectedCoupons = [],
  usedCoupons = [],
  onCollectCoupon,
  onLogout,
  onNavigate,
}) {
  const [tab, setTab] = useState('overview');
  const [warranties, setWarranties] = useState(INITIAL_WARRANTIES);
  const [serialInput, setSerialInput] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [warrantyNotice, setWarrantyNotice] = useState(null);
  const [deviceInput, setDeviceInput] = useState('Qbits Lania MX2 Mini PC');
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMsg, setTicketMsg] = useState('');
  const [ticketNotice, setTicketNotice] = useState('');

  const [shippingAddr, setShippingAddr] = useState('793/1, Monipur, Mirpur-2, Dhaka 1216');
  const [billingAddr, setBillingAddr] = useState('793/1, Monipur, Mirpur-2, Dhaka 1216');
  const [addrSaved, setAddrSaved] = useState(false);

  const initials = (user?.name || 'Raihan Khan')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const [ordersList] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('qbits_orders') || '[]');
      return Array.isArray(saved) && saved.length > 0 ? [...saved, ...INITIAL_ORDERS] : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });
  const [trackingQuery, setTrackingQuery] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(() => ordersList[0]);
  const [trackingError, setTrackingError] = useState('');

  const handleTrackSearch = (e) => {
    e.preventDefault();
    const q = trackingQuery.trim().toUpperCase();
    if (!q) return;
    const found = ordersList.find((o) => o.id.toUpperCase() === q);
    if (!found) {
      setTrackingError(`Order ID "${q}" not found. Try QB-2026-2055 or QB-2026-1042.`);
      return;
    }
    setTrackingError('');
    setTrackedOrder(found);
  };

  const [serviceQuery, setServiceQuery] = useState('');
  const [trackedService, setTrackedService] = useState(() => INITIAL_SERVICES[0]);
  const [serviceError, setServiceError] = useState('');

  const handleServiceSearch = (e) => {
    e.preventDefault();
    const q = serviceQuery.trim().toUpperCase();
    if (!q) return;
    const found = INITIAL_SERVICES.find((s) => s.id.toUpperCase() === q);
    if (!found) {
      setServiceError(`Service ID "${q}" not found. Try SRV-2026-3091 or SRV-2026-2840.`);
      return;
    }
    setServiceError('');
    setTrackedService(found);
  };

  const handleRegisterWarranty = (e) => {
    e.preventDefault();
    const serial = serialInput.trim().toUpperCase();
    const contact = contactInput.trim().toLowerCase();
    if (!serial || !contact) return;

    if (warranties.some((w) => w.serial.toUpperCase() === serial)) {
      setWarrantyNotice({
        type: 'error',
        text: `Serial ${serial} is already registered.`,
      });
      return;
    }

    const userEmail = (user?.email || 'raihan@qbits.com').toLowerCase();
    const userPhone = (user?.phone || '+880 1711-000000').replace(/\s+/g, '').toLowerCase();
    const normalizedContact = contact.replace(/\s+/g, '');
    const isMatch = normalizedContact === userEmail || normalizedContact === userPhone;

    setWarranties((prev) => [
      {
        id: 'w-' + Date.now(),
        device: deviceInput,
        serial,
        purchased: '2026-12-04',
        expires: isMatch ? '2028-12-04' : 'Pending',
        status: isMatch ? 'Active (24 Months)' : 'Under Verification',
      },
      ...prev,
    ]);
    setWarrantyNotice({
      type: isMatch ? 'success' : 'pending',
      text: isMatch
        ? `Matched! ${serial} auto-registered and warranty activated.`
        : `Contact did not match. ${serial} submitted for Under Verification.`,
    });
    setSerialInput('');
    setContactInput('');
  };

  const handleCreateTicket = (e) => {
    e.preventDefault();
    if (!ticketSubject.trim()) return;
    setTickets((prev) => [
      {
        id: 'TKT-' + Math.floor(410 + Math.random() * 500),
        subject: ticketSubject.trim(),
        device: deviceInput,
        date: '2026-12-04',
        status: 'Open',
      },
      ...prev,
    ]);
    setTicketSubject('');
    setTicketMsg('');
    setTicketNotice('Support ticket created. An engineer will respond shortly.');
    setTimeout(() => setTicketNotice(''), 3000);
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders', count: ordersList.length, icon: Package },
    { id: 'services', label: 'Services', count: INITIAL_SERVICES.length, icon: Wrench },
    { id: 'warranty', label: 'Warranty', count: warranties.length, icon: ShieldCheck },
    { id: 'coupons', label: 'Coupons', count: collectedCoupons.length, icon: Ticket },
    { id: 'wishlist', label: 'Wishlist', count: favorites.length, icon: Heart },
    { id: 'support', label: 'Support', count: tickets.length, icon: LifeBuoy },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
  ];

  return (
    <section className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-8 sm:py-10 text-[var(--text-primary)] space-y-5 sm:space-y-6 overflow-x-hidden">
      {/* 1. TOP ACCOUNT HEADER & PILL NAVIGATION */}
      <div className="liquid-glass rounded-3xl p-4 sm:p-8 space-y-5 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-sm sm:text-base font-bold text-white shadow-lg shadow-blue-500/25">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-2xl font-bold tracking-tight truncate">
                  {user?.name || 'Raihan Khan'}
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-500">
                  <GlassDot className="bg-emerald-400" />
                  Verified Qbits ID
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5 truncate">
                {user?.email || 'raihan@qbits.com'} • Dhaka, Bangladesh
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onNavigate?.('shop')}
              className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-1.5 rounded-2xl bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
              style={{ color: '#ffffff' }}
            >
              Shop Hardware
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-1.5 rounded-2xl bg-slate-500/[0.08] hover:bg-rose-500/15 hover:text-rose-500 px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Responsive Tab Bar (wrapped grid on mobile, inline pills on desktop) */}
        <div className="grid grid-cols-2 min-[420px]:grid-cols-3 sm:flex sm:flex-wrap items-center gap-2 pt-3 border-t border-slate-500/10">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                style={active ? { color: '#ffffff' } : undefined}
                className={`inline-flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-slate-500/[0.06] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{item.label}</span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold shrink-0 ${
                      active ? 'bg-white/20 text-white' : 'bg-blue-500/15 text-blue-500'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. OVERVIEW TAB — BENTO CONTROL CENTER */}
      {tab === 'overview' && (
        <div className="space-y-6">
          {/* 4 KPI Cards */}
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                label: 'Total Orders',
                value: INITIAL_ORDERS.length,
                sub: 'All delivered on time',
                icon: Package,
                dot: 'bg-blue-400',
                target: 'orders',
              },
              {
                label: 'Active Warranties',
                value: warranties.length,
                sub: '24-month official care',
                icon: ShieldCheck,
                dot: 'bg-emerald-400',
                target: 'warranty',
              },
              {
                label: 'Collected Coupons',
                value: collectedCoupons.length,
                sub: 'Ready at checkout',
                icon: Ticket,
                dot: 'bg-violet-400',
                target: 'coupons',
              },
              {
                label: 'Saved Wishlist',
                value: favorites.length,
                sub: 'Tracked systems',
                icon: Heart,
                dot: 'bg-rose-400',
                target: 'wishlist',
              },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <button
                  key={kpi.label}
                  type="button"
                  onClick={() => setTab(kpi.target)}
                  className="liquid-glass rounded-3xl p-4 sm:p-6 text-left hover:-translate-y-0.5 transition-all cursor-pointer min-w-0"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <GlassDot className={kpi.dot} />
                  </div>
                  <p className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-bold truncate">{kpi.value}</p>
                  <p className="text-xs font-semibold mt-0.5">{kpi.label}</p>
                  <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">{kpi.sub}</p>
                </button>
              );
            })}
          </div>

          {/* 2-Column Activity Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Latest Order Spotlight */}
            <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <GlassDot className="bg-blue-400" />
                  <span>Latest Order</span>
                </div>
                <button
                  type="button"
                  onClick={() => setTab('orders')}
                  className="text-xs font-semibold text-blue-500 hover:underline cursor-pointer"
                >
                  View All Orders
                </button>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 rounded-2xl bg-slate-500/[0.06] p-4">
                <img loading="lazy" decoding="async"
                  src={INITIAL_ORDERS[0].image}
                  alt={INITIAL_ORDERS[0].item}
                  className="h-20 w-20 rounded-xl bg-white/90 p-2 object-contain shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-500">
                      {INITIAL_ORDERS[0].id}
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-500">
                      {INITIAL_ORDERS[0].status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold truncate">{INITIAL_ORDERS[0].item}</h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Ordered on {INITIAL_ORDERS[0].date} • Paid via {INITIAL_ORDERS[0].payment}
                  </p>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <div className="text-lg font-bold">
                    ৳{INITIAL_ORDERS[0].total.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Quick Shortcuts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setTab('warranty')}
                  className="flex items-center justify-between rounded-2xl bg-slate-500/[0.06] hover:bg-blue-500/10 p-3.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    Register Device
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                </button>
                <button
                  type="button"
                  onClick={() => setTab('support')}
                  className="flex items-center justify-between rounded-2xl bg-slate-500/[0.06] hover:bg-blue-500/10 p-3.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <LifeBuoy className="h-4 w-4 text-blue-500" />
                    Open Ticket
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate?.('drivers')}
                  className="flex items-center justify-between rounded-2xl bg-slate-500/[0.06] hover:bg-blue-500/10 p-3.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Download className="h-4 w-4 text-violet-500" />
                    BIOS &amp; Drivers
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                </button>
              </div>
            </div>

            {/* Registered Hardware Status */}
            <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <GlassDot className="bg-emerald-400" />
                  <span>Registered Hardware</span>
                </div>
                <span className="text-[11px] font-semibold text-emerald-500">Protected</span>
              </div>

              <div className="space-y-3">
                {warranties.slice(0, 2).map((w) => (
                  <div key={w.id} className="rounded-2xl bg-slate-500/[0.06] p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        <Cpu className="h-4 w-4 text-blue-500" />
                        <span>{w.device}</span>
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-500">{w.status}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                      <span>SN: {w.serial}</span>
                      <span>Expires: {w.expires}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-blue-500/10 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs">
                  <Sparkles className="h-4 w-4 text-blue-500 shrink-0" />
                  <span>You have {collectedCoupons.length} active coupon(s) ready to use.</span>
                </div>
                <button
                  type="button"
                  onClick={() => setTab('coupons')}
                  className="shrink-0 text-xs font-bold text-blue-500 hover:underline cursor-pointer"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. ORDERS TAB */}
      {tab === 'orders' && (
        <div className="space-y-6">
          {/* Live Order Tracking Pipeline */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Live Order Tracking</h2>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Track your laptop or Mini PC through every fulfillment stage
                </p>
              </div>
              <form onSubmit={handleTrackSearch} className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-52">
                  <Search className="h-3.5 w-3.5 text-[var(--text-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={trackingQuery}
                    onChange={(e) => setTrackingQuery(e.target.value)}
                    placeholder="Order ID (QB-2026-...)"
                    className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] pl-8 pr-3 py-2 text-xs outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  style={{ color: '#ffffff' }}
                  className="shrink-0 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Track
                </button>
              </form>
            </div>

            {trackingError && (
              <p className="rounded-xl bg-rose-500/15 px-3.5 py-2 text-xs text-rose-500">
                {trackingError}
              </p>
            )}

            {trackedOrder && (
              <div className="space-y-5 pt-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-blue-500/25 bg-blue-500/[0.06] px-4 py-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-500">
                        {trackedOrder.id} • {trackedOrder.status}
                      </p>
                      <p className="text-xs font-semibold truncate">{trackedOrder.eta || `Ordered ${trackedOrder.date}`}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-slate-500/[0.08] px-3 py-1.5 shrink-0">
                    <Laptop className="h-4 w-4 text-blue-500 shrink-0" />
                    <span className="text-xs font-semibold truncate max-w-[220px]">
                      {trackedOrder.item}
                    </span>
                  </div>
                </div>

                {/* Connected 4-Stage Pipeline */}
                <TrackingPipeline steps={PIPELINE_STEPS} currentStage={trackedOrder.stage || 1} />
              </div>
            )}
          </div>

          <div className="liquid-glass rounded-3xl p-4 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Order History</h2>
              <span className="text-xs text-[var(--text-secondary)]">
                {ordersList.length} orders
              </span>
            </div>
            <div className="space-y-4">
              {ordersList.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-500/[0.06] p-4 sm:p-5"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <img loading="lazy" decoding="async"
                      src={order.image}
                      alt={order.item}
                      className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-xl bg-white/90 p-2 object-contain"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-500">{order.id}</span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            order.status === 'Delivered'
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : 'bg-blue-500/15 text-blue-500'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold truncate">{order.item}</p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Ordered on {order.date} • Paid via {order.payment}
                      </p>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2">
                    <p className="text-base font-bold">৳{order.total.toLocaleString()}</p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setTrackedOrder(order);
                          setTrackingError('');
                        }}
                        className="text-xs font-semibold text-blue-500 hover:underline cursor-pointer"
                      >
                        Track Order
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate?.('shop')}
                        className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        Buy Again
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3.5 SERVICES TAB — SERVICE TRACKING & HISTORY */}
      {tab === 'services' && (
        <div className="space-y-6">
          {/* Live Service Tracking */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">Live Service Tracking</h2>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Track hardware repairs, thermal maintenance, and RAM/SSD upgrades
                </p>
              </div>
              <form onSubmit={handleServiceSearch} className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-52">
                  <Search className="h-3.5 w-3.5 text-[var(--text-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={serviceQuery}
                    onChange={(e) => setServiceQuery(e.target.value)}
                    placeholder="Service ID (SRV-2026-...)"
                    className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] pl-8 pr-3 py-2 text-xs outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  style={{ color: '#ffffff' }}
                  className="shrink-0 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Track
                </button>
              </form>
            </div>

            {serviceError && (
              <p className="rounded-xl bg-rose-500/15 px-3.5 py-2 text-xs text-rose-500">
                {serviceError}
              </p>
            )}

            {trackedService && (
              <div className="space-y-5 pt-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-blue-500/25 bg-blue-500/[0.06] px-4 py-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-500">
                        {trackedService.id} • {trackedService.status}
                      </p>
                      <p className="text-xs font-semibold truncate">
                        {trackedService.serviceType} — {trackedService.eta}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-slate-500/[0.08] px-3 py-1.5 shrink-0">
                    <Laptop className="h-4 w-4 text-blue-500 shrink-0" />
                    <span className="text-xs font-semibold truncate max-w-[220px]">
                      {trackedService.device}
                    </span>
                  </div>
                </div>

                <TrackingPipeline steps={SERVICE_PIPELINE_STEPS} currentStage={trackedService.stage} />
              </div>
            )}
          </div>

          {/* Services History */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Services History</h2>
              <span className="text-xs text-[var(--text-secondary)]">
                {INITIAL_SERVICES.length} service records
              </span>
            </div>
            <div className="space-y-4">
              {INITIAL_SERVICES.map((srv) => (
                <div
                  key={srv.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-500/[0.06] p-4 sm:p-5"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
                      <Wrench className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-500">{srv.id}</span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                            srv.status === 'Completed'
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : 'bg-blue-500/15 text-blue-500'
                          }`}
                        >
                          {srv.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold truncate">{srv.serviceType}</p>
                      <p className="text-xs text-[var(--text-secondary)] truncate">
                        {srv.device} • {srv.center} • {srv.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2">
                    <p className="text-sm font-bold">{srv.cost}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setTrackedService(srv);
                        setServiceError('');
                      }}
                      className="text-xs font-semibold text-blue-500 hover:underline cursor-pointer"
                    >
                      Track Service
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. WARRANTY TAB */}
      {tab === 'warranty' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold">Registered Warranties</h2>
            <div className="space-y-3">
              {warranties.map((w) => (
                <div
                  key={w.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-500/[0.06] p-4"
                >
                  <div>
                    <p className="text-sm font-bold">{w.device}</p>
                    <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)]">
                      Serial: {w.serial}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                      Purchased: {w.purchased} • Expires: {w.expires}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                      w.status.startsWith('Active')
                        ? 'bg-emerald-500/15 text-emerald-500'
                        : 'bg-amber-500/15 text-amber-500'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {w.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold">Register a Device</h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Enter your serial number and purchase contact for instant 2-year warranty activation.
            </p>
            <form onSubmit={handleRegisterWarranty} className="space-y-3">
              <select
                value={deviceInput}
                onChange={(e) => setDeviceInput(e.target.value)}
                className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="Qbits Lania MX2 Mini PC">Qbits Lania MX2 Mini PC</option>
                <option value="Qbits Lania Mini F">Qbits Lania Mini F</option>
                <option value="Qbits Cassiopeia R5">Qbits Cassiopeia R5</option>
                <option value="Qbits Lumina 15F Display">Qbits Lumina 15F Display</option>
              </select>
              <input
                type="text"
                required
                value={serialInput}
                onChange={(e) => setSerialInput(e.target.value)}
                placeholder="Serial Number (e.g. QB-MX2-9920144)"
                className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
              />
              <input
                type="text"
                required
                value={contactInput}
                onChange={(e) => setContactInput(e.target.value)}
                placeholder={`Purchase Email / Phone (${user?.email || 'raihan@qbits.com'})`}
                className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-500 py-3 text-xs font-semibold cursor-pointer"
                style={{ color: '#ffffff' }}
              >
                <Plus className="h-3.5 w-3.5" />
                Verify &amp; Activate
              </button>
            </form>
            {warrantyNotice && (
              <p
                className={`rounded-xl px-3.5 py-2.5 text-xs ${
                  warrantyNotice.type === 'success'
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : warrantyNotice.type === 'pending'
                    ? 'bg-amber-500/15 text-amber-500'
                    : 'bg-rose-500/15 text-rose-500'
                }`}
              >
                {warrantyNotice.text}
              </p>
            )}
          </div>
        </div>
      )}

      {/* 5. COUPONS TAB */}
      {tab === 'coupons' && (
        <div className="space-y-6">
          <div className="liquid-glass rounded-3xl p-4 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold">Available Coupons</h2>
              <span className="text-xs text-[var(--text-secondary)]">
                Click a ticket to tear &amp; collect it for checkout
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {AVAILABLE_COUPONS.map((c) => {
                const collected = collectedCoupons.some((x) => x.code === c.code);
                const isUsed = usedCoupons.some((x) => x.code === c.code);
                return (
                  <div
                    key={c.code}
                    className={`relative flex flex-col justify-between rounded-2xl border transition-all duration-500 overflow-visible ${
                      isUsed
                        ? 'border-slate-500/20 bg-slate-500/[0.04] opacity-75 grayscale-[40%]'
                        : collected
                        ? 'border-emerald-500/35 bg-emerald-500/[0.05] shadow-lg shadow-emerald-500/10'
                        : 'border-blue-500/30 bg-slate-500/[0.06] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/10'
                    }`}
                  >
                    {/* Left & Right Ticket Punch Notches */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-2.5 top-[58%] -translate-y-1/2 h-5 w-5 rounded-full bg-[var(--bg-surface)] border-r border-slate-500/20 z-10"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2.5 top-[58%] -translate-y-1/2 h-5 w-5 rounded-full bg-[var(--bg-surface)] border-l border-slate-500/20 z-10"
                    />

                    {/* Redeemed Rubber Stamp */}
                    {isUsed && (
                      <div className="pointer-events-none absolute right-4 top-4 z-20 -rotate-12 rounded-lg border-2 border-emerald-500/70 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-emerald-500/80">
                        REDEEMED
                      </div>
                    )}

                    {/* Top Ticket Body */}
                    <div className="p-5 pb-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-sm font-bold ${
                            isUsed
                              ? 'line-through text-[var(--text-secondary)]'
                              : collected
                              ? 'text-emerald-500'
                              : 'text-blue-500'
                          }`}
                        >
                          {c.code}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            isUsed
                              ? 'bg-slate-500/15 text-[var(--text-secondary)]'
                              : collected
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : 'bg-blue-500/15 text-blue-500'
                          }`}
                        >
                          {c.label}
                        </span>
                      </div>
                      <p className="mt-2.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                        {c.desc}
                      </p>
                    </div>

                    {/* Perforation / Torn Seam */}
                    <div className="relative px-4">
                      <div
                        className={`border-t-2 border-dashed transition-colors duration-300 ${
                          collected ? 'border-emerald-500/40' : 'border-slate-500/25'
                        }`}
                      />
                    </div>

                    {/* Detachable Ticket Stub */}
                    <div
                      className={`p-4 pt-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top-left ${
                        collected && !isUsed ? 'translate-y-1 translate-x-1 rotate-[2.5deg]' : ''
                      }`}
                    >
                      <button
                        type="button"
                        disabled={collected || isUsed}
                        onClick={() => onCollectCoupon?.(c)}
                        style={!collected && !isUsed ? { color: '#ffffff' } : undefined}
                        className={`w-full rounded-xl py-2.5 px-3 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                          isUsed
                            ? 'bg-slate-500/15 text-[var(--text-secondary)] cursor-not-allowed'
                            : collected
                            ? 'border border-dashed border-emerald-500/50 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 cursor-default'
                            : 'bg-blue-600 text-white hover:bg-blue-500 active:scale-95 cursor-pointer shadow-sm shadow-blue-600/20'
                        }`}
                      >
                        {isUsed ? (
                          'Used at Checkout'
                        ) : collected ? (
                          <>
                            <span>✂</span>
                            <span>Torn &amp; Collected ✓</span>
                          </>
                        ) : (
                          <>
                            <span>✂</span>
                            <span>Tear &amp; Collect</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {usedCoupons.length > 0 && (
            <div className="liquid-glass rounded-3xl p-6 sm:p-8 space-y-3">
              <h3 className="text-lg font-bold">Used Coupon History</h3>
              {usedCoupons.map((u, idx) => (
                <div
                  key={`${u.code}-${idx}`}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-slate-500/[0.06] p-4 text-xs"
                >
                  <div>
                    <span className="font-mono font-bold text-blue-500">{u.code}</span> • Order{' '}
                    <span className="font-mono">{u.orderId}</span>
                  </div>
                  <span className="font-semibold text-emerald-500">
                    Saved ৳{u.savedAmount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 6. WISHLIST TAB */}
      {tab === 'wishlist' && (
        <div className="liquid-glass rounded-3xl p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold">Saved Wishlist</h2>
          {favorites.length === 0 ? (
            <p className="text-sm text-[var(--text-secondary)]">
              No saved products yet. Click the heart icon on any product in Shop to save it here.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {favorites.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-500/[0.06] p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold truncate">{item.name}</p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {item.price ? `৳${item.price.toLocaleString()}` : item.category}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite?.(item)}
                    className="text-xs font-semibold text-rose-500 hover:underline cursor-pointer shrink-0"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 7. SUPPORT TAB */}
      {tab === 'support' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold">Support Tickets</h2>
            <div className="space-y-3">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-500/[0.06] p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-500">{t.id}</span>
                      <span className="text-xs text-[var(--text-secondary)]">{t.date}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold">{t.subject}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{t.device}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      t.status === 'Resolved'
                        ? 'bg-emerald-500/15 text-emerald-500'
                        : 'bg-blue-500/15 text-blue-500'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold">Create New Ticket</h3>
            <form onSubmit={handleCreateTicket} className="space-y-3">
              <input
                type="text"
                required
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                placeholder="Subject (e.g. Driver installation help)"
                className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
              />
              <textarea
                rows={4}
                value={ticketMsg}
                onChange={(e) => setTicketMsg(e.target.value)}
                placeholder="Describe your issue..."
                className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="w-full rounded-2xl bg-blue-600 hover:bg-blue-500 py-3 text-xs font-semibold cursor-pointer"
                style={{ color: '#ffffff' }}
              >
                Submit Ticket
              </button>
            </form>
            {ticketNotice && (
              <p className="rounded-xl bg-emerald-500/15 px-3.5 py-2.5 text-xs text-emerald-500">
                {ticketNotice}
              </p>
            )}
          </div>
        </div>
      )}

      {/* 8. ADDRESSES TAB */}
      {tab === 'addresses' && (
        <div className="liquid-glass rounded-3xl p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold">Saved Addresses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                Default Shipping Address
              </label>
              <textarea
                rows={3}
                value={shippingAddr}
                onChange={(e) => setShippingAddr(e.target.value)}
                className="w-full rounded-2xl bg-slate-500/[0.08] border border-[var(--border-subtle)] p-3.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                Default Billing Address
              </label>
              <textarea
                rows={3}
                value={billingAddr}
                onChange={(e) => setBillingAddr(e.target.value)}
                className="w-full rounded-2xl bg-slate-500/[0.08] border border-[var(--border-subtle)] p-3.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setAddrSaved(true);
                setTimeout(() => setAddrSaved(false), 2500);
              }}
              className="rounded-2xl bg-blue-600 hover:bg-blue-500 px-6 py-2.5 text-xs font-semibold cursor-pointer"
              style={{ color: '#ffffff' }}
            >
              Save Addresses
            </button>
            {addrSaved && <span className="text-xs font-semibold text-emerald-500">Saved!</span>}
          </div>
        </div>
      )}
    </section>
  );
}
