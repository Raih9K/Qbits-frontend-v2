import React, { useState, useEffect, useRef } from 'react';

const MEDIA = {
  logo: '/images/qb-eaf6e81822.webp',
  hero: '/images/qb-8353b02515.webp',
  monitor: '/images/qb-1e8d8a25c8.webp',
  meetingMonitor: '/images/qb-1f9c1fb215.webp',
  blackScreenPc: '/images/qb-46c537e15d.webp',
  ryzenCpu: '/images/qb-dea050f52d.webp',
  radeon: '/images/qb-f056ea52f3.webp',
  cores: '/images/qb-642c4454d1.webp',
  cache: '/images/qb-8d6f244896.webp',
  ramIcon: '/images/qb-76b42f67ee.webp',
  ssdIcon: '/images/qb-944b47196b.webp',
  nvmeSsd: '/images/qb-e3c85689ea.webp',
  wifi: '/images/qb-25f07de56f.webp',
  bluetooth: '/images/qb-cb244604f8.webp',
  sidePorts: '/images/qb-f1d7b78b37.webp',
  speakers: '/images/qb-d36d4423ad.webp',
  audioGif: '/images/qb-ebc6835dc0.gif',
  multitasking: '/images/qb-9bb3e18043.webp',
  webcam: '/images/qb-6709ceea3f.webp',
  kensington: '/images/qb-f88673ab97.webp',
  screenDev: '/images/qb-0c652dc36d.webp',
  screenMedia: '/images/qb-1c668cb465.webp',
  screenEveryday: '/images/qb-4d832df70e.webp',
  cercle01: '/images/qb-11751f551f.svg',
  cercle02: '/images/qb-cb53124f67.svg',
  cercle03: '/images/qb-482a2e5ae3.webp',
  rewindTime: '/images/qb-f793ade300.webp',
  portUsb3: '/images/qb-929ec061aa.svg',
  portUsb2: '/images/qb-ab38b49435.svg',
  portUsbC: '/images/qb-a6f67d0b21.svg',
  portHdmi: '/images/qb-f173d162df.svg',
  portVga: '/images/qb-647ebcf5cd.svg',
  portLan: '/images/qb-d36261331c.svg',
  portSd: '/images/qb-b9a4bd62cd.svg',
  portAudio: '/images/qb-3d6704faab.svg',
  portPower: '/images/qb-82b2d3a5d8.svg',
};

const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
const EASE_IN_OUT = 'cubic-bezier(0.45, 0, 0.55, 1)';
const HEADER_OFFSET = 56; // Matches Navbar.jsx sticky h-14 product sub-navbar
const MONITOR_ASPECT_PAD = 1 / (1361 / 1068) + 0.026;
const HERO_ASPECT = 1920 / 950;
const EDGE_MASK = 'linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)';

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
const roundTo = (val, digits = 1) => Number(val.toFixed(digits));

const getStaggerStyle = (idx, active, baseDelay = 150, stepDelay = 200, duration = 1200) => ({
  opacity: active ? 1 : 0,
  transform: active ? 'translateY(0px)' : 'translateY(24px)',
  transition: active
    ? `opacity ${duration}ms ${EASE_OUT} ${baseDelay + idx * stepDelay}ms, transform ${duration}ms ${EASE_OUT} ${baseDelay + idx * stepDelay}ms`
    : 'opacity 500ms, transform 500ms',
});

const IO_PORTS = [
  { icon: MEDIA.portUsb3, label: '2 × USB 3.0' },
  { icon: MEDIA.portUsb2, label: '3 × USB 2.0' },
  { icon: MEDIA.portUsbC, label: '1 × USB-C' },
  { icon: MEDIA.portVga, label: '1 × VGA' },
  { icon: MEDIA.portHdmi, label: '1 × HDMI' },
  { icon: MEDIA.portPower, label: 'POWER' },
  { icon: MEDIA.portSd, label: '1 × SD CARD' },
  { icon: MEDIA.portAudio, label: 'SOUND' },
  { icon: MEDIA.portLan, label: '1 × LAN PORT' },
];

const WORKFLOW_TABS = [
  { id: 0, label: 'SOFTWARE DEVELOPMENT', image: MEDIA.screenDev, minW: 'lg:min-w-[247px]' },
  { id: 1, label: 'MEDIA CONSUMPTION', image: MEDIA.screenMedia, minW: 'lg:min-w-[255px]' },
  { id: 2, label: 'EVERYDAY USE', image: MEDIA.screenEveryday, minW: 'lg:min-w-[180px]' },
];

const SPEAKER_GIFS = [
  { id: 'left', x: 34.34, y: 65.75 },
  { id: 'right', x: 69.01, y: 65.75 },
];

export function AtlasR3Page({ onNavigate, onAddToCart }) {
  const [step, setStep] = useState(0);
  const [slider, setSlider] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);

  const [glowPos, setGlowPos] = useState({ x: -1000, y: -1000 });
  const [trailPos, setTrailPos] = useState({ x: -1000, y: -1000 });
  const [embers, setEmbers] = useState([]);
  const [pulseScale, setPulseScale] = useState(1);
  const [isMoving, setIsMoving] = useState(false);

  const [layout, setLayout] = useState(null);

  const stageRef = useRef(null);
  const outerRef = useRef(null);
  const isAnimatingScroll = useRef(false);
  const stepRef = useRef(step);
  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  const logoWrapRef = useRef(null);
  const monitorOuterRef = useRef(null);
  const monitorShellRef = useRef(null);
  const panelRefs = useRef([]);
  const perfHeadingRef = useRef(null);
  const perfButtonsRef = useRef(null);

  const handleBuy = () => {
    onAddToCart?.({
      id: 'atlas-r3',
      name: 'Qbits Atlas R3 All-in-One PC',
      variant: 'Ryzen 5 3500U • 16GB / 512GB NVMe • 23.8" FHD',
      color: 'Obsidian Black',
      swatch: 'bg-zinc-900 border-zinc-600',
      price: 54500,
      image: MEDIA.hero,
      qty: 1,
    });
    onNavigate?.('checkout');
  };

  // Auto-cycle Performance Without Compromise slider on step 6 unless hovered
  useEffect(() => {
    if (step !== 6 || isSliderPaused) return undefined;
    const timer = setInterval(() => {
      setSlider((prev) => (prev + 1) % WORKFLOW_TABS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [step, isSliderPaused]);

  // Dynamic layout calculation for sticky monitor + right-side panels + step 6 hero
  useEffect(() => {
    const stage = stageRef.current;
    const monOuter = monitorOuterRef.current;
    const monShell = monitorShellRef.current;
    const logoWrap = logoWrapRef.current;
    if (!stage || !monOuter || !monShell || !logoWrap) return undefined;

    const mqLg = window.matchMedia('(min-width: 1024px)');
    const mqXl = window.matchMedia('(min-width: 1280px)');
    let lastJson = '';
    let timerId = 0;

    const compute = () => {
      timerId = 0;
      const panels = panelRefs.current.map((el) => {
        if (!el) return { w: 0, h: 0 };
        const cs = getComputedStyle(el.parentElement);
        return {
          w: el.offsetWidth + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight),
          h: el.offsetHeight,
        };
      });

      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const natural = {
        x: monOuter.offsetLeft + monShell.offsetLeft,
        y: monOuter.offsetTop + monShell.offsetTop,
        w: monShell.offsetWidth,
        h: monShell.offsetHeight,
      };
      const overlayBottom = perfHeadingRef.current
        ? perfHeadingRef.current.offsetTop + perfHeadingRef.current.offsetHeight
        : 0;
      const buttonsH = perfButtonsRef.current ? perfButtonsRef.current.offsetHeight : 40;
      const isLg = mqLg.matches;
      const isXl = mqXl.matches;
      const isWide = W >= 640 || W > H;

      let monTarget;
      let textBox;
      let panelAreaH;

      if (isWide) {
        const sidePad = clamp(0.04 * W, 16, 80);
        const colGap = clamp(0.03 * W, 20, 64);
        const vPad = clamp(0.05 * H, 12, 48);
        const textW = isLg
          ? isXl
            ? clamp(0.27 * W, 380, 460)
            : clamp(0.33 * W, 360, 400)
          : clamp(0.36 * W, 260, 320);
        panelAreaH = H - 12 - 2 * vPad;
        const monW = Math.max(
          120,
          Math.min(W - 2 * sidePad - colGap - textW, panelAreaH / MONITOR_ASPECT_PAD, W * (isLg ? 0.42 : 0.5))
        );
        const startX = (W - (monW + colGap + textW)) / 2;
        monTarget = {
          x: startX,
          y: 12 + vPad + (panelAreaH - monW * MONITOR_ASPECT_PAD) / 2 + 0.026 * monW,
          w: monW,
        };
        textBox = {
          left: startX + monW + colGap,
          top: 12,
          width: textW,
          height: H - 12,
        };
      } else {
        const gapY = clamp(0.03 * H, 12, 28);
        const padY = clamp(0.025 * H, 10, 24);
        const availH = H - 12 - 2 * padY - gapY;
        panelAreaH = Math.min(Math.max(0, ...panels.map((p) => p.h)), 0.66 * availH);
        const monW = Math.max(120, Math.min(W - 32, (availH - panelAreaH) / MONITOR_ASPECT_PAD));
        const topY = 12 + padY + Math.max(0, (availH - monW * MONITOR_ASPECT_PAD - panelAreaH) / 2);
        monTarget = {
          x: (W - monW) / 2,
          y: topY + 0.026 * monW,
          w: monW,
        };
        textBox = {
          left: 16,
          top: topY + monW * MONITOR_ASPECT_PAD + gapY,
          width: W - 32,
          height: panelAreaH,
        };
      }

      const step1Y = isLg ? 130 : 142;
      const step1Scale = clamp((H - 16 - natural.y - step1Y) / natural.h, 0.2, isLg ? 0.44 : 0.72);
      const btnGap = clamp(0.02 * H, 8, 24);
      const topBound = overlayBottom + btnGap;
      const bottomBound = H - clamp(0.04 * H, 12, 48);
      const btnOffset = btnGap / 2 + buttonsH;
      const visRatio = 0.6125;
      const heroW = Math.max(
        320,
        Math.min(
          isLg ? W : Math.max(W, 1100),
          (W - 2 * clamp(0.04 * W, 16, 80)) / 0.374,
          (Math.max(0, bottomBound - topBound - btnOffset) / visRatio) * HERO_ASPECT
        )
      );
      const heroH = heroW / HERO_ASPECT;
      const totalBlockH = visRatio * heroH + btnOffset;
      const heroTop =
        (isWide ? bottomBound - totalBlockH : topBound + Math.max(0, (bottomBound - topBound - totalBlockH) / 2)) -
        0.2925 * heroH;

      const next = {
        compact: !isWide || panelAreaH < (isLg ? 620 : 385),
        monitorStep1: `translateY(${step1Y}px) scale(${roundTo(step1Scale, 3)})`,
        monitorActive: `translate(${roundTo(monTarget.x + monTarget.w / 2 - natural.x - natural.w / 2)}px, ${roundTo(monTarget.y - natural.y)}px) scale(${roundTo(monTarget.w / natural.w, 4)})`,
        text: {
          left: roundTo(textBox.left),
          top: roundTo(textBox.top),
          width: roundTo(textBox.width),
          height: roundTo(textBox.height),
        },
        textScale: panels.map((p) =>
          roundTo(Math.min(1, p.h > 0 ? panelAreaH / p.h : 1, p.w > 0 ? textBox.width / p.w : 1), 3)
        ),
        photo: {
          left: roundTo((W - heroW) / 2),
          top: roundTo(heroTop),
          width: roundTo(heroW),
          ...(heroW < W - 1 ? { maskImage: EDGE_MASK, WebkitMaskImage: EDGE_MASK } : null),
        },
        buttons: {
          top: roundTo(heroTop + 0.905 * heroH + btnGap / 2),
        },
      };

      const serialized = JSON.stringify(next);
      if (serialized !== lastJson) {
        lastJson = serialized;
        setLayout(next);
      }
    };

    const scheduleCompute = () => {
      if (!timerId) timerId = window.setTimeout(compute, 0);
    };

    compute();
    const ro = new ResizeObserver(scheduleCompute);
    [stage, monShell, logoWrap, perfHeadingRef.current, perfButtonsRef.current, ...panelRefs.current].forEach(
      (el) => el && ro.observe(el)
    );
    const onTransitionEnd = (e) => {
      if (e.target === monShell && e.propertyName.startsWith('margin')) scheduleCompute();
    };
    monShell.addEventListener('transitionend', onTransitionEnd);

    return () => {
      ro.disconnect();
      monShell.removeEventListener('transitionend', onTransitionEnd);
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  // Mouse-following glowing orange ember trail on dark steps (3, 4, 6)
  useEffect(() => {
    let moveTimeout = null;
    let targetX = -1000;
    let targetY = -1000;
    let curX = -1000;
    let curY = -1000;
    let trX = -1000;
    let trY = -1000;
    let lastX = -1000;
    let lastY = -1000;
    let localEmbers = [];
    let rafId = null;
    let stageLeft = 0;
    let stageTop = 0;
    let visible = true;

    const updateRect = () => {
      if (stageRef.current) {
        const rect = stageRef.current.getBoundingClientRect();
        stageLeft = rect.left;
        stageTop = rect.top;
      }
    };
    updateRect();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (stageRef.current) io.observe(stageRef.current);

    const tick = () => {
      const s = stepRef.current;
      if (((s >= 3 && s < 5) || s === 6) && visible) {
        const now = Date.now();
        const t = 0.005 * now;
        localEmbers = localEmbers
          .filter((item) => now - item.time < 4000)
          .map((item) => ({ ...item, life: Math.max(0.24, 1 - (now - item.time) / 4000) }));
        const jitterX = 4 * Math.sin(3.8 * t) + 3 * Math.cos(7.5 * t);
        const jitterY = 4 * Math.cos(4.4 * t) + 3 * Math.sin(8.1 * t);
        const scale = 1 + 0.05 * Math.sin(5.5 * t);

        curX += (targetX + jitterX - curX) * 0.9;
        curY += (targetY + jitterY - curY) * 0.9;
        trX += (curX - trX) * 0.6;
        trY += (curY - trY) * 0.6;

        setGlowPos({ x: curX, y: curY });
        setTrailPos({ x: trX, y: trY });
        setPulseScale(scale);
        setEmbers([...localEmbers]);
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onMouseMove = (e) => {
      const s = stepRef.current;
      if (!((s >= 3 && s < 5) || s === 6) || !visible) return;
      updateRect();
      const x = e.clientX - stageLeft;
      const y = e.clientY - stageTop;
      if (curX === -1000) {
        curX = x;
        curY = y;
        trX = x;
        trY = y;
      }
      targetX = x;
      targetY = y;
      const dx = x - lastX;
      const dy = y - lastY;
      if (Math.sqrt(dx * dx + dy * dy) > 4) {
        localEmbers.push({ id: Math.random(), x, y, time: Date.now() });
        if (localEmbers.length > 150) localEmbers.shift();
        lastX = x;
        lastY = y;
      }
      setIsMoving(true);
      if (!rafId) rafId = requestAnimationFrame(tick);
      if (moveTimeout) clearTimeout(moveTimeout);
      moveTimeout = setTimeout(() => setIsMoving(false), 150);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      io.disconnect();
      if (moveTimeout) clearTimeout(moveTimeout);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll & wheel step snapping (steps 0..6)
  useEffect(() => {
    let snapTimer = null;
    const getStageHeight = () => stageRef.current?.offsetHeight ?? window.innerHeight - HEADER_OFFSET;

    const goToStep = (delta) => {
      const current = stepRef.current;
      let next = current;
      if (delta > 0 && current < 6) next = current + 1;
      else if (delta < 0 && current > 0) next = current - 1;
      if (next === current) return false;

      isAnimatingScroll.current = true;
      setStep(next);

      if (outerRef.current) {
        const rect = outerRef.current.getBoundingClientRect();
        const scrollable = rect.height - getStageHeight();
        if (scrollable > 0) {
          const baseTop = window.scrollY + rect.top - HEADER_OFFSET;
          window.scrollTo({ top: baseTop + (next / 6) * scrollable, behavior: 'smooth' });
        }
      }

      if (snapTimer) clearTimeout(snapTimer);
      snapTimer = setTimeout(() => {
        isAnimatingScroll.current = false;
      }, 900);
      return true;
    };

    const onWheel = (e) => {
      if (!outerRef.current) return;
      const rect = outerRef.current.getBoundingClientRect();
      if (!(rect.top <= HEADER_OFFSET + 50 && rect.bottom >= HEADER_OFFSET + getStageHeight() - 50)) return;
      if (Math.abs(e.deltaY) < 8) return;

      const current = stepRef.current;
      const down = e.deltaY > 0;
      const up = e.deltaY < 0;
      if ((down && current < 6) || (up && current > 0)) {
        if (e.cancelable) e.preventDefault();
      }
      if (!isAnimatingScroll.current) {
        if (down && current < 6) goToStep(1);
        else if (up && current > 0) goToStep(-1);
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e) => {
      if (e.touches && e.touches.length > 0) touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (!outerRef.current || isAnimatingScroll.current) return;
      const rect = outerRef.current.getBoundingClientRect();
      if (!(rect.top <= HEADER_OFFSET + 50 && rect.bottom >= HEADER_OFFSET + getStageHeight() - 50)) return;
      if (!e.touches || e.touches.length === 0) return;

      const y = e.touches[0].clientY;
      const diff = touchStartY - y;
      if (Math.abs(diff) > 35) {
        const current = stepRef.current;
        const down = diff > 0;
        if ((down && current < 6) || (!down && current > 0)) {
          if (e.cancelable) e.preventDefault();
          goToStep(down ? 1 : -1);
          touchStartY = y;
        }
      }
    };

    const onScroll = () => {
      if (!outerRef.current || isAnimatingScroll.current) return;
      const rect = outerRef.current.getBoundingClientRect();
      const scrollable = rect.height - getStageHeight();
      if (scrollable <= 0) return;
      let computed = Math.round(6 * Math.min(Math.max((HEADER_OFFSET - rect.top) / scrollable, 0), 1));
      if (computed >= 7) computed = 6;
      if (computed < 0) computed = 0;
      setStep((prev) => (prev !== computed ? computed : prev));
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (snapTimer) clearTimeout(snapTimer);
    };
  }, []);

  const isZoomed = step >= 1;
  const isDarkStep = (step >= 3 && step < 5) || step === 6;

  const panelRefProps = (index) => ({
    ref: (el) => {
      panelRefs.current[index] = el;
    },
    className: 'flex flex-col items-center text-center',
    style: layout && layout.textScale[index] < 1 ? { transform: `scale(${layout.textScale[index]})` } : undefined,
  });

  return (
    <div className="atlas-r3-root w-full font-['Roboto',sans-serif]">
      <h1 className="hidden">Qbits Atlas R3 AMD Ryzen All-in-One PC</h1>

      {/* 600VH STICKY SCROLL-DRIVEN SHOWCASE */}
      <section
        ref={outerRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '600vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          overflow: 'visible',
          userSelect: 'none',
          backgroundColor: isDarkStep ? '#000000' : '#ffffff',
          transition: `background-color 1800ms ${EASE_IN_OUT}`,
        }}
      >
        <div
          ref={stageRef}
          className={isDarkStep ? 'atlas-stage-dark' : ''}
          style={{
            position: 'sticky',
            top: `${HEADER_OFFSET}px`,
            left: 0,
            width: '100%',
            height: `calc(100vh - ${HEADER_OFFSET}px)`,
            minHeight: `calc(100vh - ${HEADER_OFFSET}px)`,
            overflow: 'hidden',
            zIndex: 0,
            backgroundColor: isDarkStep ? '#000000' : 'transparent',
            transition: `background-color 1800ms ${EASE_IN_OUT}`,
          }}
        >
          {/* Mouse Ember Trail + Glow (steps 3, 4, 6) */}
          {isDarkStep &&
            embers.map((item, idx) => {
              const life = item.life ?? 1;
              const frac = idx / Math.max(1, embers.length);
              const size = 115 + (idx % 3) * 12;
              const jx = 8 * Math.sin(12.3 * item.id);
              const jy = 8 * Math.cos(8.7 * item.id);
              const radius = `${45 + (idx % 3) * 10}% ${55 - (idx % 4) * 8}% ${52 + (idx % 2) * 10}% ${48 - (idx % 2) * 8}%`;
              return (
                <div
                  key={item.id}
                  className="atlas-ember-glow absolute top-0 left-0 z-0 pointer-events-none blur-[24px] bg-[radial-gradient(ellipse_at_center,rgba(145,70,26,0.22)_0%,rgba(85,38,12,0.07)_50%,transparent_80%)]"
                  style={{
                    width: `${size}px`,
                    height: `${size + (idx % 2 === 0 ? 15 : -10)}px`,
                    borderRadius: radius,
                    transform: `translate3d(${item.x - size / 2 + jx}px, ${item.y - size / 2 + jy}px, 0)`,
                    opacity: (0.16 + 0.24 * frac) * life,
                    transition: `opacity 500ms ${EASE_OUT}`,
                  }}
                />
              );
            })}

          <div
            className={`atlas-ember-trail absolute top-0 left-0 w-[440px] h-[440px] rounded-full z-0 pointer-events-none blur-[70px] bg-[radial-gradient(circle,rgba(115,50,18,0.16)_0%,rgba(60,25,8,0.05)_55%,transparent_85%)] transition-opacity duration-[900ms] ${
              isDarkStep ? (isMoving ? 'opacity-[0.62]' : 'opacity-[0.25]') : 'opacity-0'
            }`}
            style={{
              transform: `translate3d(${trailPos.x - 220}px, ${trailPos.y - 220}px, 0) scale(${1.04 * pulseScale})`,
              transitionTimingFunction: EASE_OUT,
            }}
          />

          <div
            className={`atlas-ember-core absolute top-0 left-0 w-[280px] h-[280px] rounded-full z-0 pointer-events-none blur-[36px] bg-[radial-gradient(circle,rgba(150,72,28,0.22)_0%,rgba(95,42,15,0.09)_48%,transparent_78%)] transition-opacity duration-[750ms] ${
              isDarkStep ? (isMoving ? 'opacity-[0.76]' : 'opacity-[0.42]') : 'opacity-0'
            }`}
            style={{
              transform: `translate3d(${glowPos.x - 140}px, ${glowPos.y - 140}px, 0) scale(${pulseScale})`,
              transitionTimingFunction: EASE_OUT,
            }}
          />

          {/* Film Grain Overlay */}
          <div
            className={`absolute inset-0 z-[1] pointer-events-none bg-repeat bg-[length:180px_180px] transition-opacity duration-[1200ms] ${
              isDarkStep ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transitionTimingFunction: EASE_IN_OUT,
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E\")",
              animation: isDarkStep ? 'grain 5s steps(8) infinite' : 'none',
            }}
          />

          {/* HERO LOGO + SUBTITLE + BUY NOW (steps 0 & 1) */}
          <div
            ref={logoWrapRef}
            className={isZoomed ? 'mt-7 lg:mt-[5px]' : 'mt-12 lg:mt-[35px]'}
            style={{
              transition: `all ${step >= 2 ? '1400ms' : '2200ms'} ${EASE_OUT}`,
              zIndex: 2,
              position: 'relative',
              marginBottom: isZoomed ? '-110px' : '-90px',
              transform: step >= 2 ? 'translateY(-100vh)' : 'translateY(0)',
              opacity: step >= 2 ? 0 : 1,
            }}
          >
            <div className="flex justify-center px-4">
              <img fetchPriority="high" decoding="sync"
                src={MEDIA.logo}
                alt="Qbits Atlas R3 Bangladesh Atlas Logo"
                className={`atlas-logo-shell ${
                  isZoomed ? 'atlas-logo-zoomed' : 'atlas-logo-initial'
                } w-[80%] sm:w-[75%] lg:w-auto max-w-[490px] lg:max-w-[966px] h-auto object-contain block`}
              />
            </div>

            <div
              className={`text-center flex flex-col items-center transition-[opacity,transform] duration-[1800ms] ${
                step === 1
                  ? 'opacity-100 pointer-events-auto translate-y-0'
                  : 'opacity-0 pointer-events-none translate-y-[100px]'
              }`}
              style={{ transitionTimingFunction: EASE_OUT }}
            >
              <div className="mt-1 lg:-mt-10">
                <span className="text-[26px] sm:text-[28px] lg:text-[54px] text-[#1d1d1f] font-light leading-tight block">
                  All-in-one PC
                </span>
              </div>
              <p className="font-normal text-[13px] sm:text-[14px] lg:text-[19px] leading-relaxed lg:leading-[130%] tracking-normal text-[#52525b] text-center max-w-[420px] sm:max-w-[460px] lg:max-w-[900px] mx-auto px-4">
                Atlas R3 combines powerful processing, integrated graphics, fast storage and efficient memory to{' '}
                <br className="hidden lg:inline" />
                deliver smooth multitasking, responsive performance and reliable computing for work and entertainment.
              </p>
              <div className="mt-2 lg:mt-3 relative z-50 pointer-events-auto">
                <button
                  type="button"
                  onClick={handleBuy}
                  style={{ color: '#ffffff' }}
                  className={`w-[105px] sm:w-[110px] lg:w-[160px] h-[32px] sm:h-[34px] lg:h-[52px] rounded-[6px] sm:rounded-[8px] lg:rounded-[12px] text-[12px] sm:text-[12.5px] lg:text-[18px] font-medium pointer-events-auto flex items-center justify-center border border-[#E06C17] bg-[#1d1d1f] text-white hover:bg-gradient-to-r hover:from-[#EC8C33] hover:to-[#F2422D] hover:text-black hover:border-transparent hover:shadow-[0_0_20px_rgba(224,108,23,0.55)] transition-[transform,opacity,background,color,border-color,box-shadow] duration-[1400ms] delay-[500ms] ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                    step === 1 ? 'scale-100 opacity-100' : 'scale-[0.1] opacity-0'
                  }`}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>

          {/* MONITOR SHELL (steps 0..5) */}
          <div
            ref={monitorOuterRef}
            style={{
              position: 'relative',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              pointerEvents: 'none',
              opacity: step === 6 ? 0 : 1,
              transform: step === 6 ? 'scale(0.92)' : 'scale(1)',
              visibility: step === 6 ? 'hidden' : 'visible',
              transition: `opacity 1800ms ${EASE_OUT}, transform 1800ms ${EASE_OUT}`,
            }}
          >
            <div
              ref={monitorShellRef}
              className={`atlas-monitor-shell ${
                layout && step >= 1
                  ? ''
                  : step >= 2
                  ? 'atlas-monitor-step-active'
                  : step === 1
                  ? 'atlas-monitor-step-1'
                  : 'atlas-monitor-step-0'
              }`}
              style={{
                position: 'relative',
                width: '75%',
                transformOrigin: 'top center',
                transition: `transform 2200ms ${EASE_OUT}`,
                ...(layout && step >= 1
                  ? { transform: step >= 2 ? layout.monitorActive : layout.monitorStep1 }
                  : null),
              }}
            >
              <div>
                {/* Pop-up 5 MP Webcam (step 5) */}
                <div
                  className="absolute left-1/2 top-0 w-[13%] z-0"
                  style={{
                    transform: step === 5 ? 'translateX(-50%) translateY(-90%)' : 'translateX(-50%) translateY(30%)',
                    transition: `opacity 1400ms ${EASE_OUT}, transform 1400ms ${EASE_OUT}`,
                  }}
                >
                  <img loading="lazy" decoding="async"
                    src={MEDIA.webcam}
                    alt="Qbits Atlas R3 Bangladesh built-in HD webcam for video calls"
                    className="w-full h-auto block"
                  />
                </div>

                {/* Warm Orange Backlight on Dark Steps */}
                <div
                  className={`absolute top-[-150px] bottom-[50px] left-[-350px] right-[-350px] z-0 pointer-events-none flex items-center justify-center transition-opacity duration-[1800ms] ${
                    isDarkStep ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transitionTimingFunction: EASE_OUT }}
                >
                  <div className="atlas-monitor-glow w-full h-full blur-[60px] bg-[radial-gradient(ellipse_at_50%_45%,rgba(195,80,15,0.65)_0%,rgba(110,35,5,0.30)_45%,transparent_75%)]" />
                </div>

                {/* Ambient Red Glow on Step 4 (Graphics Core) */}
                <div
                  className={`absolute inset-0 z-[1] pointer-events-none flex items-center justify-center transition-opacity duration-[1800ms] ${
                    step === 4 ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transitionTimingFunction: EASE_OUT }}
                >
                  <div
                    className="atlas-red-glow w-[75%] h-[75%] rounded-full blur-[28px] bg-[radial-gradient(circle,rgba(243,66,46,0.5)_0%,rgba(243,66,46,0.15)_45%,transparent_70%)]"
                    style={{ animation: step === 4 ? 'ambientRed 2.8s ease-in-out infinite' : 'none' }}
                  />
                </div>

                {/* Base Monitor Image */}
                <img loading="lazy" decoding="async"
                  src={MEDIA.monitor}
                  alt="Qbits Atlas R3 Bangladesh Atlas R3 Monitor"
                  className="block w-full h-auto object-contain relative z-10"
                  style={{ transition: `opacity 1600ms ${EASE_OUT}` }}
                />

                {/* Video Conference Screen (step 5) */}
                <img loading="lazy" decoding="async"
                  src={MEDIA.meetingMonitor}
                  alt="Qbits Atlas R3 Bangladesh Video Conference Monitor"
                  className="absolute top-0 left-0 w-full h-full object-contain z-[15] pointer-events-none"
                  style={{ opacity: step === 5 ? 1 : 0, transition: `opacity 1000ms ${EASE_OUT}` }}
                />

                {/* Black Screen PC Overlay (steps 3 & 4) */}
                <img loading="lazy" decoding="async"
                  src={MEDIA.blackScreenPc}
                  alt="Qbits Atlas R3 Bangladesh Black Screen PC"
                  className="absolute top-0 left-0 w-full h-full object-cover z-20 pointer-events-none"
                  style={{ opacity: step >= 3 && step < 5 ? 1 : 0, transition: `opacity 1600ms ${EASE_OUT}` }}
                />

                {/* Ryzen 5 3500U Chip (step 3) */}
                <div
                  className="absolute inset-0 flex items-center justify-center z-[30] pointer-events-none pb-[18%]"
                  style={{
                    opacity: step === 3 ? 1 : 0,
                    transform: step === 3 ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.88)',
                    transition:
                      step === 3
                        ? `opacity 1800ms ${EASE_OUT}, transform 1800ms ${EASE_OUT}`
                        : 'opacity 600ms ease, transform 600ms ease',
                  }}
                >
                  <img loading="lazy" decoding="async"
                    src={MEDIA.ryzenCpu}
                    alt="Qbits Atlas R3 Bangladesh AMD Ryzen 5 3500U Processor"
                    className="w-[45%] h-auto object-contain"
                    style={{ animation: step === 3 ? 'chipGlowOrange 2.5s ease-in-out infinite' : 'none' }}
                  />
                </div>

                {/* Radeon Vega 8 Chip (step 4) */}
                <div
                  className="absolute inset-0 flex items-center justify-center z-[30] pointer-events-none pb-[18%]"
                  style={{
                    opacity: step === 4 ? 1 : 0,
                    transform: step === 4 ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.88)',
                    transition:
                      step === 4
                        ? `opacity 1800ms ${EASE_OUT}, transform 1800ms ${EASE_OUT}`
                        : 'opacity 600ms ease, transform 600ms ease',
                  }}
                >
                  <img loading="lazy" decoding="async"
                    src={MEDIA.radeon}
                    alt="Qbits Atlas R3 Bangladesh Radeon Vega visual performance"
                    className="w-[60%] h-auto object-contain"
                    style={{ animation: step === 4 ? 'chipGlowRed 2.5s ease-in-out infinite' : 'none' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* STEP 6: PERFORMANCE WITHOUT COMPROMISE — PRODUCT HERO + SCREEN SLIDER */}
          <div
            onMouseEnter={() => setIsSliderPaused(true)}
            onMouseLeave={() => setIsSliderPaused(false)}
            className={`absolute z-30 pointer-events-none transition-opacity duration-[1800ms] ${
              layout
                ? ''
                : '-top-[70px] sm:-top-[95px] lg:top-auto lg:bottom-0 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-[1100px] sm:w-[1250px] lg:w-full'
            } ${step === 6 ? 'opacity-100' : 'opacity-0'}`}
            style={{ transitionTimingFunction: EASE_OUT, ...(layout ? layout.photo : null) }}
          >
            <img loading="lazy" decoding="async"
              src={MEDIA.hero}
              alt="Qbits Atlas R3 Bangladesh AMD Ryzen 5 3500U all-in-one PC product hero"
              className="w-full h-auto object-cover"
            />
            {WORKFLOW_TABS.map((tab, idx) => (
              <div
                key={tab.id}
                className={`absolute top-[29.25%] left-[50.07%] -translate-x-1/2 w-[37.4%] h-[42.6%] z-[35] pointer-events-none rounded-[2px] overflow-hidden flex items-center justify-center transition-opacity duration-[600ms] ease-in-out ${
                  slider === idx ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img loading="lazy" decoding="async" src={tab.image} alt={tab.label} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          <div
            ref={perfHeadingRef}
            className={`text-center flex flex-col items-center justify-start px-4 absolute top-[2.5vh] lg:top-[3vh] left-1/2 -translate-x-1/2 w-full max-w-[900px] z-40 pointer-events-none transition-opacity duration-[1800ms] ${
              step === 6 ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionTimingFunction: EASE_OUT }}
          >
            <h2 className="text-center font-extrabold text-[24px] sm:text-[28px] lg:text-[40px] leading-tight tracking-normal mb-2 lg:mb-4 bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent">
              Performance Without Compromise
            </h2>
            <p className="atlas-white-text text-center mx-auto max-w-[835px] text-[13px] sm:text-[15px] lg:text-[19px] font-normal leading-snug lg:leading-[100%] tracking-normal text-white">
              Power through every task with smooth performance, fast responsiveness and reliable efficiency.
            </p>
          </div>

          <div
            ref={perfButtonsRef}
            onMouseEnter={() => setIsSliderPaused(true)}
            onMouseLeave={() => setIsSliderPaused(false)}
            className={`flex items-center justify-center gap-1.5 sm:gap-2.5 lg:gap-5 z-40 absolute ${
              layout ? '' : 'bottom-[9%] sm:bottom-[11%] lg:bottom-[5%]'
            } left-1/2 -translate-x-1/2 w-full px-2 max-w-[850px] transition-opacity duration-[1800ms] ${
              step === 6 ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            style={{ transitionTimingFunction: EASE_OUT, ...(layout ? layout.buttons : null) }}
          >
            {WORKFLOW_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSlider(idx)}
                className={`min-w-0 ${tab.minW} rounded-[6px] sm:rounded-[8px] lg:rounded-[10px] text-[10px] sm:text-[13px] lg:text-[19px] font-medium tracking-[0px] border-[0.5px] border-[#E06C17] whitespace-nowrap flex items-center justify-center cursor-pointer pointer-events-auto transition-all duration-300 py-1 sm:py-1.5 lg:py-[6px] px-2 sm:px-3.5 lg:px-[22px] ${
                  slider === idx
                    ? 'bg-gradient-to-r from-[#EC8C33] to-[#F2422D] text-black shadow-[0_0_39px_rgba(224,108,23,0.70)]'
                    : 'bg-[#010000] text-white shadow-[0_0_39px_rgba(224,108,23,0.35)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* RIGHT-SIDE SLIDING PANELS (steps 2, 3, 4, 5) */}
          <div
            className={`absolute ${
              layout
                ? ''
                : 'right-[2%] sm:right-[2.5%] lg:right-[6%] xl:right-[11%] 2xl:right-[17%] w-[270px] sm:w-[280px] lg:w-[350px] xl:w-[390px] 2xl:w-[400px] h-full top-[-2%] bottom-0'
            } overflow-hidden z-50 pointer-events-none transition-all duration-300 ${
              step === 6 ? 'opacity-0 invisible' : 'opacity-100'
            }`}
            style={layout ? layout.text : undefined}
          >
            {/* Step 2: 24" FHD Display */}
            <div
              className={`absolute inset-0 flex flex-col justify-center items-center text-center transition-transform duration-[1400ms] ${
                step >= 3 ? '-translate-y-full' : step === 2 ? '-translate-y-[2%]' : 'translate-y-full'
              }`}
              style={{ transitionTimingFunction: EASE_OUT }}
            >
              <div {...panelRefProps(0)}>
                <h2
                  className="atlas-stage-heading font-extrabold text-[50px] sm:text-[54px] lg:text-[115px] text-[#1d1d1f] mb-1 lg:mb-1.5 leading-[107.9%]"
                  style={getStaggerStyle(0, step === 2)}
                >
                  24&quot;
                </h2>
                <h4
                  className="font-medium text-[#1d1d1f] text-[18px] sm:text-[19px] lg:text-[30px] leading-tight lg:leading-[28.7px]"
                  style={getStaggerStyle(1, step === 2)}
                >
                  FHD Display
                </h4>
                <div
                  className={
                    layout?.compact
                      ? 'grid grid-cols-2 gap-x-3 gap-y-3 lg:gap-x-6 lg:gap-y-6 w-full mt-2.5 lg:mt-6'
                      : 'flex flex-col gap-2 lg:gap-[30px] items-center text-center mt-2.5 lg:mt-6'
                  }
                >
                  {[
                    { img: MEDIA.cercle01, val: '3000:1', label: 'Contrast ratio', desc: 'gives you vibrant colors' },
                    { img: MEDIA.cercle02, val: '95% sRGB', label: 'Color gamut', desc: 'provides excellent accuracy' },
                    { img: MEDIA.cercle03, val: '1920×1080 px', label: 'Resolution', desc: 'delivers sharp, detailed visuals' },
                    { img: MEDIA.rewindTime, val: '5 ms', label: 'Response time', desc: 'grant smoother motion' },
                  ].map((m, idx) => (
                    <div
                      key={m.val}
                      className="flex flex-col items-center text-center"
                      style={getStaggerStyle(2 + idx, step === 2)}
                    >
                      <img loading="lazy" decoding="async" src={m.img} alt={m.label} className="h-[22px] lg:h-[32px] w-auto object-contain mb-[2px] lg:mb-[4px]" />
                      <p className="text-[16px] lg:text-[24px] text-[#1d1d1f] font-bold leading-none mb-[2px] lg:mb-[4px]">
                        {m.val}
                      </p>
                      <div
                        className={`${
                          layout?.compact ? 'w-full' : 'w-[210px]'
                        } min-h-[26px] lg:min-h-[36px] flex flex-col items-center justify-center text-center`}
                      >
                        <p className="text-[12.5px] lg:text-[16px] text-[#52525b] font-medium leading-snug lg:leading-none tracking-normal">
                          {m.label}
                        </p>
                        <p className="text-[12.5px] lg:text-[16px] text-[#52525b] font-normal leading-snug lg:leading-none tracking-normal mt-[2px] lg:mt-[4px]">
                          {m.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3: Ryzen 5 3500U */}
            <div
              className={`absolute inset-0 flex flex-col justify-center items-center text-center transition-transform duration-1000 ${
                step >= 4 ? '-translate-y-full' : step === 3 ? 'translate-y-0' : 'translate-y-full'
              }`}
            >
              <div {...panelRefProps(1)}>
                <h2
                  className="text-[24px] sm:text-[28px] lg:text-[40px] font-extrabold leading-tight lg:leading-[35.48px] tracking-normal bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent mb-2.5 lg:mb-4"
                  style={getStaggerStyle(0, step === 3)}
                >
                  Ryzen 5 3500U
                </h2>
                <div className="flex flex-col gap-3 lg:gap-6 items-center text-center mt-3 lg:mt-8">
                  {[
                    {
                      img: MEDIA.cores,
                      title: 'Cores & Threads',
                      desc: 'AMD Ryzen™ 5 3500U features 4 cores and 8 threads for robust performance.',
                    },
                    {
                      img: MEDIA.kensington,
                      title: 'Max. Boost Clock',
                      desc: 'The AMD Ryzen™ 5 3500U delivers a clock speed of up to 3.7 GHz for demanding multitasking.',
                    },
                    {
                      img: MEDIA.cache,
                      title: 'Cache Memory',
                      desc: 'The AMD Ryzen™ 5 3500U features 2 MB L2 and 4 MB L3 cache, improving data access, responsiveness, and overall performance.',
                    },
                  ].map((item, idx) => (
                    <div
                      key={item.title}
                      className="flex flex-col items-center text-center"
                      style={getStaggerStyle(1 + idx, step === 3)}
                    >
                      <img loading="lazy" decoding="async" src={item.img} alt={item.title} className="w-7 h-7 lg:w-10 lg:h-10 object-contain" />
                      <p className="mt-1.5 lg:mt-2.5 text-[18px] lg:text-[25px] leading-tight font-extrabold tracking-normal bg-gradient-to-t from-[#717171] to-[#EAEAEA] bg-clip-text text-transparent">
                        {item.title}
                      </p>
                      <div
                        className={`${
                          layout?.compact ? 'w-full max-w-[340px]' : 'w-[240px] lg:w-[259px]'
                        } flex items-center justify-center text-center mt-1`}
                      >
                        <p className="atlas-white-text text-[13px] lg:text-[19px] font-normal text-white leading-snug lg:leading-none tracking-normal">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Graphics Core */}
            <div
              className={`absolute inset-0 flex flex-col justify-center items-center text-center transition-transform duration-1000 ${
                step >= 5 ? '-translate-y-full' : step === 4 ? 'translate-y-0' : 'translate-y-full'
              }`}
            >
              <div {...panelRefProps(2)}>
                <h2
                  className="text-[24px] sm:text-[28px] lg:text-[40px] font-extrabold leading-tight lg:leading-[35.48px] tracking-normal bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent mb-2.5 lg:mb-4"
                  style={getStaggerStyle(0, step === 4)}
                >
                  Graphics Core
                </h2>
                <div className="w-[240px] lg:w-[259px] min-h-[60px] lg:min-h-[88px] flex items-center justify-center text-center mt-1.5">
                  <p
                    className="atlas-white-text text-[13px] lg:text-[19px] font-normal text-white leading-relaxed lg:leading-none tracking-normal"
                    style={getStaggerStyle(1, step === 4)}
                  >
                    The AMD Ryzen™ 5 3500U processor features integrated Radeon™ Vega 8 Graphics for enhanced visual performance.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 5: 5 MP HD Webcam & Built-in Microphone */}
            <div
              className={`absolute inset-0 flex flex-col justify-center items-center text-center px-4 transition-transform duration-1000 ${
                step >= 6 ? '-translate-y-full' : step === 5 ? 'translate-y-0' : 'translate-y-full'
              }`}
            >
              <div {...panelRefProps(3)}>
                <div className="flex flex-col items-center text-center mb-4 lg:mb-8 xl:mb-10" style={getStaggerStyle(0, step === 5, 200, 600, 1000)}>
                  <h2 className="atlas-stage-heading font-extrabold text-[20px] sm:text-[24px] lg:text-[34px] xl:text-[38px] leading-tight xl:leading-[35.5px] text-[#1d1d1f] mb-1.5 xl:mb-4 w-full">
                    5 MP HD Webcam
                  </h2>
                  <p className="text-[13px] sm:text-[14px] lg:text-[17px] xl:text-[19px] font-normal text-[#52525b] text-center max-w-[240px] sm:max-w-[260px] lg:max-w-[330px] xl:max-w-[340px] leading-[135%]">
                    Retractable push-pull camera hides when not in use, giving you full control, added security and peace of mind.
                  </p>
                </div>
                <div className="flex flex-col items-center text-center" style={getStaggerStyle(1, step === 5, 200, 600, 1000)}>
                  <h2 className="atlas-stage-heading font-extrabold text-[18px] sm:text-[22px] lg:text-[31px] xl:text-[35px] leading-tight xl:leading-[35.5px] text-[#1d1d1f] mb-1.5 xl:mb-4 w-full">
                    Built-in Microphone
                  </h2>
                  <p className="text-[13px] sm:text-[14px] lg:text-[17px] xl:text-[19px] font-normal text-[#52525b] text-center max-w-[240px] sm:max-w-[260px] lg:max-w-[330px] xl:max-w-[340px] leading-[135%]">
                    Delivers clear audio for online meetings, video calls, virtual classes, and everyday communication without requiring any external microphone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BELOW STICKY STAGE: RAM, NVME, WIFI, BT & SEAMLESS CONNECTIVITY */}
      <div className="atlas-dark-surface bg-[#000000] w-full py-8 md:py-16 flex flex-col items-center justify-center">
        <div className="max-w-[1200px] mx-auto px-4 w-full flex flex-col gap-10 md:gap-16">
          {/* DDR4 3200 MHz RAM Full-Width Card */}
          <div className="atlas-dark-card relative w-full rounded-[20px] bg-[#010000] shadow-[0px_0px_39px_0px_rgba(224,108,23,0.35)] overflow-hidden flex flex-col md:flex-row items-center py-6 md:py-8 px-6 md:px-12 gap-8">
            <div className="w-full md:w-[50%] flex items-center justify-center">
              <img loading="lazy" decoding="async"
                src={MEDIA.ramIcon}
                alt="Qbits Atlas R3 Bangladesh DDR4 RAM specification icon"
                className="max-h-[300px] md:max-h-[360px] w-auto object-contain block"
              />
            </div>
            <div className="w-full md:w-[50%] flex flex-col items-center justify-center text-center">
              <h2 className="font-extrabold text-center mb-4 max-w-[440px] text-[38px] sm:text-[44px] leading-[1.1] bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent tracking-normal">
                DDR4 3200 MHz RAM
              </h2>
              <p className="atlas-white-text text-center text-white max-w-[430px] text-[18px] sm:text-[20px] leading-[135%] font-normal">
                High-speed DDR4 memory running at 3200MHz delivers responsive multitasking and smooth everyday performance. Supports up to 32GB via 2 × SO-DIMM expansion slot.
              </p>
            </div>
          </div>

          {/* 2-Column Hardware Grid: Gen3 NVMe + Wi-Fi 5 / Bluetooth 4.2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 w-full items-stretch justify-center">
            <div className="atlas-dark-card relative w-full rounded-[20px] bg-[#010000] shadow-[0px_0px_39px_0px_rgba(224,108,23,0.35)] overflow-hidden flex flex-col items-center justify-between py-8 md:py-10 px-6 md:px-10 text-center">
              <img loading="lazy" decoding="async"
                src={MEDIA.nvmeSsd}
                alt="Qbits Atlas R3 Bangladesh M.2 NVMe SSD storage feature"
                className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
              />
              <div className="relative z-10 flex flex-col items-center justify-center text-center pt-2">
                <h2 className="font-extrabold text-[34px] sm:text-[40px] leading-tight text-center mb-3 bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent">
                  Gen3 NVMe
                </h2>
                <p className="atlas-white-text text-center text-white text-[17px] sm:text-[19px] leading-[135%] font-normal max-w-[380px]">
                  Fast, efficient SSD performance for everyday tasks and demanding applications.
                </p>
              </div>
              <div className="relative z-10 flex-1 w-full flex items-center justify-center my-6">
                <img loading="lazy" decoding="async"
                  src={MEDIA.ssdIcon}
                  alt="Qbits Atlas R3 Bangladesh Gen3 NVMe SSD specification icon"
                  className="max-h-[520px] md:max-h-[580px] w-auto object-contain block mx-auto"
                />
              </div>
            </div>

            <div className="flex flex-col gap-10 md:gap-[64px] w-full h-full justify-between">
              <div className="atlas-dark-card relative w-full rounded-[20px] bg-[#010000] shadow-[0px_0px_39px_0px_rgba(224,108,23,0.35)] overflow-hidden flex flex-col items-center justify-between py-8 md:py-10 px-6 md:px-8 text-center">
                <h2 className="font-extrabold text-[34px] sm:text-[40px] leading-tight text-center pt-2 bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent">
                  Wi-Fi 5
                </h2>
                <div className="flex-1 w-full flex items-center justify-center my-2">
                  <img loading="lazy" decoding="async"
                    src={MEDIA.wifi}
                    alt="Qbits Atlas R3 Bangladesh Wi-Fi high-speed wireless connectivity"
                    className="max-h-[190px] md:max-h-[220px] w-auto object-contain block mx-auto"
                  />
                </div>
              </div>

              <div className="atlas-dark-card relative w-full rounded-[20px] bg-[#010000] shadow-[0px_0px_39px_0px_rgba(224,108,23,0.35)] overflow-hidden flex flex-col items-center justify-between py-8 md:py-10 px-6 md:px-8 text-center">
                <h2 className="font-extrabold text-[34px] sm:text-[40px] leading-tight text-center pt-2 bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent">
                  Bluetooth 4.2
                </h2>
                <div className="flex-1 w-full flex items-center justify-center my-2">
                  <img loading="lazy" decoding="async"
                    src={MEDIA.bluetooth}
                    alt="Qbits Atlas R3 Bangladesh Bluetooth 4.2"
                    className="max-h-[190px] md:max-h-[220px] w-auto object-contain block mx-auto"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Seamless Connectivity */}
          <div className="w-full flex flex-col items-center justify-center text-center mt-12 md:mt-[100px]">
            <h2 className="atlas-light-heading font-extrabold text-[36px] sm:text-[40px] leading-snug text-center mb-4 mx-auto bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent pb-1">
              Seamless Connectivity
            </h2>
            <p className="atlas-light-body atlas-white-text text-center text-white text-[17px] sm:text-[19px] leading-[130%] font-normal max-w-[1007px] mx-auto mb-8 md:mb-12">
              Atlas R3 features a wide range of connectivity options, making it easy to connect all your essential devices. Equipped with 2 × USB 3.0 Type-A, 3 × USB 2.0 Type-A, 1 × USB Type-C 3.1, 1 × HDMI 1.4, 1 × VGA, 1 × SD card slot, 1 × RJ45 LAN port, 1 × MIC and 1 × Line-out Speaker/headphone output, it supports external displays and seamless multitasking.
            </p>
            <div className="w-full max-w-[1007px] mx-auto flex flex-wrap lg:flex-nowrap items-end justify-center lg:justify-between gap-4 md:gap-6 mb-10 md:mb-14">
              {IO_PORTS.map((port) => (
                <div
                  key={port.label}
                  className="flex flex-col items-center justify-end gap-2.5 group w-[100px] lg:w-auto lg:flex-1 lg:min-w-[85px]"
                >
                  <div className="flex items-center justify-center min-h-[32px]">
                    <img loading="lazy" decoding="async"
                      src={port.icon}
                      alt={port.label}
                      width="32"
                      height="32"
                      className="atlas-port-icon block opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <span className="atlas-light-body atlas-white-text text-[16px] leading-[100%] font-normal text-white text-center whitespace-nowrap tracking-normal">
                    {port.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="w-full flex justify-center items-center">
              <img loading="lazy" decoding="async"
                src={MEDIA.sidePorts}
                alt="Qbits Atlas R3 Bangladesh side I/O ports connectivity panel"
                className="w-full max-w-[1007px] h-auto object-contain block mx-auto rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2 WATT BUILT-IN SPEAKERS WITH DUAL ANIMATED AUDIO JACK WAVES */}
      <div className="atlas-dark-surface bg-[#000000] w-full py-12 md:py-20 flex flex-col items-center justify-center overflow-hidden">
        <div className="w-full max-w-[1200px] mx-auto flex flex-col items-center justify-center text-center px-4">
          <h2 className="atlas-light-heading font-extrabold text-[40px] leading-[35.48px] tracking-normal bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent text-center mx-auto mb-4">
            2 Watt Built-in Speakers
          </h2>
          <p className="atlas-light-body atlas-white-text font-normal text-[19px] leading-[100%] tracking-normal text-white max-w-[743px] text-center mx-auto mb-8 md:mb-12">
            Enjoy clear sound with built-in speakers for video calls, online learning and music.
          </p>
          <div className="atlas-dark-card relative w-full rounded-[28px] bg-[#000000] min-h-[360px] sm:min-h-[480px] md:min-h-[560px] flex items-center justify-center mx-auto overflow-hidden">
            <div className="relative w-full mx-auto z-10 pointer-events-none" style={{ maxWidth: '1200px' }}>
              <img loading="lazy" decoding="async"
                src={MEDIA.speakers}
                alt="Qbits Atlas R3 Bangladesh 2 Watt Built-in Speakers"
                className="w-full h-auto object-contain block mx-auto"
              />
              {SPEAKER_GIFS.map((pos) => (
                <div
                  key={pos.id}
                  className="absolute z-20 pointer-events-none"
                  style={{ left: `${pos.x}%`, top: `${pos.y}%`, width: '16%', transform: 'translate(-50%, -50%)' }}
                >
                  <img loading="lazy" decoding="async"
                    src={MEDIA.audioGif}
                    alt="Qbits Atlas R3 Audio Wave"
                    className="w-full h-auto block object-contain opacity-90 mix-blend-screen"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* HANDLE YOUR DAILY MULTITASKING */}
      <div className="atlas-dark-surface bg-[#000000] w-full pt-12 md:pt-20 flex flex-col items-center justify-center overflow-x-hidden">
        <div className="w-full max-w-[1200px] mx-auto flex flex-col items-center justify-center text-center px-4 mb-8">
          <h2 className="atlas-light-heading font-extrabold text-[40px] leading-snug tracking-[0%] text-center mb-4 mx-auto bg-gradient-to-r from-[#EB8C32] to-[#F3422E] bg-clip-text text-transparent pb-1">
            Handle Your Daily Multitasking
          </h2>
          <p className="atlas-light-body atlas-white-text text-center text-white text-[19px] leading-[135%] font-normal tracking-[0%] mx-auto">
            The Atlas R3 is a high-performance all-in-one PC built for everyday <br />
            office tasks, multimedia entertainment and efficient inventory management.
          </p>
        </div>
        <div className="relative w-full overflow-hidden flex justify-center items-center">
          <div className="atlas-light-fade-top hidden pointer-events-none absolute inset-x-0 top-0 h-12 sm:h-16 z-10" />
          <img loading="lazy" decoding="async"
            src={MEDIA.multitasking}
            alt="Qbits Atlas R3 Bangladesh all-in-one multitasking desktop workspace"
            className="w-full h-auto block object-cover"
          />
          <div className="atlas-light-fade-bottom hidden pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-16 z-10" />
        </div>
      </div>
    </div>
  );
}
