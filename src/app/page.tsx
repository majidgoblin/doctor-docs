const metrics = [
  { label: "Active patients", value: "18.4K" },
  { label: "Avg. response time", value: "2.1m" },
  { label: "Patient satisfaction", value: "96%" },
];

const features = [
  { title: "Smart triage", description: "Route care requests by urgency, symptoms, and patient history in seconds." },
  { title: "Unified records", description: "Keep prescriptions, notes, and follow-ups connected in one secure workspace." },
  { title: "Appointment flow", description: "Reduce no-shows and simplify check-ins with digital scheduling and reminders." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),_transparent_45%),linear-gradient(135deg,#020617_0%,#0f172a_50%,#111827_100%)] text-white">
      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/20 text-lg font-bold text-cyan-300">
              D
            </div>
            <div>
              <p className="text-base font-semibold">Doctor Docs</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-slate-200 md:flex">
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#benefits" className="transition hover:text-white">Benefits</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>
          <button className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
            Book demo
          </button>
        </header>

        <section className="grid items-center gap-12 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-200">
              Modern care operations
            </div>
            <h1 className="max-w-xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Smarter healthcare, from first visit to final follow-up.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
              Doctor Docs helps clinics coordinate notes, patient outreach, scheduling, and care plans from a single secure platform built for speed and trust.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <button className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">
                Start free trial
              </button>
              <button className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                View product tour
              </button>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {metrics.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="text-2xl font-bold text-cyan-300">{item.value}</div>
                  <div className="mt-1 text-sm text-slate-300">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-cyan-400/10 blur-3xl" />
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-5 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950 p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Today</p>
                    <h2 className="mt-2 text-xl font-semibold">Care dashboard</h2>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-medium text-emerald-300">
                    92% on track
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {[
                    ["Patient intake", "24 new requests"],
                    ["Follow-ups", "9 due today"],
                    ["Lab reviews", "5 awaiting sign-off"],
                  ].map(([title, value]) => (
                    <div key={title} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <div>
                        <p className="text-sm text-slate-300">{title}</p>
                        <p className="mt-1 font-semibold text-white">{value}</p>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-cyan-400/15 text-center text-lg leading-10 text-cyan-300">
                        ✓
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="pb-20">
          <div className="mb-10 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">Features</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Everything a care team needs to operate smoothly.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 text-xl text-cyan-300">
                  ✦
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-4 text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="benefits" className="pb-20">
          <div className="rounded-[2rem] border border-cyan-400/20 bg-cyan-400/10 p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-200">Why clinics choose us</p>
                <h2 className="mt-3 text-3xl font-bold">Built to reduce friction for staff and patients.</h2>
              </div>
              <ul className="space-y-4 text-slate-200">
                {[
                  "Medication and referral workflows that stay visible to every care team member.",
                  "Patient-friendly communication tools that feel simple and reassuring.",
                  "Performance insights that help teams act earlier, not later.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400/20 text-xs text-cyan-300">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
