import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  ClipboardList,
  FileText,
  Hammer,
  IndianRupee,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { clientPortalService } from '../services/clientPortalService';
import { PROGRESS_STEPS } from '../data/clientPortalDemo';

const service = clientPortalService;

const dateTime = (iso) => new Intl.DateTimeFormat('en-IN', {
  weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
}).format(new Date(iso));
const dateOnly = (iso) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso));
const crore = (amount) => `₹${(amount / 1_00_00_000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Cr`;

function stepIndex(key) {
  return PROGRESS_STEPS.findIndex((step) => step.key === key);
}

/** One plain sentence on where the journey stands, for the status card. */
function statusLine(journey) {
  if (journey.inactive) return { title: 'Not active', text: 'This enquiry is closed for now. If your plans change, send us a new enquiry and we will pick it up again.' };
  switch (journey.progress) {
    case 'enquiry':
      return { title: 'Enquiry received', text: 'Our team will call you soon to understand what you want to build.' };
    case 'confirming':
      return { title: 'Confirming your requirement', text: 'Our team is confirming your requirement and will fix a meeting with a KENNIX Sales consultant.' };
    case 'meeting':
      return journey.meeting && !journey.meeting.done
        ? { title: 'Meeting scheduled', text: `Your meeting with a KENNIX Sales consultant is on ${dateTime(journey.meeting.at)}.` }
        : { title: 'Meeting done', text: 'Thank you for meeting us. Your consultant will plan the next step with you.' };
    case 'site_visit':
      return journey.siteVisit?.done
        ? { title: 'Site visit done', text: 'We have visited your plot. Our architect will now work on your requirements.' }
        : { title: 'Site visit scheduled', text: journey.siteVisit ? `We will visit your plot on ${dateTime(journey.siteVisit.at)}.` : 'Your consultant will fix a site visit with you.' };
    case 'quotation':
      return journey.quotation
        ? { title: 'Quotation shared', text: 'Your quotation has been shared with you. Your consultant will go through it with you.' }
        : { title: 'Quotation in preparation', text: 'Our architect is preparing an estimate for your home.' };
    case 'booked':
      return { title: 'Booked', text: 'Welcome to KENNIX. Your project is with our Architecture team; follow its progress below.' };
    default:
      return { title: 'In progress', text: '' };
  }
}

export default function LoginDashboardPage({ openCircleModal }) {
  const [session, setSession] = useState(() => service.currentSession());
  const signOut = useCallback(() => { service.signOut(); setSession(null); }, []);

  if (session) return <ClientDashboard openCircleModal={openCircleModal} onSignOut={signOut} />;
  return <SignIn openCircleModal={openCircleModal} onSignedIn={setSession} />;
}

function SignIn({ onSignedIn, openCircleModal }) {
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [challenge, setChallenge] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (step !== 'code') return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [step]);

  const sendCode = async (event) => {
    event?.preventDefault();
    setBusy(true);
    setError('');
    try {
      const sent = await service.requestCode(email);
      setChallenge(sent);
      setCode('');
      setStep('code');
      setNow(Date.now());
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const verify = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      onSignedIn(await service.verifyCode(email, code));
    } catch (err) {
      setError(err.message);
      if (err.code === 'locked' || err.code === 'expired') setCode('');
    } finally {
      setBusy(false);
    }
  };

  const resendIn = challenge ? Math.max(0, Math.ceil((challenge.resendAt - now) / 1000)) : 0;
  const inputClass = 'w-full rounded-xl border border-[#CEC8BC] bg-white px-4 py-3 text-sm text-[#10271F] outline-none placeholder:text-[#A3AAA6] focus:border-[#A77B26] focus:ring-2 focus:ring-[#D4AF57]/20';
  const primaryClass = 'flex w-full items-center justify-center gap-2 rounded-xl bg-[#153D30] py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_10px_24px_rgba(21,61,48,0.2)] transition-colors hover:bg-[#205442] disabled:cursor-not-allowed disabled:opacity-60';

  return (
    <div className="relative min-h-screen pt-20 text-slate-100">
      <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="hidden lg:col-span-6 lg:block">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D6B56C]">Private client access</p>
          <h1 className="mt-5 max-w-xl font-serif text-5xl font-bold leading-[1.04] text-white">
            Your home, visible at every stage.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-slate-400">
            Sign in with the email you gave KENNIX to see your requirement, your meetings and site visits, the land we found for you, your quotation and, once booked, your project's progress.
          </p>
          <div className="mt-10 grid max-w-lg grid-cols-2 gap-3">
            {['Your requirement', 'Meetings and site visits', 'Land and quotation', 'Project progress'].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-slate-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-[#D8C9A8] bg-[#FAF7F0] p-6 text-[#10271F] shadow-[0_24px_70px_rgba(0,0,0,0.42)] sm:p-8 lg:col-span-6 lg:ml-auto lg:w-full lg:max-w-md">
          <div className="space-y-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#153D30] text-[#E5C77F]">
              {step === 'email' ? <Lock className="h-5 w-5" /> : <KeyRound className="h-5 w-5" />}
            </div>
            <p className="pt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A681D]">Client Portal</p>
            <h2 className="font-serif text-3xl font-bold">{step === 'email' ? 'Sign in with your email' : 'Enter your code'}</h2>
            <p className="text-sm leading-6 text-[#68736E]">
              {step === 'email'
                ? 'No password needed. We will send a 6-digit code to the email you shared with KENNIX.'
                : <>If <strong className="text-[#10271F]">{challenge?.email}</strong> is registered with KENNIX, we have sent a 6-digit code to it. It expires in 10 minutes.</>}
            </p>
          </div>

          {step === 'email' ? (
            <form onSubmit={sendCode} className="mt-7 space-y-4 text-xs" noValidate>
              <div>
                <label htmlFor="portal-email" className="mb-1.5 block font-semibold text-[#45574F]">Email address</label>
                <input id="portal-email" type="email" autoComplete="email" inputMode="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputClass} />
              </div>
              {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] leading-5 text-red-700">{error}</p>}
              <button type="submit" disabled={busy || !email.trim()} className={primaryClass}>
                {busy ? 'Sending…' : <>Send code <ArrowRight className="h-4 w-4" /></>}
              </button>
              <p className="text-center text-[11px] text-[#68736E]">
                New to KENNIX?{' '}
                <button type="button" onClick={openCircleModal} className="font-semibold text-[#8A681D] underline-offset-2 hover:underline">Send us an enquiry</button>
              </p>
            </form>
          ) : (
            <form onSubmit={verify} className="mt-7 space-y-4 text-xs" noValidate>
              <div>
                <label htmlFor="portal-code" className="mb-1.5 block font-semibold text-[#45574F]">6-digit code</label>
                <input
                  id="portal-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="••••••"
                  className={`${inputClass} text-center font-mono text-lg tracking-[0.5em]`}
                />
              </div>
              {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] leading-5 text-red-700">{error}</p>}
              <button type="submit" disabled={busy || code.length !== 6} className={primaryClass}>
                {busy ? 'Checking…' : <>Verify and sign in <ArrowRight className="h-4 w-4" /></>}
              </button>
              <div className="flex items-center justify-between text-[11px]">
                <button type="button" onClick={() => { setStep('email'); setError(''); setChallenge(null); }} className="inline-flex items-center gap-1 font-semibold text-[#45574F] hover:text-[#10271F]">
                  <ArrowLeft className="h-3.5 w-3.5" /> Use a different email
                </button>
                <button type="button" onClick={sendCode} disabled={busy || resendIn > 0} className="font-semibold text-[#8A681D] disabled:cursor-not-allowed disabled:text-[#A3AAA6]">
                  {resendIn > 0 ? `Resend in ${resendIn}s` : 'Resend code'}
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 rounded-xl border border-[#D8BD7C] bg-[#FFF4D6] p-4 text-[#5C513A]">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A641C]">
              <ShieldCheck className="h-4 w-4" /> Preview
            </div>
            {step === 'code' ? (
              challenge?.previewCode
                ? <p className="mt-2 text-[11px] leading-5">The code is emailed in the live portal. For this preview it is <strong className="font-mono text-sm tracking-widest text-[#10271F]">{challenge.previewCode}</strong>.</p>
                : <p className="mt-2 text-[11px] leading-5">This email isn't one of the demo customers, so no code was sent. Use a different email to pick one of them.</p>
            ) : (
              <>
                <p className="mt-2 text-[11px] leading-5">Codes are shown here instead of emailed. Try one of the demo customers:</p>
                <ul className="mt-2 space-y-1">
                  {service.demoEmails().map((demo) => (
                    <li key={demo.email}>
                      <button type="button" onClick={() => setEmail(demo.email)} className="w-full rounded-md px-2 py-1 text-left font-mono text-[11px] hover:bg-[#F6E6B8]">
                        {demo.email} <span className="font-sans text-[#8A7B5C]">· {demo.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function ClientDashboard({ onSignOut, openCircleModal }) {
  const [account, setAccount] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let cancelled = false;
    service.myAccount().then((data) => {
      if (cancelled) return;
      setAccount(data);
      setSelectedId(data.journeys[0]?.journeyId ?? null);
    }).catch(onSignOut);
    return () => { cancelled = true; };
  }, [onSignOut]);

  if (!account) return <div className="min-h-screen pt-20" />;
  const journey = account.journeys.find((item) => item.journeyId === selectedId) ?? account.journeys[0];

  return (
    <div className="relative min-h-screen pt-20 text-slate-100">
      <section className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="glass-card flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6B56C]">Client Portal</p>
            <h1 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">Welcome, {account.name}</h1>
            <p className="mt-1 flex items-center gap-1.5 break-all text-xs text-slate-400"><Mail className="h-3.5 w-3.5 shrink-0" /> {account.email}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button onClick={openCircleModal} className="rounded-xl border border-amber-400/40 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-amber-300 hover:bg-amber-400/10">
              New enquiry
            </button>
            <button onClick={onSignOut} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-300 hover:text-white">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>

        {account.journeys.length > 1 && (
          <div role="tablist" aria-label="Your enquiries" className="flex flex-wrap gap-2">
            {account.journeys.map((item) => {
              const active = item.journeyId === journey.journeyId;
              return (
                <button
                  key={item.journeyId}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(item.journeyId)}
                  className={`rounded-xl border px-4 py-2.5 text-left text-xs transition-colors ${active ? 'border-amber-400 bg-amber-400/10 text-amber-200' : 'border-white/10 text-slate-400 hover:text-slate-200'}`}
                >
                  <span className="block font-mono text-[11px]">{item.journeyId}</span>
                  <span className="block font-semibold">{item.requirement.propertyType || 'New enquiry'}</span>
                </button>
              );
            })}
          </div>
        )}

        <JourneyView journey={journey} />
      </section>
    </div>
  );
}

function JourneyView({ journey }) {
  const status = statusLine(journey);
  const needsLand = journey.requirement.landStatus === 'Need to Source Land';

  return (
    <div className="space-y-6">
      <div className={`rounded-2xl border p-6 ${journey.inactive ? 'border-slate-700 bg-slate-900/60' : 'glass-emerald'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] text-slate-400">{journey.journeyId} · enquiry from {dateOnly(journey.createdAt)}</p>
          <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${journey.inactive ? 'bg-slate-700 text-slate-300' : 'bg-emerald-500/15 text-emerald-300'}`}>{status.title}</span>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-200">{status.text}</p>
      </div>

      {!journey.inactive && <ProgressTracker journey={journey} />}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7"><RequirementCard requirement={journey.requirement} /></div>
        <div className="space-y-6 lg:col-span-5">
          <VisitsCard journey={journey} />
          {needsLand && <LandCard land={journey.land} />}
          {(journey.quotation || journey.progress === 'quotation') && <QuotationCard quotation={journey.quotation} />}
        </div>
      </div>

      {journey.project && <ProjectCard project={journey.project} />}

      <p className="text-center text-[11px] leading-5 text-slate-500">
        Something here not right, or want to change your requirement? Tell your KENNIX consultant on your next call and they will update it.
      </p>
    </div>
  );
}

function ProgressTracker({ journey }) {
  const current = stepIndex(journey.progress);
  return (
    <ol className="glass-card grid gap-3 rounded-2xl p-5 sm:grid-cols-3 lg:grid-cols-6" aria-label="Progress">
      {PROGRESS_STEPS.map((step, index) => {
        const done = index < current || (index === current && journey.progress === 'booked');
        const active = index === current && !done;
        return (
          <li key={step.key} aria-current={active ? 'step' : undefined} className={`rounded-xl border p-3 text-xs ${done ? 'border-emerald-500/40 bg-emerald-950/30' : active ? 'border-amber-400 bg-amber-400/10' : 'border-white/5 opacity-60'}`}>
            <div className="flex items-center gap-2 font-semibold">
              {done ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" /> : <Circle className={`h-4 w-4 shrink-0 ${active ? 'text-amber-400' : 'text-slate-600'}`} />}
              <span className={active ? 'text-amber-200' : ''}>{step.label}</span>
            </div>
            <p className={`mt-1.5 text-[11px] leading-5 text-slate-400 ${active ? '' : 'hidden sm:block'}`}>{step.detail}</p>
          </li>
        );
      })}
    </ol>
  );
}

function Field({ label, value }) {
  return (
    <div className="rounded-xl border border-white/5 bg-black/20 px-4 py-3">
      <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">{label}</dt>
      <dd className="mt-1 text-sm text-slate-100">{value || <span className="text-slate-500">To be confirmed</span>}</dd>
    </div>
  );
}

function RequirementCard({ requirement }) {
  const empty = !requirement.propertyType && !requirement.budget;
  return (
    <div className="glass-card h-full rounded-2xl p-6">
      <h2 className="flex items-center gap-2 font-serif text-lg font-bold"><ClipboardList className="h-5 w-5 text-amber-400" /> Your requirement</h2>
      {empty ? (
        <p className="mt-4 text-sm leading-7 text-slate-400">We haven't recorded your requirement yet. Our team will go through it with you on the first call.</p>
      ) : (
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2"><Field label="What you want to build" value={requirement.description} /></div>
          <Field label="Property type" value={requirement.propertyType} />
          <Field label="For" value={requirement.customerType === 'Group / Community' ? 'A group or community (KENNIX Circle)' : requirement.customerType} />
          <Field label="Budget" value={requirement.budget} />
          <Field label="Size" value={requirement.size} />
          <Field label="When you want to start" value={requirement.timeline} />
          <Field label="Land" value={requirement.landStatus === 'Need to Source Land' ? 'KENNIX to find land' : requirement.landStatus} />
          <div className="sm:col-span-2">
            <Field label="Location" value={requirement.locations.map((loc) => `${loc.name} (${loc.pincode})`).join(', ')} />
          </div>
        </dl>
      )}
    </div>
  );
}

function VisitsCard({ journey }) {
  const items = [
    journey.meeting && { label: 'Meeting with your consultant', ...journey.meeting },
    journey.siteVisit && { label: 'Site visit', ...journey.siteVisit },
  ].filter(Boolean);
  return (
    <div className="glass-card rounded-2xl p-6">
      <h2 className="flex items-center gap-2 font-serif text-lg font-bold"><CalendarDays className="h-5 w-5 text-amber-400" /> Meetings and visits</h2>
      {items.length ? (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.label} className="flex items-start justify-between gap-3 rounded-xl border border-white/5 bg-black/20 px-4 py-3 text-xs">
              <div>
                <p className="font-semibold text-slate-100">{item.label}</p>
                <p className="mt-0.5 text-slate-400">{dateTime(item.at)}</p>
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${item.done ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-400/15 text-amber-300'}`}>{item.done ? 'Done' : 'Scheduled'}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm leading-6 text-slate-400">Nothing scheduled yet. We will call you to fix a meeting.</p>
      )}
    </div>
  );
}

function LandCard({ land }) {
  return (
    <div className="glass-card rounded-2xl p-6">
      <h2 className="flex items-center gap-2 font-serif text-lg font-bold"><MapPin className="h-5 w-5 text-amber-400" /> Land for your home</h2>
      {land?.status === 'Land identified' && land.option ? (
        <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-4 py-3 text-xs">
          <p className="font-semibold text-emerald-300">Land identified</p>
          <p className="mt-1 text-sm text-slate-100">{land.option.title}</p>
          <p className="mt-0.5 text-slate-400">{land.option.location} · {land.option.area}</p>
          <p className="mt-2 text-[11px] text-slate-500">Your consultant will take you through the details and the price.</p>
        </div>
      ) : (
        <p className="mt-4 text-sm leading-6 text-slate-400">Our Land Sourcing team is looking for plots that match your locations. We will tell you as soon as we find one.</p>
      )}
    </div>
  );
}

function QuotationCard({ quotation }) {
  return (
    <div className="glass-gold rounded-2xl p-6">
      <h2 className="flex items-center gap-2 font-serif text-lg font-bold"><IndianRupee className="h-5 w-5" /> Quotation</h2>
      {quotation ? (
        <>
          <p className="mt-3 font-serif text-3xl font-bold">{crore(quotation.amount)}</p>
          <p className="mt-1 text-[11px]">{quotation.number ? `${quotation.number} · ` : ''}Shared on {dateOnly(quotation.sharedAt)}</p>
          {quotation.fileName && (
            <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-current/20 bg-black/10 px-3 py-2.5 text-xs">
              <span className="flex min-w-0 items-center gap-2"><FileText className="h-4 w-4 shrink-0" /><span className="break-all">{quotation.fileName}</span></span>
              <span className="shrink-0 text-[10px] opacity-70">Download in the live portal</span>
            </div>
          )}
          <p className="mt-3 text-[11px] leading-5 opacity-80">This is the architect's detailed quotation. The final price can vary by up to 20% either way once the design is final.</p>
        </>
      ) : (
        <p className="mt-3 text-sm leading-6">Our architect is preparing your estimate. Your consultant will share it with you on WhatsApp.</p>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="glass-card space-y-5 rounded-2xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 font-serif text-lg font-bold"><Hammer className="h-5 w-5 text-amber-400" /> Your project</h2>
          <p className="mt-1 text-xs text-slate-400">{project.name} · <span className="font-mono">{project.reference}</span></p>
        </div>
        <div className="flex gap-3 text-xs">
          <div className="rounded-xl border border-white/5 bg-black/20 px-4 py-2"><span className="block text-[10px] uppercase text-slate-500">Stage</span><span className="font-semibold">{project.stage}</span></div>
          <div className="rounded-xl border border-white/5 bg-black/20 px-4 py-2"><span className="block text-[10px] uppercase text-slate-500">Target possession</span><span className="font-semibold">{project.targetPossession}</span></div>
        </div>
      </div>
      <div>
        <div className="flex justify-between text-[11px] text-slate-400"><span>Overall progress</span><span>{project.percentComplete}%</span></div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-emerald-400" style={{ width: `${project.percentComplete}%` }} /></div>
      </div>
      <div className="grid gap-6 lg:grid-cols-12">
        <ul className="space-y-2 text-xs lg:col-span-8">
          {project.milestones.map((milestone) => (
            <li key={milestone.title} className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${milestone.status === 'completed' ? 'border-emerald-500/30 bg-emerald-950/30' : milestone.status === 'in_progress' ? 'border-amber-400 bg-amber-400/10 font-semibold text-amber-200' : 'border-white/5 text-slate-500'}`}>
              <span className="flex items-center gap-2">
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${milestone.status === 'completed' ? 'text-emerald-400' : milestone.status === 'in_progress' ? 'text-amber-400' : 'text-slate-700'}`} />
                {milestone.title}
              </span>
              <span className="shrink-0 font-mono text-[10px]">{milestone.date}</span>
            </li>
          ))}
        </ul>
        <div className="space-y-2 lg:col-span-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-400">Shared documents</p>
          {project.documents.map((doc) => (
            <div key={doc.name} className="flex items-center gap-2 rounded-lg border border-white/5 bg-black/20 px-3 py-2.5 text-xs text-slate-300">
              <FileText className="h-4 w-4 shrink-0 text-emerald-400" /> <span className="break-all">{doc.name}</span>
            </div>
          ))}
          <p className="text-[11px] text-slate-500">Downloads open in the live portal.</p>
        </div>
      </div>
    </div>
  );
}
