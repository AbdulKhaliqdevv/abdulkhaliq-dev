import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { PROFILE } from "../data/content.js";

const T = {
  pos: "fixed bottom-[7.25rem] right-4 z-[60] flex flex-col items-end gap-3 md:bottom-6 md:right-6",
  card: "w-[min(21rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/15 bg-panel/95 shadow-2xl backdrop-blur-xl",
  body: "p-4",
  bubble: "w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white/10 px-4 py-2.5 text-[14px]",
};
const WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
const TEXT = encodeURIComponent("Hi Abdul, I found your portfolio and I would like to talk.");

function WhatsAppGlyph({ size }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false"><path d={WA_PATH} /></svg>;
}

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const startRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    startRef.current?.focus();
    const key = (e) => { if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); } };
    const outside = (e) => { if (root.current && !root.current.contains(e.target)) setOpen(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
  }, [open]);

  return (
    <div ref={root} data-fx="wa-widget" className={T.pos}>
      {open && (
        <div role="dialog" aria-label="Chat on WhatsApp" className={T.card}>
          <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
            <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-white"><img src="/brand/mark-on-light.png" width="40" height="40" alt="" className="h-8 w-8 object-contain" /></span>
            <span className="min-w-0 flex-1"><span className="block truncate text-[15px] font-bold leading-tight">{PROFILE.name}</span><span className="block truncate text-[12px] text-white/80">AK Dev &middot; Web Developer</span></span>
            <button type="button" onClick={() => { setOpen(false); toggleRef.current?.focus(); }} aria-label="Close chat" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/15"><X size={18} aria-hidden="true" /></button>
          </div>
          <div className={T.body}>
            <p className={T.bubble}>Hi, how can I help you?</p>
            <a ref={startRef} href={`${PROFILE.whatsapp}?text=${TEXT}`} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-[14px] font-bold text-[#06301f] transition-transform hover:scale-[1.02]">
              <WhatsAppGlyph size={18} /> Start chat
            </a>
          </div>
        </div>
      )}
      <button ref={toggleRef} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close WhatsApp chat" : "Chat on WhatsApp"} className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,.7)] transition-transform hover:scale-105">
        <WhatsAppGlyph size={28} />
      </button>
    </div>
  );
}
