import { useState } from 'react';
import { MapPin, Mail, Phone, CheckCircle2 } from 'lucide-react';

const ASSET_PREFIX = 'https://www.figma.com/api/mcp/asset/474578e3-aaa1-4a7d-9aa5-44fe90f98de0';
const imgSocialIcons = "/images/qb-a358c8374a.svg";
const imgMobileBanking = "/images/qb-e56aac6137.svg";
const imgCashOnDelivery = "/images/qb-349ad99c12.svg";

export function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="w-full border-t border-white/10 bg-[#0d0d0f] text-zinc-400">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-12">
          {/* Contact Us */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-white">Contact Us</h3>
            <ul className="space-y-3 text-xs leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2699fb]" />
                <span>793/1, Monipur, Mirpur-2, Dhaka</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#2699fb]" />
                <a href="mailto:info@myqbits.com" className="transition-colors hover:text-[#2699fb]">
                  info@myqbits.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#2699fb]" />
                <span>
                  <a href="tel:01312145675" className="transition-colors hover:text-[#2699fb]">
                    01312145675
                  </a>
                  {', '}
                  <a href="tel:0258055541" className="transition-colors hover:text-[#2699fb]">
                    02-58055541
                  </a>
                </span>
              </li>
              <li className="pt-1 text-[11px] text-zinc-500">
                Trade License: TRAD/DNCC/021013/2022
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-white">Customer Service</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button type="button" onClick={() => onNavigate?.('register-product')} className="transition-colors hover:text-[#2699fb] cursor-pointer">
                  Register My Product
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate?.('ordering-payment')} className="transition-colors hover:text-[#2699fb] cursor-pointer">
                  Ordering &amp; Payment
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate?.('shipping-policy')} className="transition-colors hover:text-[#2699fb] cursor-pointer">
                  Shipping Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate?.('return-policy')} className="transition-colors hover:text-[#2699fb] cursor-pointer">
                  Return Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate?.('warranty-policy')} className="transition-colors hover:text-[#2699fb] cursor-pointer">
                  Warranty Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="mb-4 text-sm font-semibold tracking-wide text-white">Information</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button type="button" onClick={() => onNavigate?.('about-us')} className="transition-colors hover:text-[#2699fb] cursor-pointer">
                  About us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate?.('contact')} className="transition-colors hover:text-[#2699fb] cursor-pointer">
                  Contact
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate?.('offers-coupons')} className="transition-colors hover:text-[#2699fb] cursor-pointer">
                  Offers &amp; Coupons
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate?.('privacy-policy')} className="transition-colors hover:text-[#2699fb] cursor-pointer">
                  Privacy policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate?.('terms-conditions')} className="transition-colors hover:text-[#2699fb] cursor-pointer">
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate?.('faq')} className="transition-colors hover:text-[#2699fb] whitespace-nowrap cursor-pointer">
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Subscribe */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-5">
            <h3 className="mb-3 text-sm font-semibold tracking-wide text-white">
              Subscribe to Qbits via Email
            </h3>
            <p className="mb-4 max-w-md text-xs leading-relaxed text-zinc-400">
              Stay connected with us, Qbits keeps you updated about the latest innovations for the change.
            </p>
            <form
              onSubmit={handleSubmit}
              className="flex items-center rounded-full border border-slate-500/20 bg-slate-500/[0.06] p-1.5 transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 max-w-md"
            >
              <Mail className="ml-3 h-4 w-4 shrink-0 text-zinc-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-xs text-[var(--text-primary)] placeholder-zinc-500 outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-blue-600 hover:bg-blue-500 px-5 py-2 text-xs font-semibold transition-all active:scale-95 cursor-pointer shadow-sm"
                style={{ color: '#ffffff' }}
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className="mt-2.5 flex items-center gap-1.5 text-xs text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Subscribed successfully!
              </p>
            )}

            <div className="relative mt-6 h-[24px] w-[268px]">
              <img loading="lazy" decoding="async" alt="Social links" className="pointer-events-none block h-full w-full object-contain opacity-85" src={imgSocialIcons} />
              <div className="absolute inset-0 grid grid-cols-6">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="h-full w-full cursor-pointer" />
                <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="h-full w-full cursor-pointer" />
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="h-full w-full cursor-pointer" />
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="h-full w-full cursor-pointer" />
                <a href="https://discord.com" target="_blank" rel="noreferrer" aria-label="Discord" className="h-full w-full cursor-pointer" />
                <a href="https://qbits.com" target="_blank" rel="noreferrer" aria-label="Community" className="h-full w-full cursor-pointer" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 md:flex-row">
          <p className="text-center md:text-left">
            Copyright © 2026 Qbits Technologies. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="mr-1 text-zinc-400">Payment with us</span>
            <span className="inline-flex h-7 items-center rounded bg-zinc-800 px-2.5 text-[11px] font-bold tracking-wider text-zinc-100">
              VISA
            </span>
            <span className="inline-flex h-7 items-center gap-1 rounded bg-zinc-800 px-2.5 text-[11px] font-semibold text-zinc-100">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-500/80" />
              <span className="-ml-1.5 inline-block h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              Mastercard
            </span>
            <span className="inline-flex h-7 items-center rounded bg-zinc-800 px-2.5 text-[11px] font-bold tracking-wider text-zinc-100">
              AMEX
            </span>
            <img loading="lazy" decoding="async" src={imgCashOnDelivery} alt="Cash on Delivery" className="h-6 w-auto object-contain opacity-90" />
            <img loading="lazy" decoding="async" src={imgMobileBanking} alt="Mobile Banking" className="h-6 w-auto object-contain opacity-90" />
          </div>
        </div>
      </div>
    </footer>
  );
}
