import { useEffect, useRef, useState } from "react";
import { Check, RefreshCw, Send } from "lucide-react";
import { makeCaptcha, matchesCaptcha, submitContact, validate } from "../lib/contact.js";

const T = {
  form: "neon-border relative rounded-3xl bg-panel/70 p-6 shadow-[0_0_80px_-30px_rgba(59,139,255,.6)] backdrop-blur-xl sm:p-10",
  label: "font-mono text-[11px] uppercase tracking-[0.2em] text-dim",
  input: "mt-2 w-full rounded-xl border border-white/15 bg-void/60 px-4 py-3 text-[15px] outline-none transition-colors focus:border-neon",
  err: "mt-1.5 text-[13px] text-glow",
  hint: "text-[13px] text-dim min-h-5",
  button: "group inline-flex w-full sm:w-auto sm:min-w-[15rem] shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-volt via-neon to-glow px-7 py-4 text-[15px] font-semibold text-white shadow-[0_0_40px_-8px_rgba(59,139,255,.9)] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100",
  code: "select-none rounded-xl border border-white/15 bg-void/60 px-4 py-3 font-mono text-[18px] font-bold tracking-[0.35em]",
  refresh: "grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 transition-colors hover:border-neon",
};
const EMPTY = { name: "", email: "", phone: "", message: "", website: "" };

export default function ContactForm({ id = "cf", className = T.form }) {
  const [v, setV] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [code, setCode] = useState(""); // made after mount so server and client HTML match
  const [typed, setTyped] = useState("");
  const [state, setState] = useState({ kind: "idle", message: "" }); // idle | sending | sent | error
  const codeRef = useRef(null);
  useEffect(() => setCode(makeCaptcha()), []);

  const errors = validate(v);
  const captchaOk = matchesCaptcha(code, typed);
  const valid = Object.keys(errors).length === 0 && captchaOk;
  const busy = state.kind === "sending";

  const set = (k, clean = (x) => x) => (e) => {
    setV((s) => ({ ...s, [k]: clean(e.target.value) }));
    if (state.kind !== "idle") setState({ kind: "idle", message: "" });
  };
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));
  const newCode = () => { setCode(makeCaptcha()); setTyped(""); };

  const submit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, message: true });
    if (!valid || busy) return;
    setState({ kind: "sending", message: "" });
    const res = await submitContact(v);
    if (res.ok) {
      setV(EMPTY); setTouched({}); newCode();
      setState({ kind: "sent", message: "Thank you. Your message has been sent." });
    } else {
      setState({ kind: "error", message: res.message });
      newCode();
    }
  };

  const field = (k, label, props = {}, clean) => {
    const bad = touched[k] && errors[k];
    const common = { id: `${id}-${k}`, value: v[k], onChange: set(k, clean), onBlur: blur(k), "aria-invalid": bad ? "true" : undefined, "aria-describedby": bad ? `${id}-${k}-e` : undefined, className: T.input, ...props };
    return (
      <div>
        <label htmlFor={`${id}-${k}`} className={T.label}>{label}</label>
        {k === "message" ? <textarea rows={4} {...common} /> : <input {...common} />}
        {bad && <p id={`${id}-${k}-e`} role="alert" className={T.err}>{errors[k]}</p>}
      </div>
    );
  };

  return (
    <form onSubmit={submit} noValidate aria-label="Contact form" className={className}>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-6">
        {field("name", "Your name", { autoComplete: "name", maxLength: 80 })}
        {field("email", "Your email", { type: "email", autoComplete: "email", maxLength: 120 })}
        {field("phone", "Phone", { type: "tel", inputMode: "numeric", autoComplete: "tel", maxLength: 15 }, (x) => x.replace(/\D/g, "").slice(0, 15))}
        <div>
          <label htmlFor={`${id}-code`} className={T.label}>Type the code shown</label>
          <div className="mt-2 flex items-center gap-3">
            <span className={T.code} role="img" aria-label={`Code: ${code.split("").join(" ")}`}>{code || "-----"}</span>
            <button type="button" onClick={newCode} aria-label="Get a new code" className={T.refresh}><RefreshCw size={16} aria-hidden="true" /></button>
            <input id={`${id}-code`} ref={codeRef} value={typed} onChange={(e) => setTyped(e.target.value)} maxLength={5} autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="Code" aria-invalid={typed.length === 5 && !captchaOk ? "true" : undefined} className={T.input + " !mt-0 min-w-0 flex-1 uppercase"} />
          </div>
          {typed.length === 5 && !captchaOk && <p role="alert" className={T.err}>That code does not match.</p>}
        </div>
      </div>
      <div className="mt-5">{field("message", "Message", { maxLength: 2000, rows: 6 })}</div>

      {/* Honeypot: people never see or fill this, simple bots do */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row-reverse sm:items-center sm:justify-between">
        <button type="submit" disabled={!valid || busy} className={T.button}>
          {busy ? "Sending..." : <>Send message <Send size={16} aria-hidden="true" /></>}
        </button>
        <p aria-live="polite" className={state.kind === "error" ? T.err : T.hint}>
          {state.kind === "sent" ? <span className="inline-flex items-center gap-1.5"><Check size={15} aria-hidden="true" /> {state.message}</span>
            : state.kind === "error" ? state.message
            : !valid ? "Fill in every field and the code to enable Send." : ""}
        </p>
      </div>
    </form>
  );
}
