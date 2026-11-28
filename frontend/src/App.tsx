import { useState } from 'react'
import type { FormEvent } from 'react'

type Screen = 'auth' | 'visit'

const tabs = [
  { label: 'Patient Information', icon: 'user' },
  { label: 'Medical History', icon: 'clipboard' },
  { label: 'Vital Signs & Assessment', icon: 'pulse' },
  { label: 'Wound Care', icon: 'heart' },
  { label: 'Medications', icon: 'pill' },
  { label: 'Treatment & Supplies', icon: 'box' },
]

const inputClass = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-base text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100'

function Icon({ name }: { name: string }) {
  const icons: Record<string, string> = {
    user: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    clipboard: 'M9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM9 13h6M9 17h6',
    pulse: 'M3 12h4l2-5 4 10 2-5h6',
    heart: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z',
    pill: 'M10.5 20.5 3.5 13.5a4.95 4.95 0 0 1 7-7l7 7a4.95 4.95 0 0 1-7 7ZM8.5 8.5l7 7',
    box: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16ZM3.27 6.96 12 12l8.73-5.04M12 22V12',
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-[1.7]"><path d={icons[name]} /></svg>
}

function AuthScreen({ onContinue }: { onContinue: () => void }) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')

  function submit(event: FormEvent) {
    event.preventDefault()
    onContinue()
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
      <section className="w-full max-w-[420px] rounded-2xl border border-slate-200 bg-white p-11 text-center shadow-xl shadow-indigo-950/10 max-[480px]:p-7" aria-labelledby="auth-title">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#686dc8] to-[#4d4fa5] font-extrabold tracking-tight text-white">HN</div>
        <p className="mb-2 font-bold text-indigo-600">HospiceNotes</p>
        <h1 id="auth-title" className="text-3xl font-bold tracking-tight text-slate-900">{mode === 'login' ? 'Welcome back' : 'Create an account'}</h1>
        <p className="mb-7 mt-2 text-sm text-slate-500">{mode === 'login' ? 'Sign in to continue to your visit dashboard.' : 'Set up a synthetic prototype account.'}</p>

        <div className="mb-6 grid grid-cols-2 rounded-lg bg-slate-100 p-1" aria-label="Authentication mode">
          <button className={`rounded-md py-2 text-sm font-bold ${mode === 'login' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500'}`} onClick={() => setMode('login')} type="button">Log in</button>
          <button className={`rounded-md py-2 text-sm font-bold ${mode === 'signup' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500'}`} onClick={() => setMode('signup')} type="button">Sign up</button>
        </div>

        <form className="grid gap-4 text-left" onSubmit={submit}>
          {mode === 'signup' && <label className="grid gap-2 text-sm font-semibold text-slate-700">Full name<input className={inputClass} type="text" placeholder="Alex Morgan" /></label>}
          <label className="grid gap-2 text-sm font-semibold text-slate-700">Email address<input className={inputClass} type="email" placeholder="nurse@example.com" required /></label>
          <label className="grid gap-2 text-sm font-semibold text-slate-700">Password<input className={inputClass} type="password" placeholder="Enter password" required /></label>
          <button className="mt-1 rounded-lg bg-indigo-600 px-4 py-3 font-bold text-white transition hover:bg-indigo-700 focus-visible:outline-4 focus-visible:outline-indigo-200" type="submit">{mode === 'login' ? 'Log in' : 'Create account'}</button>
        </form>
        <p className="mt-5 text-xs text-slate-400">Prototype only — use synthetic data.</p>
      </section>
    </main>
  )
}

function Field({ label, placeholder, value, required = false }: { label: string; placeholder?: string; value?: string; required?: boolean }) {
  return (
    <label className="grid content-start gap-2 text-sm font-semibold text-slate-700">
      <span>{label}{required && <b className="text-rose-600"> *</b>}</span>
      <input className={inputClass} placeholder={placeholder} defaultValue={value} />
    </label>
  )
}

function VisitScreen() {
  const [activeTab, setActiveTab] = useState('Patient Information')

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="flex h-[68px] items-center justify-between border-b border-slate-200 bg-white px-10 max-[760px]:px-4">
        <div className="flex items-center gap-2.5 text-indigo-950"><span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#686dc8] to-[#4d4fa5] text-xs font-extrabold text-white">HN</span><strong>HospiceNotes</strong></div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500 max-[760px]:hidden">Nov 18, 2026</span>
          <button className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-slate-400" aria-label="Notifications">●</button>
          <button className="h-11 w-11 rounded-full bg-indigo-600 font-bold text-white" aria-label="Nurse profile">N</button>
        </div>
      </header>

      <div className="mx-auto w-[min(1120px,calc(100%-48px))] py-7 max-[760px]:w-[calc(100%-28px)] max-[760px]:py-5">
        <div className="mb-2 flex gap-2 text-xs text-slate-400"><span>Dashboard</span><b className="font-normal">/</b><strong className="text-indigo-600">Routine Visit</strong></div>
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">Fill RN Form</h1>

        <nav className="mb-4 grid grid-cols-4 gap-x-3 gap-y-2 rounded-xl border border-slate-200 bg-white p-3 max-[760px]:grid-cols-2" aria-label="Visit form sections">
          {tabs.map((tab) => (
            <button key={tab.label} type="button" className={`flex min-h-14 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-semibold transition ${activeTab === tab.label ? 'bg-indigo-50 text-indigo-700 shadow-[inset_0_-3px_0_#777bc9]' : 'text-slate-600 hover:bg-slate-50'}`} onClick={() => setActiveTab(tab.label)}>
              <span className="grid h-6 w-6 shrink-0 place-items-center"><Icon name={tab.icon} /></span><span>{tab.label}</span>
            </button>
          ))}
        </nav>

        {activeTab === 'Patient Information' ? (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-7 py-5 max-[760px]:px-5"><h2 className="mb-1 text-xl font-bold text-slate-800">Patient Information</h2><p className="text-sm text-slate-500">Basic patient details and visit information</p></div>
            <section className="px-7 py-5 max-[760px]:px-5">
              <h3 className="mb-4 font-bold text-slate-600">Visit Information</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 max-[760px]:grid-cols-1">
                <Field label="Nurse Name" placeholder="Enter nurse name" required />
                <Field label="Patient Name" placeholder="Enter patient name" required />
                <Field label="Visit Date" value="Nov 18, 2026" required />
                <Field label="Time In" value="4:23 AM" required />
                <Field label="Time Out" placeholder="Select time" />
                <div className="grid content-start gap-2 text-sm font-semibold text-slate-700">
                  <span>Is the patient on Medi-Cal?</span>
                  <div className="flex gap-2.5">
                    <label className="flex h-11 min-w-24 items-center gap-2 rounded-lg border border-slate-200 px-3"><input type="radio" name="medi-cal" className="accent-rose-600" /> Yes</label>
                    <label className="flex h-11 min-w-24 items-center gap-2 rounded-lg border border-slate-200 px-3"><input type="radio" name="medi-cal" defaultChecked className="accent-rose-600" /> No</label>
                  </div>
                </div>
              </div>
            </section>
            <section className="border-t border-slate-100 px-7 py-5 max-[760px]:px-5">
              <h3 className="mb-4 font-bold text-slate-600">Patient Demographics</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 max-[760px]:grid-cols-1">
                <Field label="Date of Birth" placeholder="Enter date" required />
                <Field label="Height (in)" placeholder="Enter height in inches" required />
                <Field label="Weight (lb)" placeholder="Enter weight in pounds" required />
                <Field label="Gender" placeholder="Select gender" required />
              </div>
            </section>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-7 py-5 max-[760px]:px-5"><h2 className="mb-1 text-xl font-bold text-slate-800">{activeTab}</h2><p className="text-sm text-slate-500">This section is not implemented in the prototype.</p></div>
            <div className="m-7 grid min-h-56 place-items-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-slate-400">Section content to be confirmed</div>
          </div>
        )}
      </div>
    </main>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('auth')
  return screen === 'auth' ? <AuthScreen onContinue={() => setScreen('visit')} /> : <VisitScreen />
}
