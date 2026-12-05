import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  Truck,
  CreditCard,
  Smartphone,
  Banknote,
  ArrowRight,
  Ticket,
  KeyRound,
  X,
  Lock,
  PackageCheck,
  MapPin,
  Printer,
  Laptop,
} from 'lucide-react';

const DEFAULT_SUGGESTIONS = [
  { code: 'QBITS10', label: '10% OFF', type: 'percent', value: 10 },
  { code: 'SAVE2000', label: '৳2,000 OFF', type: 'flat', value: 2000 },
  { code: 'NEWUSER500', label: '৳500 OFF', type: 'flat', value: 500 },
];

export function CheckoutPage({
  cartItems = [],
  cartCount = 1,
  collectedCoupons = [],
  onUseCoupon,
  onClearCart,
  onNavigate,
}) {
  const [name, setName] = useState('Raihan Khan');
  const [phone, setPhone] = useState('+880 1711-000000');
  const [email, setEmail] = useState('raihan@qbits.com');
  const [address, setAddress] = useState('793/1, Monipur, Mirpur-2');
  const [city, setCity] = useState('Dhaka');
  const [postal, setPostal] = useState('1216');
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [billingName, setBillingName] = useState('Raihan Khan');
  const [billingPhone, setBillingPhone] = useState('+880 1711-000000');
  const [billingAddress, setBillingAddress] = useState('');
  const [billingCity, setBillingCity] = useState('Dhaka');
  const [billingPostal, setBillingPostal] = useState('1216');
  const [payment, setPayment] = useState('cod'); // 'cod' | 'bkash' | 'sslcommerz'
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discount, setDiscount] = useState(0);
  const [orderId, setOrderId] = useState(null);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [showGatewayModal, setShowGatewayModal] = useState(false);
  const [txId, setTxId] = useState(null);
  const [orderSnapshot, setOrderSnapshot] = useState(null);
  const [showMemoModal, setShowMemoModal] = useState(false);
  const [bkashNumber, setBkashNumber] = useState('01711000000');
  const [bkashPin, setBkashPin] = useState('');
  const [sslTab, setSslTab] = useState('card');
  const [sslCardNumber, setSslCardNumber] = useState('4532 •••• •••• 8842');
  const [sslExpiry, setSslExpiry] = useState('09/28');
  const [sslCvv, setSslCvv] = useState('412');
  const [sslBank, setSslBank] = useState('Dutch-Bangla Bank');

  useEffect(() => {
    if (!showOtpModal || resendTimer <= 0) return undefined;
    const t = setInterval(() => setResendTimer((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(t);
  }, [showOtpModal, resendTimer]);

  const qty = Math.max(1, cartCount);
  const subtotal =
    cartItems.length > 0
      ? cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
      : qty * 58500;
  const isDhaka = city.trim().toLowerCase() === 'dhaka';
  const shippingFee = isDhaka ? 60 : 150;
  const codRate = isDhaka ? 0.01 : 0.015;
  const codCharge =
    payment === 'cod'
      ? Math.round((Math.max(0, subtotal - discount) + shippingFee) * codRate)
      : 0;
  const total = Math.max(0, subtotal + shippingFee + codCharge - discount);

  const suggestions = collectedCoupons.length > 0 ? collectedCoupons : DEFAULT_SUGGESTIONS;

  const applyCode = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    const match = [...collectedCoupons, ...DEFAULT_SUGGESTIONS].find((c) => c.code === code);
    if (match) {
      const calcDiscount =
        match.type === 'percent' ? Math.round((subtotal * match.value) / 100) : match.value;
      setCoupon(match.code);
      setAppliedCoupon(match);
      setDiscount(calcDiscount);
    } else {
      setAppliedCoupon(null);
      setDiscount(0);
    }
  };

  const applyCoupon = (e) => {
    e.preventDefault();
    applyCode(coupon);
  };

  const sendOtpCode = () => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setOtpInput('');
    setOtpError('');
    setResendTimer(60);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    sendOtpCode();
    setShowOtpModal(true);
  };

  const finalizeOrder = (transactionRef = null) => {
    const newOrderId = 'QB-2026-' + Math.floor(1000 + Math.random() * 9000);
    const snapshotItems =
      cartItems.length > 0
        ? cartItems
        : [
            {
              key: 'default-lania-mx2',
              name: 'Qbits Lania MX2',
              variant: '16GB DDR4 • 512GB NVMe',
              color: 'Space Black',
              price: 58500,
              qty,
            },
          ];
    setOrderSnapshot({
      items: snapshotItems,
      subtotal,
      shippingFee,
      codCharge,
      discount,
      total,
      isDhaka,
      payment,
    });
    if (appliedCoupon) {
      onUseCoupon?.(appliedCoupon, newOrderId, discount);
    }
    try {
      const existing = JSON.parse(localStorage.getItem('qbits_orders') || '[]');
      const newOrderRecord = {
        id: newOrderId,
        item: `${snapshotItems[0]?.name || 'Qbits Device'}${snapshotItems.length > 1 ? ` +${snapshotItems.length - 1} more` : ''}`,
        image: snapshotItems[0]?.image || '/images/qb-96b7747dfd.webp',
        date: new Date().toISOString().slice(0, 10),
        total,
        status: 'Order Placed',
        stage: 1,
        payment: payment === 'bkash' ? 'bKash' : payment === 'ssl' ? 'SSLCommerz' : 'Cash on Delivery',
        eta: isDhaka ? '24–48 Hours' : '2–4 Business Days',
      };
      localStorage.setItem('qbits_orders', JSON.stringify([newOrderRecord, ...existing]));
    } catch {
      // Ignore storage quota errors
    }
    setTxId(transactionRef);
    setOrderId(newOrderId);
    onClearCart?.();
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpInput.trim() !== generatedOtp) {
      setOtpError('Invalid OTP code. Please check and try again.');
      return;
    }
    setShowOtpModal(false);
    if (payment === 'bkash' || payment === 'sslcommerz') {
      setShowGatewayModal(true);
      return;
    }
    finalizeOrder(null);
  };

  const handleGatewayPay = async (e) => {
    e.preventDefault();
    const prefix = payment === 'bkash' ? 'BKX' : 'SSL';
    const ref = `${prefix}-${Math.floor(10000000 + Math.random() * 90000000)}`;
    const endpoint =
      payment === 'bkash' ? '/api/payments/bkash/create' : '/api/payments/sslcommerz/init';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tranId: ref,
          amount: total,
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
          address,
          city,
          postal,
          bkashNumber,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const redirectUrl = data?.GatewayPageURL || data?.bkashURL;
        if (redirectUrl) {
          window.location.href = redirectUrl;
          return;
        }
      }
    } catch {
      // No Node backend server attached on Vite static dev; proceed with sandbox confirmation
    }

    setShowGatewayModal(false);
    finalizeOrder(ref);
  };

  if (orderId) {
    const snap = orderSnapshot || {
      items: [],
      subtotal,
      shippingFee,
      codCharge,
      discount,
      total,
      isDhaka,
      payment,
    };
    const paymentLabel =
      snap.payment === 'bkash'
        ? 'bKash Payment'
        : snap.payment === 'sslcommerz'
        ? 'SSLCommerz Gateway'
        : 'Cash on Delivery';

    return (
      <section className="mx-auto w-full max-w-[920px] flex-1 px-4 py-12 sm:px-8 text-[var(--text-primary)]">
        {/* Top Celebration Header */}
        <div className="liquid-glass rounded-3xl p-8 sm:p-10 text-center space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <div className="space-y-1.5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-500">
              Order Confirmed
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Thank You, {name}!
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Your order has been verified and sent to our fulfillment team.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <span className="rounded-full bg-slate-500/[0.08] px-4 py-1.5 text-xs font-semibold">
              Order ID: <span className="font-mono text-blue-500">{orderId}</span>
            </span>
            <span className="rounded-full bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {paymentLabel}
              {txId ? ` • TxID: ${txId}` : ''}
            </span>
            <span className="rounded-full bg-slate-500/[0.08] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              Est. Delivery: {snap.isDhaka ? '24–48 Hours' : '2–4 Business Days'}
            </span>
          </div>

          {/* 4-Step Connected Pipeline Tracker */}
          <div className="pt-6 space-y-4">
            {/* Current Stage + Ordered Laptop Summary Pill */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-blue-500/25 bg-blue-500/[0.06] px-4 py-3 text-left">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-500">
                    Current Stage • Step 01
                  </p>
                  <p className="text-xs font-semibold truncate">
                    Order Placed — Preparing your device for QA &amp; Packaging
                  </p>
                </div>
              </div>
              {snap.items[0] && (
                <div className="flex items-center gap-2.5 rounded-xl bg-slate-500/[0.08] px-3 py-1.5 shrink-0">
                  <Laptop className="h-4 w-4 text-blue-500 shrink-0" />
                  <span className="text-xs font-semibold truncate max-w-[190px]">
                    {snap.items[0].name}
                    {snap.items.length > 1 ? ` +${snap.items.length - 1}` : ''}
                  </span>
                </div>
              )}
            </div>

            {/* Connected Horizontal Pipeline */}
            <div className="relative px-2 pt-2">
              {/* Connecting Track Line */}
              <div className="absolute left-[12.5%] right-[12.5%] top-7 h-1 rounded-full bg-slate-500/20">
                <div className="h-full w-[16%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500" />
              </div>

              <div className="relative z-10 grid grid-cols-4 gap-1.5 sm:gap-3 text-center">
                {[
                  { step: '01', title: 'Order Placed', Icon: CheckCircle2, status: 'active' },
                  { step: '02', title: 'QA & Packaging', Icon: Laptop, status: 'pending' },
                  { step: '03', title: 'Out for Delivery', Icon: Truck, status: 'pending' },
                  { step: '04', title: 'Delivered', Icon: PackageCheck, status: 'pending' },
                ].map((s) => {
                  const Icon = s.Icon;
                  const isActive = s.status === 'active';
                  return (
                    <div key={s.step} className="flex flex-col items-center gap-2">
                      <div
                        className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 transition-all ${
                          isActive
                            ? 'border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                            : 'border-slate-500/25 bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div className="space-y-0.5">
                        <div
                          className={`text-[9px] sm:text-[10px] font-bold tracking-wider ${
                            isActive ? 'text-blue-500' : 'text-[var(--text-secondary)]'
                          }`}
                        >
                          STEP {s.step}
                        </div>
                        <div className="text-[11px] sm:text-xs font-semibold leading-tight">
                          {s.title}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Receipt Breakdown */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Items & Pricing */}
          <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-sm font-bold">
              <PackageCheck className="h-4 w-4 text-blue-500" />
              <span>Order Receipt</span>
            </div>

            <div className="space-y-3 divide-y divide-slate-500/10">
              {snap.items.map((item) => (
                <div key={item.key} className="pt-3 first:pt-0 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">
                      {item.name} × {item.qty}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] truncate">
                      {[item.variant, item.color !== 'Default' ? item.color : null]
                        .filter(Boolean)
                        .join(' • ')}
                    </div>
                  </div>
                  <div className="text-sm font-bold shrink-0">
                    ৳{(item.price * item.qty).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-slate-500/10 pt-4 text-xs">
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Subtotal</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  ৳{snap.subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>Delivery ({snap.isDhaka ? 'Inside Dhaka' : 'Outside Dhaka'})</span>
                <span className="font-semibold text-[var(--text-primary)]">
                  ৳{snap.shippingFee}
                </span>
              </div>
              {snap.codCharge > 0 && (
                <div className="flex justify-between text-amber-600 dark:text-amber-400">
                  <span>COD Condition Charge ({snap.isDhaka ? '1%' : '1.5%'})</span>
                  <span className="font-semibold">৳{snap.codCharge.toLocaleString()}</span>
                </div>
              )}
              {snap.discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Coupon Discount</span>
                  <span className="font-semibold">−৳{snap.discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-500/10 pt-3 text-base font-bold">
                <span>{snap.payment === 'cod' ? 'Total Payable' : 'Total Paid'}</span>
                <span className="text-blue-500">৳{snap.total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Customer & Actions */}
          <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold">
                <MapPin className="h-4 w-4 text-blue-500" />
                <span>Shipping &amp; Contact</span>
              </div>
              <div className="rounded-2xl bg-slate-500/[0.06] p-4 space-y-1.5 text-xs">
                <div className="font-semibold text-sm">{name}</div>
                <div className="text-[var(--text-secondary)]">{phone}</div>
                <div className="text-[var(--text-secondary)]">{email}</div>
                <div className="pt-1 text-[var(--text-primary)]">
                  {address}, {city} {postal}
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onNavigate?.('dashboard')}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-500 py-3 text-xs font-semibold transition-colors cursor-pointer"
                style={{ color: '#ffffff' }}
              >
                View in Dashboard
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowMemoModal(true)}
                  className="flex items-center justify-center gap-1.5 rounded-2xl bg-slate-500/[0.08] hover:bg-slate-500/[0.15] py-2.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Receipt
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate?.('shop')}
                  className="flex items-center justify-center rounded-2xl bg-slate-500/[0.08] hover:bg-slate-500/[0.15] py-2.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Online Cash Memo / Invoice Modal */}
        {showMemoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-md overflow-y-auto">
            <div className="relative w-full max-w-2xl rounded-3xl bg-white text-slate-900 shadow-2xl overflow-hidden">
              {/* Memo Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 sm:px-8 py-6">
                <div>
                  <div className="text-2xl font-extrabold italic tracking-tight text-slate-900">
                    qbits
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    Qbits Technology Bangladesh • Official Online Memo
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      snap.payment === 'cod'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {snap.payment === 'cod' ? 'COD • PAY ON DELIVERY' : 'PAID ONLINE'}
                  </span>
                  <div className="mt-2 text-xs font-mono font-bold text-slate-800">
                    MEMO #{orderId}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Date: {new Date().toLocaleDateString('en-GB')}
                  </div>
                </div>
              </div>

              {/* Customer & Payment Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-slate-200 px-6 sm:px-8 py-5 text-xs">
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Billed &amp; Shipped To
                  </div>
                  <div className="font-bold text-sm text-slate-900">{name}</div>
                  <div className="text-slate-600">{phone} • {email}</div>
                  <div className="text-slate-600">
                    {address}, {city} {postal}
                  </div>
                </div>
                <div className="space-y-1 sm:text-right">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Payment Details
                  </div>
                  <div className="font-semibold text-slate-800">{paymentLabel}</div>
                  {txId && (
                    <div className="font-mono text-[11px] text-emerald-700">TxID: {txId}</div>
                  )}
                  <div className="text-slate-500">
                    Zone: {snap.isDhaka ? 'Inside Dhaka' : 'Outside Dhaka'}
                  </div>
                </div>
              </div>

              {/* Itemized Memo Table */}
              <div className="px-6 sm:px-8 py-5 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                      <th className="pb-2.5 font-semibold">SL</th>
                      <th className="pb-2.5 font-semibold">Item &amp; Variant</th>
                      <th className="pb-2.5 font-semibold text-center">Qty</th>
                      <th className="pb-2.5 font-semibold text-right">Unit</th>
                      <th className="pb-2.5 font-semibold text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {snap.items.map((item, idx) => (
                      <tr key={item.key}>
                        <td className="py-3 text-slate-500">{idx + 1}</td>
                        <td className="py-3">
                          <div className="font-semibold text-slate-900">{item.name}</div>
                          <div className="text-[11px] text-slate-500">
                            {[item.variant, item.color !== 'Default' ? item.color : null]
                              .filter(Boolean)
                              .join(' • ')}
                          </div>
                        </td>
                        <td className="py-3 text-center font-medium">{item.qty}</td>
                        <td className="py-3 text-right text-slate-600">
                          ৳{item.price.toLocaleString()}
                        </td>
                        <td className="py-3 text-right font-semibold text-slate-900">
                          ৳{(item.price * item.qty).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Totals */}
                <div className="mt-4 ml-auto max-w-xs space-y-1.5 border-t border-slate-200 pt-4 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>৳{snap.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery ({snap.isDhaka ? 'Inside Dhaka' : 'Outside Dhaka'})</span>
                    <span>৳{snap.shippingFee}</span>
                  </div>
                  {snap.codCharge > 0 && (
                    <div className="flex justify-between text-amber-700">
                      <span>COD Condition Charge ({snap.isDhaka ? '1%' : '1.5%'})</span>
                      <span>৳{snap.codCharge.toLocaleString()}</span>
                    </div>
                  )}
                  {snap.discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Coupon Discount</span>
                      <span>−৳{snap.discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-slate-900">
                    <span>{snap.payment === 'cod' ? 'Total Payable' : 'Total Paid'}</span>
                    <span className="text-blue-600">৳{snap.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 sm:px-8 py-4">
                <span className="text-[11px] text-slate-500">
                  System-generated online memo • 2-Year Official Qbits Warranty
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print / Save PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMemoModal(false)}
                    className="rounded-xl border border-slate-300 bg-white hover:bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-12 sm:px-8 text-white">
      <div className="mb-8 border-b border-white/10 pb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#2699fb]">
          Secure Checkout
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
          Complete Your Order
        </h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Shipping & Payment */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-6 sm:p-8">
            <h2 className="mb-5 text-lg font-semibold">Shipping Address</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs text-zinc-400">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-zinc-400">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs text-zinc-400">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs text-zinc-400">Street Address</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-zinc-400">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-zinc-400">Postal Code</label>
                <input
                  type="text"
                  required
                  value={postal}
                  onChange={(e) => setPostal(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Billing / Payment Address</h2>
              <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
                <input
                  type="checkbox"
                  checked={sameAsShipping}
                  onChange={(e) => setSameAsShipping(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#2699fb]"
                />
                <span>Same as shipping address</span>
              </label>
            </div>

            {sameAsShipping ? (
              <p className="mt-3 text-xs text-zinc-400">
                Using shipping address: <span className="text-zinc-200">{address}, {city} {postal}</span>
              </p>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs text-zinc-400">Billing Name</label>
                  <input
                    type="text"
                    required
                    value={billingName}
                    onChange={(e) => setBillingName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-zinc-400">Billing Phone</label>
                  <input
                    type="tel"
                    required
                    value={billingPhone}
                    onChange={(e) => setBillingPhone(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs text-zinc-400">Billing Street Address</label>
                  <input
                    type="text"
                    required
                    value={billingAddress}
                    onChange={(e) => setBillingAddress(e.target.value)}
                    placeholder="House / Road / Area"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-zinc-400">City</label>
                  <input
                    type="text"
                    required
                    value={billingCity}
                    onChange={(e) => setBillingCity(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-zinc-400">Postal Code</label>
                  <input
                    type="text"
                    required
                    value={billingPostal}
                    onChange={(e) => setBillingPostal(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-950 p-6 sm:p-8">
            <h2 className="mb-5 text-lg font-semibold">Payment Method</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  id: 'cod',
                  label: 'Cash on Delivery',
                  sub: `${isDhaka ? '1%' : '1.5%'} COD condition fee`,
                  icon: Banknote,
                },
                { id: 'bkash', label: 'bKash Payment', sub: 'Instant wallet pay', icon: Smartphone },
                { id: 'sslcommerz', label: 'SSLCommerz', sub: 'Cards / MFS / Bank', icon: CreditCard },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPayment(m.id)}
                    className={`flex flex-col items-start gap-1.5 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      payment === m.id
                        ? m.id === 'bkash'
                          ? 'border-[#E2136E] bg-[#E2136E]/10'
                          : 'border-[#2699fb] bg-[#2699fb]/10'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        m.id === 'bkash' ? 'text-[#E2136E]' : 'text-[#2699fb]'
                      }`}
                    />
                    <span className="text-xs font-semibold text-white">{m.label}</span>
                    <span className="text-[11px] text-zinc-400">{m.sub}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-20 rounded-3xl border border-white/10 bg-zinc-950 p-6 sm:p-8">
            <h2 className="mb-5 text-lg font-semibold">Order Summary</h2>
            <div className="space-y-3 border-b border-white/10 pb-5 text-sm">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div key={item.key} className="flex justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-zinc-200 font-medium truncate">
                        {item.name} × {item.qty}
                      </div>
                      <div className="text-[11px] text-zinc-500 truncate">
                        {[item.variant, item.color !== 'Default' ? item.color : null]
                          .filter(Boolean)
                          .join(' • ')}
                      </div>
                    </div>
                    <span className="font-medium shrink-0">
                      ৳{(item.price * item.qty).toLocaleString()}
                    </span>
                  </div>
                ))
              ) : (
                <div className="flex justify-between">
                  <span className="text-zinc-400">Qbits Lania MX2 × {qty}</span>
                  <span className="font-medium">৳{subtotal.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-zinc-400">
                  Delivery Charge ({isDhaka ? 'Inside Dhaka' : 'Outside Dhaka'})
                </span>
                <span className="font-medium text-white">৳{shippingFee}</span>
              </div>
              {payment === 'cod' && (
                <div className="flex justify-between text-amber-300/90">
                  <span>COD Condition Charge ({isDhaka ? '1%' : '1.5%'})</span>
                  <span className="font-medium">৳{codCharge.toLocaleString()}</span>
                </div>
              )}
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Coupon Discount</span>
                  <span>−৳{discount.toLocaleString()}</span>
                </div>
              )}
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter coupon code"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white outline-none focus:border-[#2699fb]"
                />
                <button
                  type="button"
                  onClick={applyCoupon}
                  className="shrink-0 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold hover:bg-white/20 cursor-pointer"
                >
                  Apply
                </button>
              </div>

              {/* Coupon Suggestions */}
              <div className="space-y-2">
                <p className="text-[11px] font-medium text-zinc-500">Available Coupons (Click to apply):</p>
                <div className="grid grid-cols-1 gap-2">
                  {suggestions.map((s) => {
                    const active = appliedCoupon?.code === s.code;
                    return (
                      <button
                        key={s.code}
                        type="button"
                        onClick={() => applyCode(s.code)}
                        className={`relative flex items-center justify-between overflow-hidden rounded-xl border border-dashed px-4 py-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#2699fb] bg-[#2699fb]/15 text-[#2699fb]'
                            : 'border-white/20 bg-white/[0.03] text-zinc-300 hover:border-[#2699fb]/60'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider">
                          <Ticket className="h-3.5 w-3.5 text-[#2699fb]" />
                          {s.code}
                        </span>
                        <span className="rounded-md bg-[#2699fb]/15 px-2 py-0.5 text-[10px] font-semibold text-[#2699fb]">
                          {s.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-baseline justify-between border-t border-white/10 pt-5">
              <span className="text-sm text-zinc-400">Total</span>
              <span className="text-3xl font-bold text-white">৳{total.toLocaleString()}</span>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#2699fb] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2699fb]/25 hover:bg-[#1a85e0] cursor-pointer"
            >
              Place Order
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="mt-5 flex items-center justify-center gap-4 text-[11px] text-zinc-500">
              <span className="flex items-center gap-1"><Truck className="h-3.5 w-3.5 text-[#2699fb]" /> Standard Delivery</span>
              <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-[#2699fb]" /> 2-Yr Warranty</span>
            </div>
          </div>
        </div>
      </form>

      {/* OTP Verification Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-zinc-950 p-7 shadow-2xl text-white">
            <button
              type="button"
              aria-label="Close OTP verification"
              onClick={() => setShowOtpModal(false)}
              className="absolute top-5 right-5 rounded-full p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2699fb]/15 text-[#2699fb]">
              <KeyRound className="h-6 w-6" />
            </div>

            <h2 className="mt-4 text-xl font-bold">Verify Phone with OTP</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
              We sent a 6-digit verification code to{' '}
              <span className="font-semibold text-white">{phone}</span> to confirm your order of{' '}
              <span className="font-semibold text-white">৳{total.toLocaleString()}</span>.
            </p>

            {/* Demo OTP hint for testing */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#2699fb]/30 bg-[#2699fb]/10 px-3.5 py-2 text-xs">
              <span className="text-zinc-300">Demo Verification Code:</span>
              <span className="font-mono font-bold tracking-widest text-[#2699fb]">
                {generatedOtp}
              </span>
            </div>

            <form onSubmit={handleVerifyOtp} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs text-zinc-400">Enter 6-Digit OTP</label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  autoFocus
                  value={otpInput}
                  onChange={(e) => {
                    setOtpInput(e.target.value.replace(/\D/g, ''));
                    if (otpError) setOtpError('');
                  }}
                  placeholder="• • • • • •"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center font-mono text-lg font-bold tracking-[0.45em] text-white outline-none focus:border-[#2699fb]"
                />
                {otpError && <p className="mt-2 text-xs text-rose-400">{otpError}</p>}
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2699fb] py-3 text-sm font-semibold text-white shadow-lg shadow-[#2699fb]/25 hover:bg-[#1a85e0] cursor-pointer"
              >
                {payment === 'cod'
                  ? 'Verify & Place Order'
                  : payment === 'bkash'
                  ? 'Verify & Continue to bKash'
                  : 'Verify & Continue to SSLCommerz'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-4 flex items-center justify-between text-xs text-zinc-400">
              <span>Didn&apos;t receive the code?</span>
              {resendTimer > 0 ? (
                <span className="font-mono text-zinc-500">Resend in {resendTimer}s</span>
              ) : (
                <button
                  type="button"
                  onClick={sendOtpCode}
                  className="font-semibold text-[#2699fb] hover:underline cursor-pointer"
                >
                  Resend OTP
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* bKash / SSLCommerz Payment Gateway Modal */}
      {showGatewayModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-md">
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 shadow-2xl text-white">
            {/* Gateway Branded Header */}
            <div
              className="flex items-center justify-between px-6 py-5"
              style={{
                background:
                  payment === 'bkash'
                    ? 'linear-gradient(135deg, #E2136E 0%, #9E0B4B 100%)'
                    : 'linear-gradient(135deg, #0F4C81 0%, #1E73BE 100%)',
              }}
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  {payment === 'bkash' ? 'bKash Checkout' : 'SSLCommerz Secure Gateway'}
                </div>
                <div className="mt-0.5 text-lg font-bold text-white">Qbits Technology</div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-white/80">Payable Amount</div>
                <div className="text-xl font-bold text-white">৳{total.toLocaleString()}</div>
              </div>
            </div>

            <button
              type="button"
              aria-label="Cancel payment"
              onClick={() => setShowGatewayModal(false)}
              className="absolute top-3 right-3 rounded-full p-1 text-white/75 hover:bg-black/20 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <form onSubmit={handleGatewayPay} className="p-6 space-y-5">
              {payment === 'bkash' ? (
                <>
                  <div className="space-y-4">
                    <div>
                      <label className="mb-1.5 block text-xs text-zinc-400">
                        Your bKash Account Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={bkashNumber}
                        onChange={(e) => setBkashNumber(e.target.value)}
                        placeholder="01XXXXXXXXX"
                        className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#E2136E]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs text-zinc-400">bKash PIN (Demo)</label>
                      <input
                        type="password"
                        required
                        maxLength={5}
                        value={bkashPin}
                        onChange={(e) => setBkashPin(e.target.value)}
                        placeholder="Enter 4 or 5 digit PIN"
                        className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#E2136E]"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white shadow-lg cursor-pointer transition-opacity hover:opacity-95"
                    style={{ backgroundColor: '#E2136E' }}
                  >
                    Confirm bKash Payment (৳{total.toLocaleString()})
                  </button>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-3 gap-2 rounded-2xl bg-white/5 p-1 text-xs font-semibold">
                    {[
                      { id: 'card', label: 'Cards' },
                      { id: 'mfs', label: 'Mobile Pay' },
                      { id: 'bank', label: 'Net Banking' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSslTab(t.id)}
                        className={`rounded-xl py-2 transition-colors cursor-pointer ${
                          sslTab === t.id
                            ? 'bg-[#2699fb] text-white'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {sslTab === 'card' && (
                    <div className="space-y-3">
                      <div>
                        <label className="mb-1 block text-xs text-zinc-400">
                          Card Number (VISA / Mastercard / AMEX)
                        </label>
                        <input
                          type="text"
                          required
                          value={sslCardNumber}
                          onChange={(e) => setSslCardNumber(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-mono text-white outline-none focus:border-[#2699fb]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="mb-1 block text-xs text-zinc-400">Expiry</label>
                          <input
                            type="text"
                            required
                            value={sslExpiry}
                            onChange={(e) => setSslExpiry(e.target.value)}
                            className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-mono text-white outline-none focus:border-[#2699fb]"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs text-zinc-400">CVV / CVC</label>
                          <input
                            type="password"
                            required
                            maxLength={4}
                            value={sslCvv}
                            onChange={(e) => setSslCvv(e.target.value)}
                            className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-mono text-white outline-none focus:border-[#2699fb]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {sslTab === 'mfs' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
                        {['bKash', 'Nagad', 'Rocket'].map((w) => (
                          <div
                            key={w}
                            className="rounded-xl border border-white/15 bg-white/5 py-2.5 text-center text-zinc-200"
                          >
                            {w}
                          </div>
                        ))}
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-zinc-400">Mobile Wallet Number</label>
                        <input
                          type="tel"
                          required
                          value={bkashNumber}
                          onChange={(e) => setBkashNumber(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                        />
                      </div>
                    </div>
                  )}

                  {sslTab === 'bank' && (
                    <div>
                      <label className="mb-1.5 block text-xs text-zinc-400">Select Partner Bank</label>
                      <select
                        value={sslBank}
                        onChange={(e) => setSslBank(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-zinc-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2699fb]"
                      >
                        <option value="Dutch-Bangla Bank">Dutch-Bangla Bank (NexusPay)</option>
                        <option value="BRAC Bank">BRAC Bank (Astha)</option>
                        <option value="City Bank">City Bank (Citytouch)</option>
                        <option value="Eastern Bank">Eastern Bank (EBL Skybanking)</option>
                      </select>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2699fb] py-3 text-sm font-semibold text-white shadow-lg shadow-[#2699fb]/25 hover:bg-[#1a85e0] cursor-pointer"
                  >
                    Pay ৳{total.toLocaleString()} via SSLCommerz
                  </button>
                </>
              )}

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
                <Lock className="h-3 w-3 text-emerald-400" />
                <span>
                  Powered by{' '}
                  <strong className="text-zinc-300">
                    {payment === 'bkash' ? 'bkash-payment-gateway v2.0.1' : 'sslcommerz-lts v1.2.0'}
                  </strong>
                </span>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
