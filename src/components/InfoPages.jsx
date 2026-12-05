import { useState } from 'react';
import {
  ShieldCheck,
  CreditCard,
  Truck,
  RotateCcw,
  Award,
  Building2,
  Mail,
  Phone,
  MapPin,
  Ticket,
  Lock,
  FileText,
  HelpCircle,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  Send,
  Search,
} from 'lucide-react';

const COUPONS = [
  { code: 'QBITS10', label: '10% OFF', type: 'percent', value: 10, desc: '10% off on any Qbits system order' },
  { code: 'SAVE2000', label: '৳2,000 OFF', type: 'flat', value: 2000, desc: 'Flat ৳2,000 discount on Mini PCs & Laptops' },
  { code: 'NEWUSER500', label: '৳500 OFF', type: 'flat', value: 500, desc: 'Welcome bonus for Qbits ID members' },
];

const FAQ_LIST = [
  {
    cat: 'Orders & OTP',
    q: 'How do I verify my order with OTP?',
    a: 'At checkout, clicking Place Order sends a 6-digit verification code to your phone number. Enter that code to confirm Cash on Delivery or proceed to bKash / SSLCommerz payment.',
  },
  {
    cat: 'Delivery & COD',
    q: 'What are the delivery and COD condition charges?',
    a: 'Delivery is ৳60 inside Dhaka (24–48 hours) and ৳150 outside Dhaka (2–4 business days). Cash on Delivery carries a 1% courier condition charge inside Dhaka and 1.5% outside Dhaka. Paying via bKash or SSLCommerz has zero COD charge.',
  },
  {
    cat: 'Orders & OTP',
    q: 'Which online payment methods are supported?',
    a: 'You can pay securely via bKash Wallet or SSLCommerz (supporting VISA, Mastercard, AMEX, Nagad, Rocket, and Bangladeshi Net Banking) or choose Cash on Delivery.',
  },
  {
    cat: 'Hardware & RAM',
    q: 'Can I upgrade RAM and NVMe SSD later without voiding warranty?',
    a: 'Yes. Qbits laptops and Mini PCs feature accessible SO-DIMM memory slots and M.2 NVMe bays so you can upgrade storage and RAM cleanly.',
  },
  {
    cat: 'Hardware & RAM',
    q: 'Does Lumina 15F need an external power brick?',
    a: 'No. When connected to a full-function USB-C port (like on Cassiopeia R5, Sigma X2, or Lania MX2), a single USB-C cable carries both video and power.',
  },
  {
    cat: 'Warranty & Support',
    q: 'What does the 2-Year Official Qbits Warranty cover?',
    a: 'Every Qbits system includes 24 months of official hardware coverage for motherboard, processor, display panel, memory, and official BIOS/driver engineering support in Bangladesh.',
  },
  {
    cat: 'Warranty & Support',
    q: 'Where can I download official drivers and BIOS updates?',
    a: 'Visit the Drivers & Manuals page from the navigation menu and select your exact Qbits model to download verified Windows 11/10 and Linux driver packages.',
  },
  {
    cat: 'Warranty & Support',
    q: 'How can I contact Qbits Support directly?',
    a: 'Email us at info@myqbits.com, call 01312145675 or 02-58055541, or visit our Dhaka service center at 793/1, Monipur, Mirpur-2, Dhaka.',
  },
];

const PAGE_DATA = {
  'ordering-payment': {
    eyebrow: 'Customer Service',
    title: 'Ordering & Payment',
    subtitle: 'Secure, OTP-verified checkout with flexible payment options across Bangladesh.',
    icon: CreditCard,
    sections: [
      {
        heading: 'Supported Payment Methods',
        body: 'Qbits accepts Cash on Delivery (COD), bKash Wallet Payment, and SSLCommerz Secure Gateway (supporting VISA, Mastercard, AMEX, Nagad, Rocket, and Bangladeshi Net Banking).',
      },
      {
        heading: 'OTP Phone Verification',
        body: 'To prevent unauthorized or accidental orders, every checkout requires a quick 6-digit OTP verification on your phone number before order confirmation or gateway redirection.',
      },
      {
        heading: 'Instant Online Memo',
        body: 'Once confirmed, you receive an itemized Online Cash Memo with your Order ID, Transaction ID, delivery zone, and warranty status—ready to view or print anytime.',
      },
    ],
  },
  'shipping-policy': {
    eyebrow: 'Customer Service',
    title: 'Shipping Policy',
    subtitle: 'Reliable nationwide courier dispatch from our Dhaka fulfillment center.',
    icon: Truck,
    sections: [
      {
        heading: 'Inside Dhaka Delivery',
        body: 'Flat delivery charge of ৳60. Orders confirmed before 3:00 PM are typically delivered within 24–48 hours.',
      },
      {
        heading: 'Outside Dhaka Delivery',
        body: 'Flat nationwide delivery charge of ৳150 via trusted courier partners, arriving within 2–4 business days.',
      },
      {
        heading: 'Cash on Delivery (COD) Condition Fee',
        body: 'For Cash on Delivery orders, a standard courier condition fee of 1% applies inside Dhaka and 1.5% applies outside Dhaka. Pre-paying via bKash or SSLCommerz avoids COD condition fees.',
      },
    ],
  },
  'return-policy': {
    eyebrow: 'Customer Service',
    title: 'Return Policy',
    subtitle: 'Fair, transparent replacement and return coverage for peace of mind.',
    icon: RotateCcw,
    sections: [
      {
        heading: '7-Day Replacement Guarantee',
        body: 'If your Qbits hardware arrives with a manufacturing defect, physical transit damage, or wrong specification, report it within 7 days of delivery for a priority replacement.',
      },
      {
        heading: 'Return Conditions',
        body: 'Returned units must include the original retail box, power adapter, accessories, and Online Memo/Invoice without unauthorized physical damage or liquid exposure.',
      },
      {
        heading: 'Refund Timeline',
        body: 'Approved refunds for bKash or SSLCommerz payments are processed back to the original payment channel within 5–7 business days.',
      },
    ],
  },
  'warranty-policy': {
    eyebrow: 'Customer Service',
    title: 'Warranty Policy',
    subtitle: '2-Year Official Qbits Hardware Warranty backed by local engineers.',
    icon: Award,
    sections: [
      {
        heading: '24-Month Hardware Coverage',
        body: 'All Qbits laptops, Mini PCs, and monitors carry a 2-year official brand warranty covering internal hardware defects under normal operating conditions.',
      },
      {
        heading: 'How to Claim Warranty',
        body: 'Register your serial number via Register My Product or your Qbits Dashboard, and bring your device or Online Memo to our Mirpur-2, Dhaka service center (or ship via courier).',
      },
      {
        heading: 'Exclusions',
        body: 'Physical impact damage, liquid spills, unauthorized third-party motherboard repair, or power surge damage outside recommended adapter specs are not covered.',
      },
    ],
  },
  'about-us': {
    eyebrow: 'Information',
    title: 'About Qbits',
    subtitle: 'Engineering dependable, upgrade-friendly computing hardware in Bangladesh.',
    icon: Building2,
    sections: [
      {
        heading: 'Our Mission',
        body: 'Qbits builds precision laptops, ultra-compact Mini PCs, and portable displays engineered for developers, creators, students, and modern enterprises—combining global silicon with local engineering support.',
      },
      {
        heading: 'Upgrade-First Architecture',
        body: 'Unlike sealed disposable devices, Qbits systems are designed with accessible DDR4 SO-DIMM memory slots and M.2 NVMe storage bays so your hardware scales with your career.',
      },
      {
        heading: 'Official Registration',
        body: 'Qbits Technology Bangladesh • 793/1, Monipur, Mirpur-2, Dhaka • Trade License: TRAD/DNCC/021013/2022.',
      },
    ],
  },
  'privacy-policy': {
    eyebrow: 'Legal & Privacy',
    title: 'Privacy Policy',
    subtitle: 'How Qbits protects your personal, contact, and payment information.',
    icon: Lock,
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We collect only the name, phone number, email address, and shipping details required to verify OTPs, fulfill hardware orders, and activate your 2-year warranty.',
      },
      {
        heading: 'Payment Security',
        body: 'Online transactions are processed through encrypted bKash and SSLCommerz gateways. Qbits never stores your card CVV or bKash PIN on our servers.',
      },
      {
        heading: 'Zero Data Selling',
        body: 'We never sell or rent customer contact information to third-party marketers. Reach out to info@myqbits.com anytime to update or remove your account data.',
      },
    ],
  },
  'terms-conditions': {
    eyebrow: 'Legal & Terms',
    title: 'Terms & Conditions',
    subtitle: 'Standard terms governing purchases, warranties, and website usage.',
    icon: FileText,
    sections: [
      {
        heading: 'Orders & Pricing',
        body: 'All prices are listed in Bangladeshi Taka (BDT / ৳). Qbits reserves the right to verify stock availability and confirm orders via OTP or phone call prior to dispatch.',
      },
      {
        heading: 'Warranty & Service',
        body: 'Official warranty coverage applies strictly to genuine Qbits hardware purchased through authorized channels with a valid serial number and invoice.',
      },
      {
        heading: 'Governing Law',
        body: 'All transactions and disputes are governed by the applicable laws of the People’s Republic of Bangladesh.',
      },
    ],
  },
};

export function InfoPages({
  page,
  onNavigate,
  collectedCoupons = [],
  onCollectCoupon,
}) {
  const [serial, setSerial] = useState('');
  const [model, setModel] = useState('Qbits Cassiopeia R5');
  const [regContact, setRegContact] = useState('');
  const [regSuccess, setRegSuccess] = useState('');

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const [openFaq, setOpenFaq] = useState(0);
  const [faqQuery, setFaqQuery] = useState('');
  const [faqCat, setFaqCat] = useState('All');

  if (page === 'register-product') {
    return (
      <section className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-12 sm:px-8 text-[var(--text-primary)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 liquid-glass rounded-3xl p-8 sm:p-10 space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
                <ShieldCheck className="h-4 w-4" />
                Customer Service
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold">Register My Product</h1>
              <p className="text-sm text-[var(--text-secondary)]">
                Activate your 2-Year Official Qbits Hardware Warranty and receive BIOS &amp; driver
                alerts.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!serial.trim()) return;
                setRegSuccess(
                  `Device ${model} (SN: ${serial.trim().toUpperCase()}) registered for 24-month warranty!`
                );
                setSerial('');
                setRegContact('');
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                  Product Model
                </label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Qbits Cassiopeia R5">Qbits Cassiopeia R5</option>
                  <option value="Qbits Lania Mini F">Qbits Lania Mini F</option>
                  <option value="Qbits Lania MX2">Qbits Lania MX2</option>
                  <option value="Qbits Lumina 15F">Qbits Lumina 15F</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                  Serial Number
                </label>
                <input
                  type="text"
                  required
                  value={serial}
                  onChange={(e) => setSerial(e.target.value)}
                  placeholder="e.g. QB-MX2-8841209"
                  className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                  Purchase Email or Phone
                </label>
                <input
                  type="text"
                  required
                  value={regContact}
                  onChange={(e) => setRegContact(e.target.value)}
                  placeholder="you@example.com or +880 17..."
                  className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div className="sm:col-span-2 flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="rounded-2xl bg-blue-600 hover:bg-blue-500 px-6 py-3 text-xs font-semibold cursor-pointer"
                  style={{ color: '#ffffff' }}
                >
                  Register Product
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate?.('dashboard')}
                  className="rounded-2xl bg-slate-500/[0.08] hover:bg-slate-500/[0.15] px-5 py-3 text-xs font-semibold cursor-pointer"
                >
                  Open Dashboard
                </button>
              </div>
            </form>

            {regSuccess && (
              <div className="flex items-center gap-2 rounded-2xl bg-emerald-500/15 px-4 py-3 text-xs font-semibold text-emerald-500">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{regSuccess}</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 liquid-glass rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-500">
                Why Register?
              </span>
              <h2 className="text-2xl font-bold">2-Year Official Qbits Care</h2>
              <div className="space-y-3 text-xs">
                {[
                  { title: 'Instant Serial Verification', desc: 'Priority service at our Mirpur-2, Dhaka engineering center.' },
                  { title: 'Driver & BIOS Alerts', desc: 'Get notified whenever verified firmware updates release.' },
                  { title: 'Faster RMA & Replacement', desc: 'No paper invoice hunting — your Online Memo stays linked.' },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl bg-slate-500/[0.06] p-4 space-y-1">
                    <div className="font-semibold text-[var(--text-primary)]">{item.title}</div>
                    <div className="text-[var(--text-secondary)]">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate?.('warranty-policy')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-blue-500 hover:underline cursor-pointer self-start"
            >
              Read Full Warranty Policy
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (page === 'offers-coupons') {
    return (
      <section className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-12 sm:px-8 text-[var(--text-primary)] space-y-6">
        <div className="liquid-glass rounded-3xl p-8 sm:p-10 space-y-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
            <Ticket className="h-4 w-4" />
            Offers &amp; Coupons
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold">Exclusive Qbits Promo Codes</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Collect a coupon below and apply it directly on the Checkout page.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COUPONS.map((c) => {
            const collected = collectedCoupons.some((x) => x.code === c.code);
            return (
              <div
                key={c.code}
                className="liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-base font-bold text-blue-500">{c.code}</span>
                    <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-500">
                      {c.label}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {c.desc}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={collected}
                  onClick={() => onCollectCoupon?.(c)}
                  className={`w-full rounded-2xl py-2.5 text-xs font-semibold transition-colors ${
                    collected
                      ? 'bg-emerald-500/15 text-emerald-500 cursor-default'
                      : 'bg-blue-600 hover:bg-blue-500 text-white cursor-pointer'
                  }`}
                >
                  {collected ? 'Collected ✓' : 'Collect Coupon'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => onNavigate?.('shop')}
            className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-500 px-6 py-3 text-xs font-semibold cursor-pointer"
            style={{ color: '#ffffff' }}
          >
            Shop Hardware &amp; Apply Coupon
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    );
  }

  if (page === 'contact') {
    return (
      <section className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-12 sm:px-8 text-[var(--text-primary)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 liquid-glass rounded-3xl p-7 sm:p-8 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-500">
              Information
            </span>
            <h1 className="text-3xl font-bold">Contact Qbits</h1>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              Have questions about specs, corporate orders, or warranty service? Reach our Dhaka
              team directly.
            </p>
            <div className="space-y-3 text-xs pt-2">
              <div className="flex items-start gap-3 rounded-2xl bg-slate-500/[0.06] p-3.5">
                <MapPin className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                <span>793/1, Monipur, Mirpur-2, Dhaka, Bangladesh</span>
              </div>
              <a
                href="mailto:info@myqbits.com"
                className="flex items-center gap-3 rounded-2xl bg-slate-500/[0.06] p-3.5 hover:bg-blue-500/10 transition-colors"
              >
                <Mail className="h-4 w-4 text-blue-500 shrink-0" />
                <span className="font-semibold">info@myqbits.com</span>
              </a>
              <div className="flex items-center gap-3 rounded-2xl bg-slate-500/[0.06] p-3.5">
                <Phone className="h-4 w-4 text-blue-500 shrink-0" />
                <span>01312145675, 02-58055541</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 liquid-glass rounded-3xl p-7 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold">Send a Message</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactSent(true);
                setContactName('');
                setContactEmail('');
                setContactMsg('');
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="Your Email"
                  className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <textarea
                rows={4}
                required
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                placeholder="How can we help you?"
                className="w-full rounded-xl bg-slate-500/[0.08] border border-[var(--border-subtle)] p-3.5 text-sm outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-500 px-6 py-3 text-xs font-semibold cursor-pointer"
                style={{ color: '#ffffff' }}
              >
                <Send className="h-3.5 w-3.5" />
                Send Inquiry
              </button>
            </form>
            {contactSent && (
              <p className="rounded-2xl bg-emerald-500/15 px-4 py-3 text-xs font-semibold text-emerald-500">
                Message sent! Our support team will reply to your email shortly.
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (page === 'faq') {
    const categories = ['All', 'Orders & OTP', 'Delivery & COD', 'Hardware & RAM', 'Warranty & Support'];
    const filteredFaqs = FAQ_LIST.filter((item) => {
      const catOk = faqCat === 'All' || item.cat === faqCat;
      const qOk =
        !faqQuery.trim() ||
        item.q.toLowerCase().includes(faqQuery.toLowerCase()) ||
        item.a.toLowerCase().includes(faqQuery.toLowerCase());
      return catOk && qOk;
    });

    return (
      <section className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-12 sm:px-8 text-[var(--text-primary)] space-y-6">
        <div className="liquid-glass rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <HelpCircle className="h-4 w-4" />
              Help Center
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold">Frequently Asked Questions</h1>
            <p className="text-sm text-[var(--text-secondary)] max-w-xl">
              Quick answers on OTP checkout, delivery &amp; COD charges, hardware upgrades, and
              your 2-year official Qbits warranty.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-secondary)]" />
            <input
              type="text"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full rounded-2xl bg-slate-500/[0.08] border border-[var(--border-subtle)] pl-10 pr-4 py-2.5 text-xs outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="liquid-glass rounded-3xl p-6 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Topics
              </div>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFaqCat(cat);
                      setOpenFaq(0);
                    }}
                    className={`rounded-2xl px-4 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                      faqCat === cat
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                        : 'bg-slate-500/[0.06] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="liquid-glass rounded-3xl p-6 space-y-3">
              <div className="text-sm font-bold">Still need help?</div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Reach our Dhaka engineering support desk or grab official BIOS &amp; drivers.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate?.('contact')}
                  className="rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs font-semibold cursor-pointer"
                  style={{ color: '#ffffff' }}
                >
                  Contact Support
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate?.('drivers')}
                  className="rounded-xl bg-slate-500/[0.08] hover:bg-slate-500/[0.15] px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Drivers Hub
                </button>
              </div>
            </div>
          </aside>

          {/* Right Accordion List */}
          <div className="lg:col-span-8 space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="liquid-glass rounded-3xl p-8 text-center text-sm text-[var(--text-secondary)]">
                No matching questions found for &ldquo;{faqQuery}&rdquo;.
              </div>
            ) : (
              filteredFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="liquid-glass rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500">
                          {item.cat}
                        </span>
                        <div className="text-sm font-semibold">{item.q}</div>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-blue-500' : 'text-[var(--text-secondary)]'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-3 text-xs leading-relaxed text-[var(--text-secondary)] border-t border-slate-500/10">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
    );
  }

  const info = PAGE_DATA[page] || PAGE_DATA['about-us'];
  const Icon = info.icon;

  return (
    <section className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-12 sm:px-8 text-[var(--text-primary)] space-y-6">
      <div className="liquid-glass rounded-3xl p-8 sm:p-10 space-y-3">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
          <Icon className="h-4 w-4" />
          {info.eyebrow}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold">{info.title}</h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-2xl">{info.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {info.sections.map((sec) => (
          <div key={sec.heading} className="liquid-glass rounded-3xl p-6 sm:p-7 space-y-2.5">
            <h2 className="text-base font-bold">{sec.heading}</h2>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              {sec.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
