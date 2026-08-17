'use client';

import { FormEvent, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, Loader2, X } from 'lucide-react';

type Props = { label: string; school?: boolean; subtle?: boolean };
type Type = 'individual' | 'school';

const subjects = ['Mathematics', 'English Language', 'Biology', 'Chemistry', 'Physics', 'Business & Economics'];

export default function BookingModal({ label, school, subtle }: Props) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [type, setType] = useState<Type>(school ? 'school' : 'individual');
  const [form, setForm] = useState({ nameOrSchool: '', extraInfo: '', email: '', phone: '', subjects: [] as string[], preferredDate: '', preferredTimeSlot: '' });

  const set = (field: keyof typeof form, value: string | string[]) => setForm((current) => ({ ...current, [field]: value }));
  const close = () => { setOpen(false); setDone(false); setError(''); };
  const toggleSubject = (subject: string) => set('subjects', form.subjects.includes(subject) ? form.subjects.filter((item) => item !== subject) : [...form.subjects, subject]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const response = await fetch('/api/zoho-lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userType: type, ...form }) });
      if (!response.ok) throw new Error('We could not save your request. Please try again.');
      setDone(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Something went wrong.');
    } finally {
      setSaving(false);
    }
  }

  const buttonClass = subtle
    ? 'mt-6 inline-flex items-center gap-2 text-sm font-bold text-gradely-700 transition-all hover:gap-3'
    : 'inline-flex items-center gap-2 rounded-xl bg-gradely-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-gradely-500/25 transition hover:bg-gradely-600';

  return <>
    <button type="button" onClick={() => setOpen(true)} className={buttonClass}>{label}<ArrowRight className="size-4" /></button>
    {open && createPortal(<div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-gradely-900/65 p-4 backdrop-blur-sm sm:items-center" role="dialog" aria-modal="true" aria-labelledby="consultation-title">
      <div className="relative my-auto flex w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl sm:max-h-[calc(100dvh-2rem)]">
        <button type="button" aria-label="Close consultation form" onClick={close} className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100"><X className="size-5" /></button>
        {done ? <div className="px-8 py-16 text-center"><span className="mx-auto grid size-14 place-items-center rounded-full bg-[#E5F8F0] text-[#0AA96B]"><Check className="size-7" /></span><h2 id="consultation-title" className="mt-5 text-2xl font-extrabold text-gradely-900">Thanks — we&apos;ve got your request.</h2><p className="mt-3 leading-7 text-slate-600">A Gradely learning advisor will be in touch to help you choose the right next step.</p><button type="button" onClick={close} className="mt-7 rounded-xl bg-gradely-900 px-5 py-3 text-sm font-bold text-white">Close</button></div> : <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
          <div className="shrink-0 bg-gradely-50 px-7 py-6 sm:px-8"><p className="text-xs font-bold uppercase tracking-[.15em] text-gradely-500">Let&apos;s talk learning</p><h2 id="consultation-title" className="mt-2 text-2xl font-extrabold text-gradely-900">Book a free consultation</h2></div>
          <div className="min-h-0 overflow-y-auto px-7 py-6 sm:px-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <fieldset className="sm:col-span-2"><legend className="mb-2 text-sm font-bold text-slate-700">I&apos;m looking for support for</legend>{(['individual', 'school'] as Type[]).map((item) => <button key={item} type="button" onClick={() => setType(item)} className={`mr-2 rounded-full border px-4 py-2 text-sm font-bold transition ${type === item ? 'border-gradely-500 bg-gradely-50 text-gradely-700' : 'border-slate-200 text-slate-600 hover:border-gradely-200'}`}>{item === 'individual' ? 'A student / parent' : 'A school'}</button>)}</fieldset>
              <label className="text-sm font-bold text-slate-700">{type === 'school' ? 'School name' : 'Your name'}<input required value={form.nameOrSchool} onChange={(event) => set('nameOrSchool', event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal outline-none transition focus:border-gradely-500 focus:ring-2 focus:ring-gradely-100" /></label>
              <label className="text-sm font-bold text-slate-700">{type === 'school' ? 'Your role' : 'Student year'}<input required value={form.extraInfo} onChange={(event) => set('extraInfo', event.target.value)} placeholder={type === 'school' ? 'e.g. Head of Year' : 'e.g. Year 10'} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal outline-none transition placeholder:text-slate-400 focus:border-gradely-500 focus:ring-2 focus:ring-gradely-100" /></label>
              <label className="text-sm font-bold text-slate-700">Email address<input required type="email" value={form.email} onChange={(event) => set('email', event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal outline-none transition focus:border-gradely-500 focus:ring-2 focus:ring-gradely-100" /></label>
              <label className="text-sm font-bold text-slate-700">Phone / WhatsApp<input required type="tel" value={form.phone} onChange={(event) => set('phone', event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 font-normal outline-none transition focus:border-gradely-500 focus:ring-2 focus:ring-gradely-100" /></label>
              <fieldset className="sm:col-span-2"><legend className="mb-2 text-sm font-bold text-slate-700">Subjects of interest <span className="font-normal text-slate-400">(optional)</span></legend>{subjects.map((subject) => <button key={subject} type="button" onClick={() => toggleSubject(subject)} className={`mb-2 mr-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${form.subjects.includes(subject) ? 'border-gradely-500 bg-gradely-50 text-gradely-700' : 'border-slate-200 text-slate-600 hover:border-gradely-200'}`}>{subject}</button>)}</fieldset>
            </div>
            {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          </div>
          <div className="flex shrink-0 justify-end border-t border-slate-100 bg-white px-7 py-4 sm:px-8"><button disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-gradely-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-gradely-600 disabled:opacity-60">{saving && <Loader2 className="size-4 animate-spin" />}{saving ? 'Sending…' : 'Send my request'}<ArrowRight className="size-4" /></button></div>
        </form>}
      </div>
    </div>, document.body)}
  </>;
}
