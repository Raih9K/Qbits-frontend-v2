import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Settings, Loader2 } from 'lucide-react';

const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const DEFAULT_MODEL = import.meta.env.VITE_OPENROUTER_MODEL || 'openai/gpt-4o-mini';

const SYSTEM_PROMPT = `You are the official Qbits AI Support Assistant (Qbits Technologies, 793/1 Monipur, Mirpur-2, Dhaka, Bangladesh).
Be concise, helpful, and accurate about Qbits hardware:
- Laptops: Cassiopeia R5 (Ryzen 5 PRO 5650H, 15.6" FHD, BDT 75,000), Sigma 15, Sigma X2 (12th Gen)
- Mini PCs: Lania MX2 (Ryzen 7 4800H, BDT 58,500), Lania Mini F (Intel N95, 0.35kg, 15W TDP), Lania X1 (11th Gen), Lania DX2 (12th Gen)
- Portable Monitor: Lumina 15F (15.6" FHD IPS, 100% sRGB, Single USB-C, 680g, BDT 26,500)
- All-in-One PC: Atlas R3 (23.8" FHD, Ryzen 5 3500U, Radeon Vega 8, DDR4 3200MHz, Gen3 NVMe)
Policies: 2-year official brand warranty (upgrading RAM/NVMe SSD carefully does not void warranty), Cash on Delivery / bKash / SSLCommerz checkout with OTP verification, support phone 01312145675 / 02-58055541, email info@myqbits.com.
If the user writes in Banglish or Bengali, reply naturally in the same style or clear English.`;

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState(() =>
    typeof window !== 'undefined' ? localStorage.getItem('qbits_openrouter_key') || '' : ''
  );
  const [model, setModel] = useState(() =>
    typeof window !== 'undefined'
      ? localStorage.getItem('qbits_openrouter_model') || DEFAULT_MODEL
      : DEFAULT_MODEL
  );
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: "Hello 👋! Ask me anything about Qbits Laptops, Mini PCs, Atlas R3 AIO, Lumina 15F, pricing, or warranty.",
    },
  ]);

  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const saveSettings = (nextKey, nextModel) => {
    setApiKey(nextKey);
    setModel(nextModel || DEFAULT_MODEL);
    if (typeof window !== 'undefined') {
      if (nextKey) localStorage.setItem('qbits_openrouter_key', nextKey.trim());
      else localStorage.removeItem('qbits_openrouter_key');
      if (nextModel) localStorage.setItem('qbits_openrouter_model', nextModel.trim());
    }
  };

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextHistory = [...messages, { from: 'user', text: trimmed }];
    setMessages(nextHistory);
    setMessage('');

    const activeKey = (apiKey || import.meta.env.VITE_OPENROUTER_API_KEY || '').trim();
    if (!activeKey) {
      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text: 'OpenRouter API key set kora nai. Header-er Settings (⚙) icon-e click kore apnar OpenRouter key din, athoba `.env`-e `VITE_OPENROUTER_API_KEY` add korun.',
        },
      ]);
      return;
    }

    setLoading(true);
    try {
      const apiMessages = [
        { role: 'system', content: SYSTEM_PROMPT },
        ...nextHistory.slice(-10).map((m) => ({
          role: m.from === 'user' ? 'user' : 'assistant',
          content: m.text,
        })),
      ];

      const res = await fetch(OPENROUTER_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${activeKey}`,
          'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'https://qbits.com',
          'X-Title': 'Qbits Support Assistant',
        },
        body: JSON.stringify({
          model: model || DEFAULT_MODEL,
          messages: apiMessages,
          temperature: 0.6,
          max_tokens: 450,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error?.message || `OpenRouter error (${res.status})`);
      }

      const reply = data?.choices?.[0]?.message?.content?.trim();
      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text: reply || 'Sorry, kono response pawa jayni. Abar try korun.',
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text: `OpenRouter error: ${err instanceof Error ? err.message : 'Request failed'}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] sm:w-96 overflow-hidden rounded-2xl border border-white/15 bg-white text-zinc-900 shadow-2xl">
          <div className="bg-[#2699fb] p-4 sm:p-5 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold italic tracking-tight">qbits</span>
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold">
                  AI
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowSettings((prev) => !prev)}
                  aria-label="OpenRouter settings"
                  className="rounded-full p-1.5 hover:bg-white/20 cursor-pointer"
                >
                  <Settings className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="rounded-full p-1.5 hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-white/95">
              Powered by OpenRouter • Ask about specs, pricing, or order help.
            </p>
          </div>

          {showSettings && (
            <div className="border-b border-zinc-200 bg-zinc-50 p-3.5 space-y-2.5 text-xs">
              <div>
                <label className="block font-semibold text-zinc-700 mb-1">
                  OpenRouter API Key
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => saveSettings(e.target.value, model)}
                  placeholder="sk-or-v1-..."
                  className="w-full rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900 outline-none focus:border-[#2699fb]"
                />
              </div>
              <div>
                <label className="block font-semibold text-zinc-700 mb-1">
                  Model ID
                </label>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => saveSettings(apiKey, e.target.value)}
                  placeholder="openai/gpt-4o-mini"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900 outline-none focus:border-[#2699fb]"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="w-full rounded-lg bg-[#2699fb] py-1.5 text-xs font-semibold text-white hover:bg-[#1a85e0] cursor-pointer"
              >
                Done
              </button>
            </div>
          )}

          <div ref={listRef} className="max-h-64 space-y-2.5 overflow-y-auto p-4 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3 py-2 whitespace-pre-wrap leading-relaxed ${
                  m.from === 'user'
                    ? 'ml-8 bg-[#2699fb] text-white'
                    : 'mr-8 bg-zinc-100 text-zinc-800'
                }`}
              >
                {m.text}
              </div>
            ))}

            {loading && (
              <div className="mr-8 inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-3 py-2 text-zinc-600">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2699fb]" />
                <span>Thinking...</span>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="space-y-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => sendMessage('Which Qbits PC is best for coding under 60,000 BDT?')}
                  className="block w-full rounded-lg border border-zinc-200 px-3 py-2 text-left text-zinc-600 transition-colors hover:bg-zinc-50 cursor-pointer"
                >
                  Which Qbits PC is best for coding under 60,000 BDT?
                </button>
                <button
                  type="button"
                  onClick={() => sendMessage('Tell me about Atlas R3 All-in-One specs & warranty.')}
                  className="block w-full rounded-lg border border-zinc-200 px-3 py-2 text-left text-zinc-600 transition-colors hover:bg-zinc-50 cursor-pointer"
                >
                  Tell me about Atlas R3 All-in-One specs &amp; warranty.
                </button>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(message);
            }}
            className="flex items-center gap-2 border-t border-zinc-200 p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message us"
              disabled={loading}
              className="w-full rounded-full bg-zinc-100 px-3.5 py-2 text-xs text-zinc-900 outline-none focus:ring-2 focus:ring-[#2699fb] disabled:opacity-60"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={loading}
              className="rounded-full bg-[#2699fb] p-2 text-white hover:bg-[#1a85e0] cursor-pointer disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle chat"
        className="liquid-glass-pill flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#33a3ff]/80 to-[#1366b8]/80 text-white shadow-lg shadow-[#2699fb]/40 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6 fill-white" />}
      </button>
    </div>
  );
}
