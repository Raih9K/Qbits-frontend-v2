import React, { useState, useEffect } from 'react';
import {
  Usb,
  Monitor,
  Network,
  Zap,
  Headphones,
  Bluetooth,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

const MEDIA = {
  headerBg: '/images/qb-5917d81c32.webp',
  studioShot:
    '/images/qb-96b7747dfd.webp',
  n95Feature:
    '/images/qb-1f0bf93420.webp',
  n95Chip:
    '/images/qb-2d3b27331b.webp',
  cpuCompare:
    '/images/qb-9dd7e0c0f9.webp',
  cinebenchSvg:
    '/images/qb-5fd7c010fc.svg',
  passmarkSvg:
    '/images/qb-7f734475a2.svg',
  geekbenchSvg:
    '/images/qb-d3dd5f0332.svg',
  wdBadgeSvg:
    '/images/qb-fb64733e21.svg',
  wdSsdFeature:
    '/images/qb-1bf5b16418.webp',
  nvmeCompact:
    '/images/qb-891127082b.webp',
  nvmeFrontBack:
    '/images/qb-8c691c0ef9.webp',
  ramCompact:
    '/images/qb-6d3b2a2ec1.webp',
  ramModule:
    '/images/qb-82ff17aa1e.webp',
  ramUpgrade:
    '/images/qb-89e39bdfe0.webp',
  motherboard:
    '/images/qb-4b37ce5535.webp',
  frontPorts:
    '/images/qb-b726039148.webp',
  rearPorts:
    '/images/qb-0ee8d6c69b.webp',
  dualMonitor:
    '/images/qb-3ff4fe24c0.webp',
  palmSized:
    '/images/qb-a2caf693db.webp',
  vesaDemo:
    '/images/qb-8731bc155c.webp',
  vesaBehind:
    '/images/qb-bfb0a0a913.webp',
  vesaHidden:
    '/images/qb-abf6826c48.webp',
  vesaHoles:
    '/images/qb-d702a6aebb.webp',
  useProductivity:
    '/images/qb-05a4e13c0b.webp',
  useGaming:
    '/images/qb-c22a051a3f.webp',
  useAudioVideo:
    '/images/qb-4e80eaaa0d.webp',
  useEducation:
    '/images/qb-d9bafc1087.webp',
};

const TABS = [
  {
    id: 'specs',
    label: 'Specifications',
    activeClass: 'from-[#3B39CE] to-[#3B39CE] text-white shadow-indigo-500/30',
    idleClass: 'from-[#496BC2] to-[#B5B3FE] text-[#1e1b4b]',
  },
  {
    id: 'arch',
    label: 'Architecture',
    activeClass: 'from-[#7C24C1] to-[#7C24C1] text-white shadow-purple-500/30',
    idleClass: 'from-[#CCBFFF] to-[#E8C8FF] text-[#4c1d95]',
  },
  {
    id: 'perf',
    label: 'Performance Test',
    activeClass: 'from-[#BA267A] to-[#BA267A] text-white shadow-pink-500/30',
    idleClass: 'from-[#F9D2D3] to-[#FACDF7] text-[#831843]',
  },
  {
    id: 'compare',
    label: 'Comparison',
    activeClass: 'from-[#B93C39] to-[#B93C39] text-white shadow-rose-500/30',
    idleClass: 'from-[#F59E9E] to-[#F8D1A9] text-[#7f1d1d]',
  },
];

const USE_CASES = [
  {
    title: 'Productivity',
    tag: 'Office & Multitasking',
    image: MEDIA.useProductivity,
    alt: 'Qbits Lania Mini F Bangladesh office productivity workstation use case',
    desc: "The Lania Mini F Mini PC, equipped with the powerful Intel Alder Lake-N N95 processor, ensures smooth performance for professional and creative tasks. It's perfect for multitasking, running demanding software, and handling large files efficiently.",
  },
  {
    title: 'Lit Gaming',
    tag: 'Esports & Casual',
    image: MEDIA.useGaming,
    alt: 'Qbits Lania Mini F Bangladesh casual and esports gaming use case',
    desc: 'The Lania Mini F Mini PC delivers responsive and smooth graphics performance, making it suitable for light gaming. Enjoy a seamless gaming experience with reduced loading times and enhanced visual quality.',
  },
  {
    title: 'Audio and Video',
    tag: 'Media Editing',
    image: MEDIA.useAudioVideo,
    alt: 'Qbits Lania Mini F Bangladesh audio and video editing use case',
    desc: 'The Lania Mini F Mini PC excels in audio and video editing tasks. Its fast SSD storage and powerful processing capabilities support high-definition editing and playback, allowing for the smooth handling of large media files without any lag.',
  },
  {
    title: 'Education',
    tag: 'Coding & Learning',
    image: MEDIA.useEducation,
    alt: 'Qbits Lania Mini F Bangladesh education and software development use case',
    desc: 'The Lania Mini F Mini PC provides a reliable and efficient computing solution for educational environments. It enables students and educators to manage and access resources, assignments, and projects quickly and effortlessly, enhancing the overall learning experience.',
  },
];

function GlassDot({ className = 'bg-blue-500' }) {
  return (
    <span className="relative inline-flex items-center justify-center w-3 h-3 shrink-0">
      <span className={`absolute inset-0 rounded-full opacity-45 blur-[3px] ${className}`} />
      <span
        className={`relative w-2 h-2 rounded-full ring-1 ring-white/60 shadow-inner ${className}`}
      />
    </span>
  );
}

export function LaniaMiniFPage({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('specs');
  const [activeUseCase, setActiveUseCase] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);

  useEffect(() => {
    if (isSliderPaused) return undefined;
    const timer = setInterval(() => {
      setActiveUseCase((prev) => (prev + 1) % USE_CASES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isSliderPaused]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#070b14]">
        <div
          className="absolute inset-0 opacity-25 bg-cover bg-center"
          style={{ backgroundImage: `url('${MEDIA.headerBg}')` }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 75% 45%, rgba(55,114,255,0.28), transparent 55%), radial-gradient(circle at 20% 70%, rgba(84,240,254,0.14), transparent 50%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-10 sm:py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5 animate-fade-up">
            <span
              className="liquid-glass-pill inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: '#93c5fd' }}
            >
              <GlassDot className="bg-cyan-400" />
              Discover
            </span>

            <h1
              className="text-3xl sm:text-5xl md:text-[62px] font-bold leading-[1.06] tracking-tight"
              style={{ color: '#ffffff' }}
            >
              Lania Mini F
            </h1>

            <p className="text-base md:text-lg leading-relaxed max-w-xl" style={{ color: '#cbd5e1' }}>
              Powered by the Intel Alder Lake-N N95 processor, this sleek and versatile device is
              designed to deliver exceptional performance for all your computing needs.
            </p>

            {/* Quick Spec Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['Intel® N95 (3.4 GHz)', 'Up to 32GB DDR4', '0.35 kg Ultra-Compact', 'Dual HDMI'].map(
                (pill) => (
                  <span
                    key={pill}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/10 border border-white/20 backdrop-blur-md"
                    style={{ color: '#f8fafc' }}
                  >
                    {pill}
                  </span>
                )
              )}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold bg-[#3772FF] hover:bg-[#286CFF] transition-all shadow-lg shadow-blue-500/30 cursor-pointer"
                style={{ color: '#ffffff' }}
              >
                Buy Now
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tech-specs')}
                className="liquid-glass-pill inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold hover:bg-white/20 transition-all cursor-pointer"
                style={{ color: '#ffffff' }}
              >
                Full Specifications
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="absolute w-72 h-72 rounded-full bg-blue-500/25 blur-3xl pointer-events-none" />
            <img fetchPriority="high" decoding="sync"
              src={MEDIA.studioShot}
              alt="Qbits Lania Mini F Mini PC Studio Shot"
              className="relative z-10 w-full max-w-[500px] h-auto object-contain drop-shadow-2xl animate-float"
            />
          </div>
        </div>
      </section>

      {/* QUICK SECTION JUMP BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mt-4 sm:-mt-7 relative z-20">
        <div className="liquid-glass rounded-2xl p-2.5 sm:px-4 sm:py-3 flex flex-wrap sm:flex-nowrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2 sm:overflow-x-auto no-scrollbar shadow-lg">
          {[
            { id: 'lmf-overview', label: 'Overview' },
            { id: 'lmf-processor', label: 'Alder Lake N95' },
            { id: 'lmf-storage', label: 'NVMe Gen 3' },
            { id: 'lmf-cooling', label: 'RAM & Cooling' },
            { id: 'lmf-io', label: 'Connectivity' },
            { id: 'lmf-vesa', label: 'VESA Mount' },
            { id: 'lmf-use-cases', label: 'Use Cases' },
          ].map((nav) => (
            <a
              key={nav.id}
              href={`#${nav.id}`}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]/80 transition-all"
            >
              <GlassDot className="bg-blue-400" />
              {nav.label}
            </a>
          ))}
        </div>
      </div>

      {/* 2. SAY HELLO TO LANIA MINI F — APPLE LIQUID GLASS BENTO */}
      <section id="lmf-overview" className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 space-y-10 scroll-mt-20">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
            <GlassDot className="bg-blue-500" />
            Qbits Lania Mini F Budget Mini PC
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-bold text-[var(--text-primary)]">
            Say hello to Lania Mini F
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: Processor */}
          <div className="lg:col-span-7 liquid-glass rounded-3xl p-7 md:p-9 flex flex-col justify-between gap-6 hover:border-blue-500/40 transition-all">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
                  <GlassDot className="bg-blue-400" />
                  Processor
                </span>
                <h3 className="text-2xl md:text-[28px] font-bold text-[var(--text-primary)]">
                  Intel® 12th Gen Alder Lake-N95
                </h3>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-2xl p-3.5 bg-slate-500/[0.06]">
                    <div className="text-xs font-semibold text-[var(--text-secondary)]">Cores</div>
                    <div className="text-xs font-medium text-[var(--text-primary)] mt-1">
                      Quad-core setup using the Gracemont efficiency cores
                    </div>
                  </div>
                  <div className="rounded-2xl p-3.5 bg-slate-500/[0.06]">
                    <div className="text-xs font-semibold text-[var(--text-secondary)]">Threads</div>
                    <div className="text-xs font-medium text-[var(--text-primary)] mt-1">
                      Process four simultaneous streams of instructions
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:col-span-5 flex justify-center">
                <img loading="lazy" decoding="async"
                  src={MEDIA.n95Feature}
                  alt="Intel 12th Gen Alder Lake N95"
                  className="w-44 h-44 object-contain drop-shadow-xl transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2.5 sm:gap-3 pt-2 border-t border-[var(--border-subtle)]">
              <div className="rounded-2xl p-4 text-center bg-slate-500/[0.06]">
                <div className="text-2xl font-bold text-blue-500">15W</div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)] mt-0.5">
                  Thermal Design Power
                </div>
              </div>
              <div className="rounded-2xl p-4 text-center bg-slate-500/[0.06]">
                <div className="text-2xl font-bold text-blue-500">6 MB</div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)] mt-0.5">
                  Intel® Smart Cache
                </div>
              </div>
              <div className="rounded-2xl p-4 text-center bg-slate-500/[0.06]">
                <div className="text-2xl font-bold text-blue-500">3.40 GHz</div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)] mt-0.5">
                  Max Turbo
                </div>
              </div>
            </div>

            <p className="text-xs text-[var(--text-secondary)]">
              * Supports DDR4 memory and PCIe 3.0
            </p>
          </div>

          {/* Card 2: Full Range of I/O Ports */}
          <div className="lg:col-span-5 liquid-glass rounded-3xl p-7 md:p-9 flex flex-col justify-between gap-5 hover:border-blue-500/40 transition-all">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
                <GlassDot className="bg-cyan-400" />
                Connectivity
              </span>
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                Full Range of I/O Ports
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold text-[var(--text-primary)]">
              <div className="rounded-2xl px-3.5 py-2.5 bg-slate-500/[0.06] flex items-center gap-2">
                <Usb className="w-4 h-4 text-blue-500" /> USB 3.0 Type-A
              </div>
              <div className="rounded-2xl px-3.5 py-2.5 bg-slate-500/[0.06] flex items-center gap-2">
                <Monitor className="w-4 h-4 text-blue-500" /> HDMI 1.4
              </div>
              <div className="rounded-2xl px-3.5 py-2.5 bg-slate-500/[0.06] flex items-center gap-2">
                <Network className="w-4 h-4 text-blue-500" /> RJ45 (GbE)
              </div>
              <div className="rounded-2xl px-3.5 py-2.5 bg-slate-500/[0.06] flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-500" /> Power 5.5/2.1mm
              </div>
              <div className="rounded-2xl px-3.5 py-2.5 bg-slate-500/[0.06] flex items-center gap-2">
                <Headphones className="w-4 h-4 text-blue-500" /> 3.5mm Audio
              </div>
              <div className="rounded-2xl px-3.5 py-2.5 bg-slate-500/[0.06] flex items-center gap-2">
                <Bluetooth className="w-4 h-4 text-blue-500" /> Bluetooth & WiFi
              </div>
            </div>

            <div className="rounded-2xl p-4 bg-white/95 border border-slate-200/70 flex items-center justify-center">
              <img loading="lazy" decoding="async"
                src={MEDIA.frontPorts}
                alt="Lania Mini F I/O Ports"
                className="w-full h-28 object-contain"
              />
            </div>

            <div className="space-y-1 text-xs text-[var(--text-secondary)]">
              <p>* 4 x USB 3.0 Type-A offer exceptional connectivity</p>
              <p>* 2 x HDMI 1.4 Type-A avail connectivity to multiple displays</p>
            </div>
          </div>

          {/* Card 3: DDR4 RAM */}
          <div className="lg:col-span-4 liquid-glass rounded-3xl p-6 sm:p-7 pb-0 pr-0 overflow-hidden flex flex-col justify-between gap-4 hover:-translate-y-1 transition-all">
            <div className="pr-6 sm:pr-7">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-blue-500">3200</span>
                  <span className="text-sm font-semibold text-[var(--text-secondary)]">MHz</span>
                </div>
                <GlassDot className="bg-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mt-1">DDR4 RAM</h3>
              <p className="text-xs font-medium text-[var(--text-secondary)] mt-1">
                1 x SO-DIMM SLOT • Expandable Upto 32 GB
              </p>
            </div>
            <div className="flex w-full items-end justify-end">
              <img loading="lazy" decoding="async"
                src={MEDIA.ramCompact}
                alt="DDR4 SO-DIMM RAM Module"
                className="h-40 sm:h-44 w-auto object-contain object-right-bottom transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Card 4: Weight & Dimensions */}
          <div className="lg:col-span-4 liquid-glass rounded-3xl p-6 sm:p-7 pb-0 pl-0 overflow-hidden flex flex-col justify-between gap-4 hover:-translate-y-1 transition-all">
            <div className="pl-6 sm:pl-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  Weight
                </span>
                <GlassDot className="bg-violet-400" />
              </div>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-3xl font-bold text-[var(--text-primary)]">0.35</span>
                <span className="text-sm font-semibold text-[var(--text-secondary)]">KG</span>
              </div>
              <p className="text-xs font-medium text-[var(--text-secondary)] mt-1">
                Device approx. measures 116 x 102.6 x 38 mm
              </p>
            </div>
            <div className="flex w-full items-end justify-start">
              <img loading="lazy" decoding="async"
                src={MEDIA.palmSized}
                alt="Palm-sized Lania Mini F"
                className="h-44 sm:h-48 w-auto object-contain object-left-bottom transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Card 5: M.2 NVME SSD */}
          <div className="lg:col-span-4 liquid-glass rounded-3xl p-7 flex flex-col justify-between gap-4 hover:-translate-y-1 transition-all">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">M.2 NVME SSD</h3>
                <GlassDot className="bg-cyan-400" />
              </div>
              <p className="text-xs font-semibold text-blue-500">
                PCIE Gen 3.0 • 2x speed than M.2 SATA
              </p>
            </div>
            <img loading="lazy" decoding="async"
              src={MEDIA.nvmeCompact}
              alt="Qbits Lania Mini F M.2 NVMe SSD"
              className="w-full h-32 object-contain mx-auto transition-transform duration-500 hover:scale-105"
            />
            <div className="space-y-1.5 text-[11px] font-semibold text-[var(--text-secondary)]">
              <div className="flex items-center justify-between">
                <span>M.2 NVME Gen 3</span>
                <span className="text-blue-500">2x Speed</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-[#286CFF] to-[#54F0FE]" />
              </div>
              <div className="flex items-center justify-between pt-1">
                <span>M.2 SATA / SSD / HDD</span>
                <span>1x Baseline</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                <div className="h-full w-[46%] rounded-full bg-zinc-400" />
              </div>
            </div>
          </div>

          {/* Card 6: VESA Support */}
          <div className="lg:col-span-12 liquid-glass rounded-3xl p-7 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
                <GlassDot className="bg-emerald-400" />
                Space-Saving Mount
              </span>
              <h3 className="text-2xl md:text-[30px] font-bold text-[var(--text-primary)]">
                VESA SUPPORT
              </h3>
              <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                Supports VESA mounting and comes with a durable mounting bracket, allowing for
                versatile, space-saving installation options to maximize workspace efficiency.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center">
              <img loading="lazy" decoding="async"
                src={MEDIA.vesaDemo}
                alt="Qbits Lania Mini F VESA Support"
                className="w-full max-w-[360px] h-48 object-contain transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROCESSOR ALDER LAKE N95 — 4 INTERACTIVE TABS */}
      <section id="lmf-processor" className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-10 scroll-mt-20">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
            <GlassDot className="bg-purple-400" />
            Processor
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-bold text-[var(--text-primary)]">
            Alder Lake N95
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`text-sm font-semibold px-5 py-2.5 rounded-2xl shadow-lg bg-gradient-to-r transition-all cursor-pointer ${
                  isActive ? tab.activeClass : tab.idleClass
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="liquid-glass rounded-3xl p-7 md:p-12 shadow-xl">
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-up">
              <div className="lg:col-span-5 flex justify-center">
                <img loading="lazy" decoding="async"
                  src={MEDIA.n95Chip}
                  alt="Qbits Lania Mini F Intel N95 processor chip close-up"
                  className="w-full max-w-[340px] h-auto object-contain rounded-3xl animate-top-bottom"
                />
              </div>
              <div className="lg:col-span-7 space-y-6">
                <h3 className="text-2xl font-bold text-blue-500">Specifications</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: '4 Cores', sub: 'Gracemont Efficiency Architecture' },
                    { title: '4 Threads', sub: '4K Support at 60Hz • Intel® UHD Graphics' },
                    { title: '3.4 GHz', sub: 'Max Turbo Frequency' },
                    { title: '6 MB', sub: 'Shared L3 Smart Cache' },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="p-4 rounded-2xl bg-slate-500/[0.06]"
                    >
                      <div className="text-2xl font-bold text-[var(--text-primary)]">{item.title}</div>
                      <div className="text-xs text-[var(--text-secondary)] mt-1">{item.sub}</div>
                    </div>
                  ))}
                </div>
                <p className="text-sm font-semibold text-[var(--text-secondary)]">
                  Lithography : Intel 7 (10 nM)
                </p>
              </div>
            </div>
          )}

          {activeTab === 'arch' && (
            <div className="space-y-8 animate-fade-up">
              <h3 className="text-2xl font-bold text-purple-500">Architecture</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  { num: '1000', unit: 'GB/s', title: 'Compute Fabric', sub: 'Dynamic Latency Optimization' },
                  { num: '64', unit: 'GB/s', title: 'I/O Fabric', sub: 'Real-time BW control' },
                  { num: '204', unit: 'GB/s', title: 'Memory Fabric', sub: 'Real-time BW control' },
                ].map((f) => (
                  <div
                    key={f.title}
                    className="p-6 rounded-2xl bg-slate-500/[0.06] space-y-1"
                  >
                    <div className="text-3xl font-bold text-purple-500">
                      {f.num} <span className="text-base font-semibold">{f.unit}</span>
                    </div>
                    <div className="text-base font-bold text-[var(--text-primary)]">{f.title}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{f.sub}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                <p>
                  The Alder Lake N95 processor stands out with its hybrid architecture, blending
                  Gracemont E-cores for efficiency and Golden Cove P-cores for performance.
                  Gracemont E-cores optimize throughput for multi-threading at low voltage, ideal
                  for simpler tasks.
                </p>
                <p>
                  Modular logic blocks with three interconnect fabrics deliver 100GBps bandwidth
                  per cluster and dynamic cache adjustment. Intel’s Thread Director precisely
                  manages tasks across cores, enhancing performance under Windows 11. Alder Lake
                  offers unmatched efficiency and adaptability for diverse workloads.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'perf' && (
            <div className="space-y-8 animate-fade-up">
              <div>
                <h3 className="text-2xl font-bold text-pink-500">Performance Test</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  Lania N95 Mini PC sets a new standard for performance and efficiency.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Cinebench R23:', svg: MEDIA.cinebenchSvg, alt: 'Cinebench R23 Score Meter' },
                  { label: 'PassMark:', svg: MEDIA.passmarkSvg, alt: 'PassMark Score Meter' },
                  { label: 'Geekbench 6:', svg: MEDIA.geekbenchSvg, alt: 'Geekbench 6 Score Meter' },
                ].map((meter) => (
                  <div
                    key={meter.label}
                    className="p-6 rounded-3xl bg-white/95 border border-slate-200/70 text-center space-y-4 shadow-sm"
                  >
                    <div className="text-sm font-bold text-[#03030B]">{meter.label}</div>
                    <img loading="lazy" decoding="async"
                      src={meter.svg}
                      alt={meter.alt}
                      className="w-full max-w-[220px] mx-auto"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'compare' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-up">
              <div className="lg:col-span-6 space-y-4">
                <h3 className="text-2xl font-bold text-rose-500">Comparison</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  The Cinebench 20 multicore performance benchmark provides a clear comparison of
                  processor efficiency, highlighting the superior performance of the Alder Lake-N
                  N95. With an impressive score of 1083, the N95 outshines competing processors.
                </p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  These results underscore the N95’s ability to handle demanding workloads with
                  greater efficiency, offering users a seamless multitasking experience and faster
                  application performance. Its cutting-edge architecture makes it an ideal choice
                  for those seeking a balance of high performance and energy savings.
                </p>
              </div>
              <div className="lg:col-span-6 flex justify-center">
                <img loading="lazy" decoding="async"
                  src={MEDIA.cpuCompare}
                  alt="Alder Lake N95 Benchmark Comparison"
                  className="w-full max-w-[460px] h-auto object-contain rounded-3xl bg-white p-3"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. M.2 NVME PCIe GEN 3 SSD */}
      <section id="lmf-storage" className="max-w-7xl mx-auto px-6 md:px-10 pb-20 scroll-mt-20">
        <div className="liquid-glass rounded-3xl p-7 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <img loading="lazy" decoding="async"
              src={MEDIA.wdBadgeSvg}
              alt="Western Digital SSD"
              className="h-8 w-auto bg-white px-3 py-1 rounded-lg"
            />
            <h2 className="text-3xl md:text-[38px] font-bold leading-tight text-[var(--text-primary)]">
              M.2 NVME PCIe GEN 3 SSD
            </h2>
            <p className="text-base font-semibold text-blue-500">For Faster Data Transfer Speed</p>
            <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
              Whether you&apos;re engaged in intensive gaming, professional workloads, or multimedia
              editing, this SSD delivers the speed and efficiency required to handle complex tasks
              with ease. Upgrade your computing setup with the Lania Mini F Mini PC and experience
              the perfect blend of speed, capacity, and durability.
            </p>

            <div className="space-y-3 pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Speed in GB/s Comparison
              </div>
              {[
                { label: 'M.2 NVME Gen 3 (2x Speed)', width: 'w-[95%]', color: 'bg-[#3772FF]' },
                { label: 'M.2 NGFF / M.2 SATA', width: 'w-[48%]', color: 'bg-zinc-500' },
                { label: '2.5" SATA SSD', width: 'w-[42%]', color: 'bg-zinc-400' },
                { label: 'HDD', width: 'w-[14%]', color: 'bg-zinc-300' },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1">
                  <div className="text-xs font-semibold text-[var(--text-primary)]">{bar.label}</div>
                  <div className="h-2.5 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                    <div className={`h-full rounded-full ${bar.width} ${bar.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col items-center gap-6">
            <img loading="lazy" decoding="async"
              src={MEDIA.wdSsdFeature}
              alt="Western Digital M.2 NVMe PCIe Gen 3 SSD"
              className="w-full max-w-[440px] h-auto object-contain transition-transform duration-500 hover:scale-105"
            />
            <img loading="lazy" decoding="async"
              src={MEDIA.nvmeFrontBack}
              alt="NVMe SSD Front and Back"
              className="w-full max-w-[360px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* 5. DDR4 SO-DIMM RAM & COOLING ARCHITECTURE */}
      <section id="lmf-cooling" className="max-w-7xl mx-auto px-6 md:px-10 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-6 scroll-mt-20">
        <div className="liquid-glass rounded-3xl p-7 md:p-9 space-y-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-blue-400" />
              Supercharges Performance
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mt-1">
              DDR4 SO-DIMM RAM
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl p-5 bg-slate-500/[0.06]">
              <div className="text-2xl md:text-3xl font-bold text-blue-500">3200 MHz</div>
              <div className="text-xs font-semibold text-[var(--text-secondary)] mt-1">
                DDR4 Memory Speed
              </div>
            </div>
            <div className="rounded-2xl p-5 bg-slate-500/[0.06]">
              <div className="text-2xl md:text-3xl font-bold text-blue-500">32 GB</div>
              <div className="text-xs font-semibold text-[var(--text-secondary)] mt-1">
                Expandable Capacity
              </div>
            </div>
          </div>
          <img loading="lazy" decoding="async"
            src={MEDIA.ramUpgrade}
            alt="DDR4 SO-DIMM RAM Upgrade"
            className="w-full h-56 object-contain rounded-2xl transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="liquid-glass rounded-3xl p-7 md:p-9 space-y-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-emerald-400" />
              No Dead-End Heat Dissipation
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mt-1">
              Advanced Cooling Architecture
            </h2>
          </div>
          <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2.5 sm:gap-3">
            {[
              { val: '43.6', label: 'Maximum load' },
              { val: '37.4', label: 'After Running' },
              { val: '25.1', label: 'After Running' },
            ].map((item, i) => (
              <div
                key={`${item.val}-${i}`}
                className="rounded-2xl p-4 text-center bg-slate-500/[0.06]"
              >
                <div className="text-2xl font-bold text-[var(--text-primary)]">{item.val}</div>
                <div className="text-xs font-semibold text-blue-500">dBA</div>
                <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>
          <img loading="lazy" decoding="async"
            src={MEDIA.motherboard}
            alt="Lania Mini F Internal Cooling & Motherboard"
            className="w-full h-56 object-contain rounded-2xl transition-transform duration-500 hover:scale-105"
          />
          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
            *To maintain optimal performance and prolong the system&apos;s lifespan, it is
            advisable to avoid prolonged maximum usage.
          </p>
        </div>
      </section>

      {/* 6. COMPREHENSIVE CONNECTIVITY & WIRELESS */}
      <section id="lmf-io" className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-6 scroll-mt-20">
        <div className="liquid-glass rounded-3xl p-7 md:p-11 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-cyan-400" />
              Comprehensive Connectivity
            </span>
            <h2 className="text-3xl font-bold text-[var(--text-primary)]">Full Range of I/O Ports</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              The Lania Mini F Mini PC features four USB 3.0 Type-A ports, dual HDMI 1.4 Type-A
              display outputs, RJ45 Gigabit Ethernet, 3.5mm audio-in, and 5.5/2.1mm DC jack for
              seamless multi-peripheral setups.
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-[var(--text-primary)]">
              <div className="rounded-2xl p-3.5 bg-slate-500/[0.06]">
                USB 3.0 Type-A (×4)
              </div>
              <div className="rounded-2xl p-3.5 bg-slate-500/[0.06]">
                HDMI 1.4 Type-A (×2)
              </div>
              <div className="rounded-2xl p-3.5 bg-slate-500/[0.06]">
                5.5/2.1mm DC Jack
              </div>
              <div className="rounded-2xl p-3.5 bg-slate-500/[0.06]">
                3.5mm Audio-in
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <img loading="lazy" decoding="async"
              src={MEDIA.frontPorts}
              alt="Front USB and Audio Ports"
              className="w-full rounded-2xl bg-white p-4 object-contain h-44"
            />
            <img loading="lazy" decoding="async"
              src={MEDIA.rearPorts}
              alt="Rear HDMI, LAN and USB Ports"
              className="w-full rounded-2xl bg-white p-4 object-contain h-44"
            />
          </div>
        </div>

        <div className="liquid-glass rounded-3xl p-7 md:p-11 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <img loading="lazy" decoding="async"
              src={MEDIA.dualMonitor}
              alt="Lania Mini F Dual Monitor Wireless Setup"
              className="w-full h-auto object-contain rounded-3xl shadow-xl"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-violet-400" />
              Reliable Advanced Wifi
            </span>
            <h2 className="text-3xl font-bold text-[var(--text-primary)]">
              Seamless Wireless Connection
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Supporting 802.11ac/b/g/n on both 2.4GHz and 5GHz frequencies, Wi-Fi 5 delivers
              high-speed internet performance for streaming, online gaming, and dual-monitor cloud
              workflows.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs font-bold text-[var(--text-primary)]">
              {['WIFI 5.0', 'WIFI 2.4', 'Bluetooth 4.2', 'RJ45 (GbE)'].map((w) => (
                <div
                  key={w}
                  className="rounded-2xl p-3 bg-slate-500/[0.06]"
                >
                  {w}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. VESA SUPPORT & DIMENSIONS */}
      <section id="lmf-vesa" className="max-w-7xl mx-auto px-6 md:px-10 pb-20 scroll-mt-20">
        <div className="liquid-glass rounded-3xl p-7 md:p-11 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-emerald-400" />
              Your Portable Powerhouse
            </span>
            <h2 className="text-3xl font-bold text-[var(--text-primary)]">
              VESA Support for any Monitor
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Measuring just 116mm × 102.6mm × 38mm, Lania Mini F mounts effortlessly behind any
              VESA-compatible monitor for a clean, zero-clutter workstation.
            </p>
            <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2.5 sm:gap-4">
              {[
                { label: 'Length', val: '116 mm' },
                { label: 'Height', val: '102.6 mm' },
                { label: 'Width', val: '38 mm' },
              ].map((d) => (
                <div
                  key={d.label}
                  className="rounded-2xl p-4 text-center bg-slate-500/[0.06]"
                >
                  <div className="text-xs text-[var(--text-secondary)]">{d.label}</div>
                  <div className="text-xl font-bold text-[var(--text-primary)]">{d.val}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-center">
            <img loading="lazy" decoding="async"
              src={MEDIA.vesaBehind}
              alt="Qbits Lania Mini F mounted behind monitor"
              className="w-full h-auto max-h-64 object-contain bg-white/90 rounded-3xl p-2 col-span-2"
            />
            <img loading="lazy" decoding="async"
              src={MEDIA.vesaHoles}
              alt="VESA Mounting Holes"
              className="w-full h-44 object-contain bg-white rounded-2xl p-3"
            />
            <img loading="lazy" decoding="async"
              src={MEDIA.vesaHidden}
              alt="VESA Hidden Behind Display"
              className="w-full h-44 object-contain bg-white/90 rounded-2xl p-2"
            />
          </div>
        </div>
      </section>

      {/* 8. ENHANCED MULTITASKING EFFICIENCY — INTERACTIVE SLIDER */}
      <section id="lmf-use-cases" className="max-w-7xl mx-auto px-6 md:px-10 pb-20 space-y-8 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <GlassDot className="bg-blue-400" />
              Small dimensions
            </span>
            <h2 className="text-3xl md:text-[40px] font-bold text-[var(--text-primary)]">
              Enhanced Multitasking Efficiency
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous use case"
              onClick={() =>
                setActiveUseCase((prev) => (prev - 1 + USE_CASES.length) % USE_CASES.length)
              }
              className="p-2.5 rounded-2xl liquid-glass hover:border-blue-500/40 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[var(--text-primary)]" />
            </button>
            <button
              type="button"
              aria-label="Next use case"
              onClick={() => setActiveUseCase((prev) => (prev + 1) % USE_CASES.length)}
              className="p-2.5 rounded-2xl liquid-glass hover:border-blue-500/40 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-[var(--text-primary)]" />
            </button>
          </div>
        </div>

        {/* Slide Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {USE_CASES.map((uc, idx) => {
            const isActive = idx === activeUseCase;
            return (
              <button
                key={uc.title}
                type="button"
                onClick={() => setActiveUseCase(idx)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'liquid-glass text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <GlassDot className={isActive ? 'bg-white' : 'bg-blue-400'} />
                {uc.title}
              </button>
            );
          })}
        </div>

        {/* Smooth Horizontal Slider Track */}
        <div
          className="liquid-glass rounded-3xl overflow-hidden"
          onMouseEnter={() => setIsSliderPaused(true)}
          onMouseLeave={() => setIsSliderPaused(false)}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeUseCase * 100}%)` }}
          >
            {USE_CASES.map((uc, idx) => (
              <div
                key={uc.title}
                className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className="lg:col-span-6 flex items-center justify-center p-4 sm:p-6 bg-slate-500/[0.04]">
                  <img loading="lazy" decoding="async"
                    src={uc.image}
                    alt={uc.alt}
                    className="w-full h-auto max-h-[340px] object-contain rounded-2xl"
                  />
                </div>
                <div className="lg:col-span-6 p-7 md:p-11 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-500">
                        <GlassDot className="bg-blue-400" />
                        {uc.tag}
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-secondary)]">
                        0{idx + 1} / 0{USE_CASES.length}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
                      {uc.title}
                    </h3>
                    <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                      {uc.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    {USE_CASES.map((dotItem, dotIdx) => (
                      <button
                        key={dotItem.title}
                        type="button"
                        aria-label={`Slide to ${dotItem.title}`}
                        onClick={() => setActiveUseCase(dotIdx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          dotIdx === activeUseCase
                            ? 'w-8 bg-blue-500'
                            : 'w-2.5 bg-slate-400/40 hover:bg-slate-400/70'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. BOTTOM CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <div className="liquid-glass rounded-3xl p-10 md:p-14 text-center space-y-5">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
            <Sparkles className="w-3.5 h-3.5" />
            Storage, Tuned for Every Configuration
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[var(--text-primary)]">
            Ready to Upgrade Your Desk?
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-xl mx-auto">
            Configure your Qbits Lania Mini F with NVMe Gen 3 storage and up to 32GB DDR4 memory.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold bg-[#3772FF] hover:bg-[#286CFF] transition-all cursor-pointer shadow-lg shadow-blue-500/25"
              style={{ color: '#ffffff' }}
            >
              Buy Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tech-specs')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-blue-500/50 text-[var(--text-primary)] transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              View Tech Specs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
