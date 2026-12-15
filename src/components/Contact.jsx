import { Scramble } from "./fx.jsx";
import ContactForm from "./ContactForm.jsx";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 pb-20 pt-14 md:px-12 md:pb-24 md:pt-20" aria-labelledby="contact-title">
      {/* slow rings spreading out from the right, like a signal */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-10 hidden h-[760px] w-[760px] -translate-x-1/2 lg:block">
        {[0, 2, 4].map((d) => <span key={d} className="signal-ring absolute inset-0" style={{ animationDelay: `${d}s` }} />)}
        <span className="absolute inset-[38%] rounded-full bg-neon/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1300px] text-center">
        <p className="font-mono text-[13px] uppercase tracking-[0.3em] text-ice">04 / contact</p>
        <h2 id="contact-title" className="mt-4 text-[clamp(2.4rem,7vw,6rem)] font-bold leading-[0.95] tracking-[-0.045em]">
          <Scramble text="Let's talk" className="block" /> <span className="grad-text">about your project.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-dim">Send me a message with the form below. It goes straight to my inbox.</p>

        <div className="mx-auto mt-12 max-w-[50rem] text-left">
          <ContactForm id="c" />
        </div>
      </div>
    </section>
  );
}
