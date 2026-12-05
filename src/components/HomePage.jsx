import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Cpu,
  Monitor,
  HardDrive,
  MemoryStick,
  ShieldCheck,
  Award,
  Headphones,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  Layers,
  Laptop,
  Box,
  Zap,
  Thermometer,
  Lock,
  SlidersHorizontal,
  Wifi,
  Usb,
  Gauge,
  Building2,
  Code2,
  Palette,
  Plane,
  TrendingUp,
} from 'lucide-react';

const IMAGES = {
  laniaBanner:
    '/images/qb-41b6538e29.webp',
  laniaMiniF:
    '/images/qb-abfd823e01.webp',
  cassiopeiaHero:
    '/images/qb-863fb23dd1.webp',
  cassiopeiaLaptop:
    '/images/qb-12feed61c1.webp',
  luminaHero:
    '/images/qb-2514b1cb99.webp',
  luminaCard:
    '/images/qb-9a126fa6c4.webp',
  atlasR3:
    '/images/qb-0219517176.webp',
  roverX2:
    '/images/qb-65c72c9c9e.webp',
  aboutQbits:
    '/images/qb-1f73d9344c.webp',
};

const HERO_SLIDES = [
  {
    id: 'cassiopeia-r5',
    badge: 'Flagship Business Laptop',
    title: 'Qbits Cassiopeia R5',
    subtitle: 'Pro-Grade AMD Ryzen™ 5 PRO Power. Built for Unstoppable Workflows.',
    description:
      'Engineered with the AMD Ryzen 5 PRO 5650H (6 Cores, 12 Threads), expandable up to 64GB DDR4 RAM, and a 180-degree FHD IPS display in a sleek 2.0 kg chassis.',
    price: 'BDT 75,000',
    image: IMAGES.cassiopeiaHero,
    thumb: IMAGES.cassiopeiaLaptop,
    route: 'cassiopeia-r5',
    highlights: ['Ryzen 5 PRO 5650H', 'Up to 64GB RAM', '15.6" FHD IPS', 'Privacy Shutter'],
  },
  {
    id: 'lania-mx2',
    badge: 'Compact Workstation Mini PC',
    title: 'Qbits Lania MX2',
    subtitle: 'Desktop-Class Performance in an Ultra-Compact 0.7L Form Factor.',
    description:
      'Power multi-display studios, development rigs, and enterprise desks with 12th Gen Intel Core processors, triple 4K display output, and whisper-quiet active cooling.',
    price: 'BDT 68,500',
    image: IMAGES.laniaBanner,
    thumb: IMAGES.laniaMiniF,
    route: 'lania-mx2',
    highlights: ['Intel Core i5/i7', 'Triple 4K Output', 'Dual LAN Ports', 'VESA Mountable'],
  },
  {
    id: 'lumina-15f',
    badge: 'Portable Dual-Screen Display',
    title: 'Qbits Lumina 15F',
    subtitle: 'Expand Your Workspace Anywhere with a Single USB-C Cable.',
    description:
      'A featherweight 680g 15.6-inch Full HD IPS portable monitor with 100% sRGB color accuracy, magnetic smart stand, and zero-driver plug-and-play setup.',
    price: 'BDT 26,500',
    image: IMAGES.luminaHero,
    thumb: IMAGES.luminaCard,
    route: 'lumina-15f',
    highlights: ['15.6" FHD IPS', '100% sRGB', 'Single USB-C', '680g Slim Frame'],
  },
];

const PRODUCT_HIGHLIGHTS = [
  {
    id: 'cassiopeia-r5',
    useCase: 'developers',
    category: 'Laptop Series',
    badge: 'Best for Developers & Enterprise',
    name: 'Cassiopeia R5',
    tagline: 'Enterprise reliability meets workstation speed.',
    summary:
      'Powered by AMD Ryzen™ 5 PRO 5650H with Radeon™ Integrated Graphics, Cassiopeia R5 handles heavy multitasking, Docker builds, and creative suites effortlessly while keeping your data safe with a hardware webcam privacy shutter.',
    price: 'BDT 75,000',
    image: IMAGES.cassiopeiaLaptop,
    imageFit: 'contain',
    route: 'cassiopeia-r5',
    dotColor: 'bg-blue-400 shadow-blue-400/60',
    glow: 'bg-blue-500/20',
    accent: 'from-blue-600/20 via-indigo-500/10 to-transparent',
    specs: [
      { icon: Cpu, label: 'Processor', value: 'AMD Ryzen 5 PRO 5650H (Up to 4.2GHz)' },
      { icon: MemoryStick, label: 'Memory', value: '16GB DDR4-3200 (Expandable to 64GB)' },
      { icon: HardDrive, label: 'Storage', value: '512GB PCIe Gen4 NVMe M.2 SSD' },
      { icon: Monitor, label: 'Display', value: '15.6" FHD IPS Anti-Glare, 180° Hinge' },
    ],
    perks: [
      'Hardware Camera Privacy Shutter',
      'Backlit Ergonomic Keyboard with Numpad',
      '8-Hour Battery Backup + Fast Charge',
    ],
  },
  {
    id: 'lania-mx2',
    useCase: 'workstation',
    category: 'Mini PC Series',
    badge: 'Ultra-Compact Powerhouse',
    name: 'Lania MX2',
    tagline: 'Full desktop architecture. Fraction of the footprint.',
    summary:
      'Designed for modern offices, trading desks, and home labs, Lania MX2 packs desktop-grade Intel Core H-series processing, dual-channel memory, and triple 4K@60Hz display support into a precision aluminum chassis.',
    price: 'BDT 68,500',
    image: IMAGES.laniaMiniF,
    imageFit: 'cover',
    route: 'lania-mx2',
    dotColor: 'bg-cyan-400 shadow-cyan-400/60',
    glow: 'bg-cyan-500/20',
    accent: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    specs: [
      { icon: Cpu, label: 'Processor', value: 'Intel® Core™ H-Series Multi-Core' },
      { icon: MemoryStick, label: 'Memory', value: 'Dual-Channel DDR4 SO-DIMM' },
      { icon: HardDrive, label: 'Expansion', value: 'Dual M.2 NVMe + 2.5" SATA Bay' },
      { icon: Monitor, label: 'Display Out', value: 'Triple 4K@60Hz (HDMI + USB-C + DP)' },
    ],
    perks: [
      '0.7L Space-Saving Aluminum Chassis',
      'Whisper-Quiet Smart Thermal Control',
      'Wi-Fi 6 + Dual Gigabit Ethernet',
    ],
  },
  {
    id: 'lumina-15f',
    useCase: 'creative',
    category: 'Monitor Series',
    badge: 'Mobile Productivity Companion',
    name: 'Lumina 15F',
    tagline: 'True dual-screen freedom in your backpack.',
    summary:
      'Turn any café, hotel room, or client desk into a dual-monitor command center. Lumina 15F connects via a single USB-C cable for both power and video, delivering vivid 100% sRGB color without needing an external power brick.',
    price: 'BDT 26,500',
    image: IMAGES.luminaHero,
    imageFit: 'cover',
    route: 'lumina-15f',
    dotColor: 'bg-violet-400 shadow-violet-400/60',
    glow: 'bg-violet-500/20',
    accent: 'from-violet-500/20 via-purple-500/10 to-transparent',
    specs: [
      { icon: Monitor, label: 'Panel', value: '15.6" FHD (1920×1080) Matte IPS' },
      { icon: Sparkles, label: 'Color', value: '100% sRGB, 300 Nits Brightness' },
      { icon: Layers, label: 'Ports', value: '2× Full-Function USB-C + Mini HDMI' },
      { icon: Box, label: 'Portability', value: '680g Ultra-Slim Metal Body' },
    ],
    perks: [
      'Single-Cable USB-C Plug & Play',
      'Magnetic Foldable Smart Cover Included',
      'Built-in Dual Stereo Speakers',
    ],
  },
];

const SECONDARY_HIGHLIGHTS = [
  {
    id: 'sigma-x2',
    category: 'Ultrabook Series',
    name: 'Sigma X2',
    tagline: 'Featherlight precision for executives on the move.',
    summary:
      'CNC-machined aluminum body, all-day endurance, and instant wake performance tailored for leaders, analysts, and creators.',
    price: 'BDT 82,000',
    image: IMAGES.roverX2,
    imageFit: 'cover',
    frameBg: 'bg-[#130a22]',
    route: 'sigma-x2',
    highlights: ['14" QHD+ Display', 'All-Day Battery', 'Thunderbolt™ 4'],
  },
  {
    id: 'lania-x1',
    category: 'Workstation & AIO',
    name: 'Lania X1',
    tagline: 'Clean desk architecture with zero compromise.',
    summary:
      'Built for sustained studio workloads, multi-monitor setups, and high-throughput enterprise environments.',
    price: 'BDT 74,000',
    image: IMAGES.atlasR3,
    imageFit: 'contain',
    frameBg: 'bg-white',
    route: 'lania-x1',
    highlights: ['High-Airflow Chassis', 'Pro I/O Array', '2-Year Warranty'],
  },
];

const ECOSYSTEM_PILLARS = [
  {
    icon: Laptop,
    title: 'Laptops',
    desc: 'Pro-grade Ryzen & Intel notebooks',
    route: 'cassiopeia-r5',
    dot: 'bg-blue-400',
  },
  {
    icon: Box,
    title: 'Mini PCs',
    desc: 'Compact 0.7L desktop powerhouses',
    route: 'lania-mx2',
    dot: 'bg-cyan-400',
  },
  {
    icon: Monitor,
    title: 'Portable Displays',
    desc: 'Single-cable USB-C dual screens',
    route: 'lumina-15f',
    dot: 'bg-violet-400',
  },
  {
    icon: Cpu,
    title: 'Workstations',
    desc: 'High-throughput studio & enterprise',
    route: 'sigma-x2',
    dot: 'bg-emerald-400',
  },
];

const USE_CASE_FILTERS = [
  { id: 'all', label: 'All Flagships' },
  { id: 'developers', label: 'Developers & Pro' },
  { id: 'workstation', label: 'Compact Workstation' },
  { id: 'creative', label: 'Dual-Screen Mobile' },
];

const QUICK_COMPARE_ROWS = [
  {
    label: 'Form Factor',
    r5: '15.6" Pro Laptop (2.0 kg)',
    mx2: '0.7L Mini PC',
    l15f: '15.6" Portable Display (680g)',
  },
  {
    label: 'Core Engine',
    r5: 'AMD Ryzen 5 PRO 5650H',
    mx2: 'Intel Core H-Series',
    l15f: '100% sRGB Matte IPS Panel',
  },
  {
    label: 'Expandability',
    r5: 'Up to 64GB RAM + Gen4 NVMe',
    mx2: 'Dual SO-DIMM + Dual NVMe',
    l15f: 'Dual USB-C + Mini HDMI',
  },
  {
    label: 'Best For',
    r5: 'Coding, Enterprise, Travel',
    mx2: 'Multi-4K Desk & Home Lab',
    l15f: 'Anywhere Dual-Screen Setup',
  },
];

const WORKLOAD_PROFILES = [
  {
    id: 'dev',
    icon: Code2,
    label: 'Software & DevOps',
    headline: 'Compile, containerize, and run local VMs without thermal throttling.',
    recommendation: 'Cassiopeia R5 + 64GB DDR4 Upgrade',
    route: 'cassiopeia-r5',
    metrics: [
      { label: 'Docker & CI Builds', value: '6C / 12T Sustained 45W' },
      { label: 'Linux Compatibility', value: 'Ubuntu / Fedora Verified' },
      { label: 'Memory Ceiling', value: '64GB Dual-Channel DDR4' },
    ],
  },
  {
    id: 'studio',
    icon: Palette,
    label: 'Design & Multi-4K',
    headline: 'Drive three 4K displays simultaneously from a desk footprint smaller than a book.',
    recommendation: 'Lania MX2 + Lumina 15F',
    route: 'lania-mx2',
    metrics: [
      { label: 'Display Outputs', value: '3× 4K@60Hz Native' },
      { label: 'Color Fidelity', value: '100% sRGB IPS Calibration' },
      { label: 'Acoustic Floor', value: '< 26 dBA Quiet Idle' },
    ],
  },
  {
    id: 'enterprise',
    icon: Building2,
    label: 'Enterprise & Finance',
    headline: 'Hardware-level privacy, dual Gigabit networking, and predictable 2-year fleet support.',
    recommendation: 'Cassiopeia R5 / Lania X1 Fleet',
    route: 'lania-x1',
    metrics: [
      { label: 'Physical Privacy', value: 'Hardware Camera Shutter' },
      { label: 'Wired Reliability', value: 'Dual RJ45 Gigabit LAN' },
      { label: 'Warranty Coverage', value: '2-Year Official Qbits Care' },
    ],
  },
  {
    id: 'travel',
    icon: Plane,
    label: 'Hybrid & Travel',
    headline: 'Set up a full dual-monitor workstation in any hotel, lounge, or client boardroom.',
    recommendation: 'Sigma X2 + Lumina 15F',
    route: 'lumina-15f',
    metrics: [
      { label: 'Monitor Weight', value: '680g Slim Aluminum' },
      { label: 'Cable Clutter', value: '1× USB-C Power + Video' },
      { label: 'Battery Endurance', value: 'Up to 8 Hours Mobility' },
    ],
  },
];

const IO_HIGHLIGHTS = [
  {
    icon: Usb,
    title: 'Full-Function USB-C',
    detail: 'Power Delivery + DisplayPort Alt Mode + 10Gbps data over a single reversible cable.',
  },
  {
    icon: Wifi,
    title: 'Wi-Fi 6 & Dual Gigabit LAN',
    detail: 'Ultra-low-latency wireless and redundant wired ports for servers, labs, and offices.',
  },
  {
    icon: Monitor,
    title: 'Native Multi-4K Output',
    detail: 'HDMI 2.0, DisplayPort, and USB-C video out—no fragile third-party dongles required.',
  },
  {
    icon: Gauge,
    title: 'PCIe Gen4 & Dual SO-DIMM',
    detail: 'Tool-friendly bottom access lets you scale RAM and NVMe storage as projects grow.',
  },
];

const PRODUCT_PROJECTIONS = [
  {
    name: 'Cassiopeia R5',
    category: 'Flagship Laptop',
    route: 'cassiopeia-r5',
    dot: 'bg-blue-400',
    scoreLabel: 'Cinebench R23 Multi',
    scoreValue: '8,259 pts',
    barWidth: 'w-[92%]',
    barColor: 'from-blue-500 to-indigo-500',
    projections: [
      { k: '3-Yr Lifespan', v: 'Up to 64GB RAM' },
      { k: 'Power Target', v: '45W Sustained Zen 3' },
    ],
  },
  {
    name: 'Lania Mini F',
    category: 'Budget Mini PC',
    route: 'lania-mini-f',
    dot: 'bg-cyan-400',
    scoreLabel: 'Power Efficiency',
    scoreValue: '15W TDP • 0.35 kg',
    barWidth: 'w-[86%]',
    barColor: 'from-cyan-400 to-blue-500',
    projections: [
      { k: 'Footprint Saved', v: '92% vs Desktop Tower' },
      { k: 'Storage Boost', v: '2× M.2 NVMe Gen 3' },
    ],
  },
  {
    name: 'Lania MX2',
    category: 'Workstation Mini PC',
    route: 'lania-mx2',
    dot: 'bg-emerald-400',
    scoreLabel: 'Display Throughput',
    scoreValue: 'Triple 4K @ 60Hz',
    barWidth: 'w-[90%]',
    barColor: 'from-emerald-400 to-cyan-500',
    projections: [
      { k: 'Chassis Volume', v: '0.7L VESA Ready' },
      { k: 'Expansion', v: 'Dual NVMe + SATA' },
    ],
  },
  {
    name: 'Lumina 15F',
    category: 'Portable Display',
    route: 'lumina-15f',
    dot: 'bg-violet-400',
    scoreLabel: 'Productivity Lift',
    scoreValue: '+42% Dual-Screen',
    barWidth: 'w-[88%]',
    barColor: 'from-violet-500 to-pink-500',
    projections: [
      { k: 'Color Gamut', v: '100% sRGB IPS' },
      { k: 'Setup Time', v: '1× USB-C Instant' },
    ],
  },
];

const DEPLOYMENT_STORIES = [
  {
    tag: 'Engineering Teams',
    title: 'Dhaka FinTech & SaaS Squads',
    setup: 'Cassiopeia R5 (32GB) + Lumina 15F',
    summary:
      'Developers run local Kubernetes clusters and dual-screen IDE/terminal layouts across office and home without carrying bulky chargers.',
    route: 'cassiopeia-r5',
  },
  {
    tag: 'Creative & Trading Studios',
    title: 'Multi-Display Command Desks',
    setup: 'Lania MX2 (VESA Mounted)',
    summary:
      'Mounted cleanly behind triple 4K monitors, Lania MX2 eliminates tower clutter while sustaining all-day rendering and chart feeds.',
    route: 'lania-mx2',
  },
  {
    tag: 'Consultants & Founders',
    title: 'Zero-Compromise Mobile Kit',
    setup: 'Sigma X2 + Lumina 15F',
    summary:
      'Client presentations and live spreadsheets run smoothly side-by-side with a single USB-C cable straight out of a backpack.',
    route: 'lumina-15f',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Can I upgrade RAM and SSD storage later without voiding warranty?',
    a: 'Yes. Qbits laptops and Mini PCs use standard, accessible SO-DIMM memory slots and M.2 NVMe bays so you can expand up to 64GB RAM and add secondary storage cleanly.',
  },
  {
    q: 'Does Lumina 15F require an external power adapter when connected to a laptop?',
    a: 'No. If your laptop or Mini PC supports USB-C DisplayPort Alt Mode with power output (such as Cassiopeia R5, Sigma X2, or Lania MX2), a single USB-C cable carries both video and power.',
  },
  {
    q: 'Are Qbits systems compatible with Linux distributions like Ubuntu or Fedora?',
    a: 'Yes. Both AMD Ryzen PRO and Intel Core platforms used across Cassiopeia R5 and Lania MX2 have mainline Linux kernel support for Wi-Fi, graphics acceleration, and USB-C display output.',
  },
  {
    q: 'What does the 2-Year Official Qbits Warranty cover?',
    a: 'All Qbits systems include a 2-year official warranty covering motherboard, processor, display panel, memory, and official BIOS/driver engineering support in Bangladesh.',
  },
];

function GlassDot({ className = 'bg-blue-400' }) {
  return (
    <span className="relative inline-flex items-center justify-center w-3 h-3 shrink-0">
      <span className={`absolute inset-0 rounded-full opacity-45 blur-[3px] ${className}`} />
      <span
        className={`relative w-2 h-2 rounded-full ring-1 ring-white/50 shadow-inner ${className}`}
      />
    </span>
  );
}

export function HomePage({ onNavigate }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeFilter, setActiveFilter] = useState('all');
  const [showCompareMatrix, setShowCompareMatrix] = useState(false);
  const [activeWorkload, setActiveWorkload] = useState('dev');
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentHero = HERO_SLIDES[activeSlide];
  const filteredHighlights =
    activeFilter === 'all'
      ? PRODUCT_HIGHLIGHTS
      : PRODUCT_HIGHLIGHTS.filter((item) => item.useCase === activeFilter);
  const currentWorkload =
    WORKLOAD_PROFILES.find((w) => w.id === activeWorkload) || WORKLOAD_PROFILES[0];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* 1. HERO SHOWCASE BANNER WITH APPLE LIQUID GLASS DOCK */}
      <section className="relative w-full min-h-[540px] md:min-h-[710px] flex items-center overflow-hidden bg-[#07090e]">
        <img fetchPriority="high" decoding="sync"
          src={currentHero.image}
          alt={currentHero.title}
          className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 scale-[1.02]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(7,9,14,0.94) 0%, rgba(7,9,14,0.78) 48%, rgba(7,9,14,0.32) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 20% 50%, rgba(59,130,246,0.2), transparent 55%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-10 pt-12 pb-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div key={currentHero.id} className="lg:col-span-7 space-y-5 animate-fade-up">
            <span
              className="liquid-glass-pill inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase"
              style={{ color: '#bfdbfe' }}
            >
              <GlassDot className="bg-blue-400" />
              {currentHero.badge}
            </span>

            <h1
              className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08]"
              style={{ color: '#ffffff' }}
            >
              {currentHero.title}
            </h1>

            <p className="text-lg md:text-xl font-medium leading-snug" style={{ color: '#e2e8f0' }}>
              {currentHero.subtitle}
            </p>

            <p className="text-sm md:text-base leading-relaxed max-w-xl" style={{ color: '#cbd5e1' }}>
              {currentHero.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {currentHero.highlights.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/10 border border-white/20 backdrop-blur-md shadow-inner"
                  style={{ color: '#f8fafc' }}
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate(currentHero.route)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30 cursor-pointer"
                style={{ color: '#ffffff' }}
              >
                Buy Now — {currentHero.price}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(currentHero.route)}
                className="liquid-glass-pill inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm hover:bg-white/20 transition-all cursor-pointer"
                style={{ color: '#ffffff' }}
              >
                Product Details
              </button>
            </div>
          </div>

          {/* Interactive Apple Liquid Glass Hero Switcher Dock */}
          <div className="lg:col-span-5 hidden lg:flex flex-col gap-3 items-end">
            <div className="w-full max-w-sm space-y-2.5 p-3.5 rounded-2xl bg-black/45 border border-white/20 backdrop-blur-2xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28)]">
              <div className="px-2.5 pt-1 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <GlassDot className="bg-emerald-400" />
                  Spotlight Lineup
                </span>
                <span>0{activeSlide + 1} / 0{HERO_SLIDES.length}</span>
              </div>
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-2xl text-left transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-white/15 border-white/35 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)]'
                        : 'bg-white/5 border-transparent hover:bg-white/10'
                    }`}
                  >
                    <img loading="lazy" decoding="async"
                      src={slide.thumb}
                      alt={slide.title}
                      className="w-12 h-12 rounded-xl object-contain bg-black/30 p-1 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold truncate" style={{ color: '#ffffff' }}>
                        {slide.title}
                      </div>
                      <div className="text-[11px] truncate text-slate-300">From {slide.price}</div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? 'text-blue-400 translate-x-0.5' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile / Bottom Controls */}
        <div className="absolute bottom-6 left-0 right-0 z-10 max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between lg:hidden">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.title}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeSlide ? 'w-8 bg-blue-500' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous highlight"
              onClick={() =>
                setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
              style={{ color: '#ffffff' }}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next highlight"
              onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-colors cursor-pointer"
              style={{ color: '#ffffff' }}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. ECOSYSTEM QUICK JUMP BAR — APPLE LIQUID GLASS TILES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mt-6 lg:-mt-9 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {ECOSYSTEM_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.title}
                type="button"
                onClick={() => onNavigate(pillar.route)}
                className="liquid-glass rounded-2xl p-4 sm:p-5 text-left hover:border-blue-500/50 hover:-translate-y-0.5 transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center ring-1 ring-blue-500/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <GlassDot className={pillar.dot} />
                    <ArrowRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
                <h3 className="font-semibold text-base text-[var(--text-primary)]">{pillar.title}</h3>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{pillar.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. PRODUCT HIGHLIGHTS — FILTERABLE FLAGSHIP SHOWCASE */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-blue-500" />
              Product Highlights
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-1.5 text-[var(--text-primary)]">
              Engineered for Peak Performance
            </h2>
            <p className="text-sm md:text-base text-[var(--text-secondary)] mt-2 max-w-2xl">
              Explore key hardware highlights, architectural advantages, and real-world capabilities
              before jumping straight to each product&apos;s dedicated landing page.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl liquid-glass">
            {USE_CASE_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => {
                  setActiveFilter(filter.id);
                  setShowCompareMatrix(false);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  !showCompareMatrix && activeFilter === filter.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {filter.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowCompareMatrix((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                showCompareMatrix
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-[var(--bg-surface)]/70 text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-blue-500/40'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Quick Compare
            </button>
          </div>
        </div>

        {/* Optional Quick Spec Comparison Matrix */}
        {showCompareMatrix ? (
          <>
            <div className="md:hidden space-y-4">
              {[
                { name: 'Cassiopeia R5', price: 'From BDT 75,000', route: 'cassiopeia-r5', key: 'r5' },
                { name: 'Lania MX2', price: 'From BDT 68,500', route: 'lania-mx2', key: 'mx2' },
                { name: 'Lumina 15F', price: 'From BDT 26,500', route: 'lumina-15f', key: 'l15f' },
              ].map((prod) => (
                <div key={prod.route} className="liquid-glass rounded-2xl p-5 space-y-3 shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-500/10 pb-3">
                    <div className="text-base font-bold text-[var(--text-primary)]">{prod.name}</div>
                    <div className="text-xs text-blue-500 font-semibold">{prod.price}</div>
                  </div>
                  <div className="space-y-2 text-xs">
                    {QUICK_COMPARE_ROWS.map((row) => (
                      <div key={row.label} className="flex justify-between gap-3">
                        <span className="text-[var(--text-secondary)] shrink-0">{row.label}</span>
                        <span className="font-medium text-[var(--text-primary)] text-right">{row[prod.key]}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(prod.route)}
                    style={{ color: '#ffffff' }}
                    className="w-full mt-2 rounded-xl bg-blue-600 py-2.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Explore {prod.name}
                  </button>
                </div>
              ))}
            </div>
            <div className="hidden md:block liquid-glass rounded-3xl overflow-x-auto shadow-xl">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-500/10">
                  <th className="p-6 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    Specification
                  </th>
                  <th className="p-6">
                    <div className="text-base font-bold text-[var(--text-primary)]">Cassiopeia R5</div>
                    <div className="text-xs text-blue-500 font-semibold mt-0.5">From BDT 75,000</div>
                  </th>
                  <th className="p-6">
                    <div className="text-base font-bold text-[var(--text-primary)]">Lania MX2</div>
                    <div className="text-xs text-blue-500 font-semibold mt-0.5">From BDT 68,500</div>
                  </th>
                  <th className="p-6">
                    <div className="text-base font-bold text-[var(--text-primary)]">Lumina 15F</div>
                    <div className="text-xs text-blue-500 font-semibold mt-0.5">From BDT 26,500</div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-500/10 text-sm">
                {QUICK_COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-[var(--bg-surface)]/40 transition-colors">
                    <td className="p-5 font-semibold text-[var(--text-secondary)]">{row.label}</td>
                    <td className="p-5 font-medium text-[var(--text-primary)]">{row.r5}</td>
                    <td className="p-5 font-medium text-[var(--text-primary)]">{row.mx2}</td>
                    <td className="p-5 font-medium text-[var(--text-primary)]">{row.l15f}</td>
                  </tr>
                ))}
                <tr>
                  <td className="p-5 font-semibold text-[var(--text-secondary)]">Landing Page</td>
                  {(['cassiopeia-r5', 'lania-mx2', 'lumina-15f']).map((route) => (
                    <td key={route} className="p-5">
                      <button
                        type="button"
                        onClick={() => onNavigate(route)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer"
                        style={{ color: '#ffffff' }}
                      >
                        Product Details
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          </>
        ) : (
          <div className="space-y-10">
            {filteredHighlights.map((product, index) => {
              const isReversed = index % 2 === 1;
              return (
                <article
                  key={product.id}
                  className="liquid-glass rounded-3xl overflow-hidden shadow-xl hover:border-blue-500/40 transition-all"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Visual Showcase Side — Dark Studio Hardware Stage */}
                    <div
                      className={`lg:col-span-5 relative min-h-[320px] lg:min-h-[450px] flex items-center justify-center overflow-hidden ${
                        product.imageFit === 'cover' ? 'p-0 bg-slate-900' : 'p-8 bg-gradient-to-br from-slate-100 via-blue-50/70 to-indigo-100/60'
                      } ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      {product.imageFit !== 'cover' && (
                        <>
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${product.accent} opacity-90 pointer-events-none`}
                          />
                          <div
                            className={`absolute w-64 h-64 rounded-full blur-3xl opacity-70 pointer-events-none ${product.glow}`}
                          />
                        </>
                      )}
                      <div className="absolute top-5 left-5 z-10">
                        <span
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-black/55 border border-white/25 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28)]"
                          style={{ color: '#f8fafc' }}
                        >
                          <GlassDot className={product.dotColor} />
                          {product.category}
                        </span>
                      </div>
                      <img loading="lazy" decoding="async"
                        src={product.image}
                        alt={product.name}
                        className={
                          product.imageFit === 'cover'
                            ? 'w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105'
                            : 'relative z-10 w-full max-w-[380px] h-auto max-h-[320px] object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-105'
                        }
                      />
                    </div>

                    {/* Informative Details Side */}
                    <div
                      className={`lg:col-span-7 p-7 md:p-10 flex flex-col justify-between space-y-6 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">
                            {product.badge}
                          </span>
                          <span className="text-sm font-bold px-3.5 py-1 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">
                            From {product.price}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
                            {product.name}
                          </h3>
                          <p className="text-base font-medium text-[var(--text-secondary)] mt-1">
                            {product.tagline}
                          </p>
                        </div>

                        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                          {product.summary}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                          {product.specs.map((spec) => {
                            const SpecIcon = spec.icon;
                            return (
                              <div
                                key={spec.label}
                                className="rounded-2xl p-3.5 bg-slate-500/[0.06] flex items-start gap-3"
                              >
                                <SpecIcon className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                                <div>
                                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                                    {spec.label}
                                  </div>
                                  <div className="text-xs font-semibold text-[var(--text-primary)] mt-0.5">
                                    {spec.value}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                          {product.perks.map((perk) => (
                            <div
                              key={perk}
                              className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span>{perk}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-500/10 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onNavigate(product.route)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 transition-colors shadow-md shadow-blue-600/20 cursor-pointer"
                          style={{ color: '#ffffff' }}
                        >
                          Buy Now
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate(product.route)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-blue-500/50 text-[var(--text-primary)] transition-colors cursor-pointer"
                        >
                          Product Details
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Secondary Duo Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {SECONDARY_HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className="liquid-glass rounded-3xl overflow-hidden flex flex-col justify-between hover:border-blue-500/40 transition-all shadow-lg group"
            >
              <div>
                <div className={`relative h-56 w-full overflow-hidden ${item.frameBg}`}>
                  <img loading="lazy" decoding="async"
                    src={item.image}
                    alt={item.name}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      item.imageFit === 'cover'
                        ? 'object-cover object-bottom'
                        : 'object-contain p-5'
                    }`}
                  />
                </div>

                <div className="p-7 pb-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-500">
                      <GlassDot className="bg-blue-500" />
                      {item.category}
                    </span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">
                      From {item.price}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-[var(--text-primary)]">{item.name}</h3>
                    <p className="text-sm font-medium text-[var(--text-secondary)] mt-0.5">
                      {item.tagline}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)] mt-2">
                      {item.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {item.highlights.map((tag) => (
                      <div
                        key={tag}
                        className="rounded-2xl px-3 py-2.5 bg-slate-500/[0.06] text-center text-[11px] font-semibold text-[var(--text-primary)] flex items-center justify-center"
                      >
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-7 py-5 border-t border-slate-500/10 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer shadow-md shadow-blue-600/20"
                  style={{ color: '#ffffff' }}
                >
                  Buy Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-blue-500/50 text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  Learn More
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE WORKLOAD & PERFORMANCE FINDER */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="liquid-glass rounded-3xl p-7 md:p-11 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
                <GlassDot className="bg-cyan-400" />
                Workload Intelligence
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mt-1.5 text-[var(--text-primary)]">
                Match Your Hardware to Your Workflow
              </h2>
              <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-xl">
                Select your daily workload to see the recommended Qbits architecture, sustained
                performance targets, and direct product link.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {WORKLOAD_PROFILES.map((profile) => {
                const Icon = profile.icon;
                const active = profile.id === activeWorkload;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => setActiveWorkload(profile.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer border ${
                      active
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/25'
                        : 'bg-[var(--bg-surface)]/70 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-blue-500/40'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {profile.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-500 border border-blue-500/20">
                Recommended: {currentWorkload.recommendation}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                {currentWorkload.headline}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate(currentWorkload.route)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer shadow-md shadow-blue-600/20"
                style={{ color: '#ffffff' }}
              >
                Explore Recommended System
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {currentWorkload.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl p-4 bg-slate-500/[0.06] space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      {m.label}
                    </span>
                    <GlassDot className="bg-emerald-400" />
                  </div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONNECTIVITY & I/O ECOSYSTEM */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-violet-400" />
              Connectivity Without Dongles
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mt-1.5 text-[var(--text-primary)]">
              Pro-Grade I/O Built Into Every Chassis
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tech-specs')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-blue-500 hover:text-blue-400 cursor-pointer"
          >
            Inspect Full Port Matrix
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {IO_HIGHLIGHTS.map((io) => {
            const Icon = io.icon;
            return (
              <div
                key={io.title}
                className="liquid-glass rounded-2xl p-6 space-y-3 hover:border-blue-500/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <GlassDot className="bg-blue-400" />
                </div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">{io.title}</h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{io.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. ARCHITECTURE & CRAFT BENTO GRID */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
            <GlassDot className="bg-emerald-400" />
            Architecture & Craft
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-1.5 text-[var(--text-primary)]">
            Why Engineers Choose Qbits
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 liquid-glass rounded-3xl p-7 flex flex-col justify-between gap-4 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/15 text-blue-500 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <GlassDot className="bg-blue-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                Zero-Throttle Sustained Performance
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-xl leading-relaxed">
                Whether compiling large repositories on Cassiopeia R5 or driving triple 4K displays
                from Lania MX2, Qbits systems are tuned for sustained thermal headroom without noisy
                fan spikes.
              </p>
            </div>
          </div>

          <div className="liquid-glass rounded-3xl p-7 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <GlassDot className="bg-emerald-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">Hardware-First Privacy</h3>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                Physical webcam shutter switches and enterprise-grade firmware protection keep
                sensitive meetings and codebases secure.
              </p>
            </div>
          </div>

          <div className="liquid-glass rounded-3xl p-7 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <div className="w-11 h-11 rounded-2xl bg-cyan-500/15 text-cyan-500 flex items-center justify-center">
                <Thermometer className="w-5 h-5" />
              </div>
              <GlassDot className="bg-cyan-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                Upgrade-Friendly Design
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                Accessible SO-DIMM memory slots and M.2 NVMe bays let your machine scale alongside
                your workload.
              </p>
            </div>
          </div>

          <div className="md:col-span-2 liquid-glass rounded-3xl p-7 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm text-[var(--text-primary)]">
                  2-Year Official Warranty
                </div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Genuine component coverage across all Qbits systems.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm text-[var(--text-primary)]">
                  Multi-Stage QA
                </div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Stress & display calibration tested before dispatch.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Headphones className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm text-[var(--text-primary)]">
                  Direct Engineer Support
                </div>
                <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                  Official drivers, BIOS updates & live assistance.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BEST PRODUCTS PROJECTIONS */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-blue-400" />
              Best Products Projections
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mt-1.5 text-[var(--text-primary)]">
              Projected Performance, Efficiency & 3-Year Value
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <TrendingUp className="w-4 h-4 text-blue-500" />
            Verified Lab & Real-World Telemetry
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRODUCT_PROJECTIONS.map((proj) => (
            <div
              key={proj.name}
              className="liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-5 hover:border-blue-500/40 hover:-translate-y-1 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-500">
                    {proj.category}
                  </span>
                  <GlassDot className={proj.dot} />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">{proj.name}</h3>
                  <div className="text-xs text-[var(--text-secondary)] mt-1">{proj.scoreLabel}</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {proj.scoreValue}
                  </div>
                </div>

                <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${proj.barWidth} ${proj.barColor}`}
                  />
                </div>

                <div className="space-y-2 pt-1">
                  {proj.projections.map((p) => (
                    <div
                      key={p.k}
                      className="flex items-center justify-between text-xs border-b border-slate-500/10/60 pb-1.5"
                    >
                      <span className="text-[var(--text-secondary)]">{p.k}</span>
                      <span className="font-semibold text-[var(--text-primary)]">{p.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(proj.route)}
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-2xl text-xs font-semibold bg-[var(--bg-surface)] hover:bg-blue-600 hover:text-white border border-[var(--border-subtle)] transition-colors cursor-pointer"
              >
                <span>Open Product Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 8. REAL-WORLD DEPLOYMENT STORIES */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-blue-400" />
              Best Products Projections
            </span>
            <h2 className="text-2xl md:text-3xl font-bold mt-1.5 text-[var(--text-primary)]">
              Projected Performance, Efficiency & 3-Year Value
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <TrendingUp className="w-4 h-4 text-blue-500" />
            Verified Lab & Real-World Telemetry
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRODUCT_PROJECTIONS.map((proj) => (
            <div
              key={proj.name}
              className="liquid-glass rounded-3xl p-6 flex flex-col justify-between gap-5 hover:border-blue-500/40 hover:-translate-y-1 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-500">
                    {proj.category}
                  </span>
                  <GlassDot className={proj.dot} />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">{proj.name}</h3>
                  <div className="text-xs text-[var(--text-secondary)] mt-1">{proj.scoreLabel}</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {proj.scoreValue}
                  </div>
                </div>

                <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${proj.barWidth} ${proj.barColor}`}
                  />
                </div>

                <div className="space-y-2 pt-1">
                  {proj.projections.map((p) => (
                    <div
                      key={p.k}
                      className="flex items-center justify-between text-xs border-b border-[var(--border-subtle)]/60 pb-1.5"
                    >
                      <span className="text-[var(--text-secondary)]">{p.k}</span>
                      <span className="font-semibold text-[var(--text-primary)]">{p.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(proj.route)}
                className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-2xl text-xs font-semibold bg-[var(--bg-surface)] hover:bg-blue-600 hover:text-white border border-[var(--border-subtle)] transition-colors cursor-pointer"
              >
                <span>Open Product Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 8. REAL-WORLD DEPLOYMENT STORIES */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
            <GlassDot className="bg-amber-400" />
            Real-World Deployments
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-1.5 text-[var(--text-primary)]">
            How Teams Run on Qbits
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEPLOYMENT_STORIES.map((story) => (
            <div
              key={story.title}
              className="liquid-glass rounded-3xl p-7 flex flex-col justify-between gap-5 hover:border-blue-500/40 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-500">
                    {story.tag}
                  </span>
                  <GlassDot className="bg-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{story.title}</h3>
                <div className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-500/[0.06] text-[var(--text-primary)] inline-block">
                  {story.setup}
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {story.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(story.route)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-500 hover:text-blue-400 cursor-pointer self-start"
              >
                Inspect Hardware
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20">
        <div className="liquid-glass rounded-3xl p-7 md:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-blue-400" />
              Hardware & Support FAQ
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
              Everything You Need to Know
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Quick answers on upgradability, Linux support, single-cable USB-C displays, and our
              official 2-year warranty.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('drivers')}
              className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 rounded-2xl text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-blue-500/50 text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Visit Driver & BIOS Hub
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-slate-500/[0.06] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--text-secondary)] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-blue-500' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs leading-relaxed text-[var(--text-secondary)] border-t border-slate-500/10/60 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. ABOUT QBITS BRAND STORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pb-14 sm:pb-24">
        <div
          className="relative rounded-3xl border border-white/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-2xl"
          style={{
            background: 'linear-gradient(125deg, #070e17 0%, #0b1624 55%, #09131f 100%)',
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 75% 50%, rgba(59,130,246,0.16), transparent 55%)',
            }}
          />
          <div className="relative z-10 lg:col-span-7 p-6 sm:p-8 md:p-12 space-y-4 sm:space-y-5">
            <span
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
              style={{ color: '#60a5fa' }}
            >
              <GlassDot className="bg-blue-400" />
              About Qbits
            </span>
            <h2 className="text-2xl md:text-3xl font-bold leading-snug" style={{ color: '#ffffff' }}>
              Built for Creators, Engineers & Modern Businesses
            </h2>
            <p className="text-sm leading-relaxed max-w-xl" style={{ color: '#cbd5e1' }}>
              Qbits designs precision computing hardware tailored for demanding workflows—combining
              high-efficiency AMD and Intel architectures, upgrade-friendly chassis design, and
              dependable local service without inflated markups.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('cassiopeia-r5')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 transition-colors cursor-pointer shadow-lg shadow-blue-600/25"
                style={{ color: '#ffffff' }}
              >
                Explore Cassiopeia R5
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('drivers')}
                className="liquid-glass-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold hover:bg-white/20 transition-colors cursor-pointer"
                style={{ color: '#ffffff' }}
              >
                Drivers & Downloads
              </button>
            </div>
          </div>
          <div className="relative z-10 lg:col-span-5 p-6 md:p-10 flex items-center justify-center">
            <div className="relative w-52 h-52 sm:w-72 sm:h-72 rounded-full overflow-hidden ring-1 ring-white/20 shadow-2xl shadow-blue-950/50">
              <img loading="lazy" decoding="async"
                src={IMAGES.aboutQbits}
                alt="About Qbits Engineering"
                className="w-full h-full object-cover scale-105"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
