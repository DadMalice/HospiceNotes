import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../components/Shared'

export function LoginScreen({ onContinue }: { onContinue: () => void }) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onContinue()
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#f5f4ef] p-5">
      <section className="w-full max-w-[420px] rounded-2xl border border-[#e1ded6] bg-white p-9 shadow-sm max-[500px]:p-6" aria-labelledby="auth-title">
        <div className="mx-auto mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#185a4f] font-bold text-white">H</div>
        <p className="text-center text-sm font-semibold text-[#185a4f]">HospiceNotes</p>
        <h1 id="auth-title" className="mt-2 text-center text-2xl font-semibold tracking-tight text-[#25332d]">{mode === 'login' ? 'Welcome back' : 'Create an account'}</h1>
        <p className="mt-2 text-center text-sm text-[#737b76]">Sign in to continue to your visit dashboard.</p>

        <div className="mt-6 grid grid-cols-2 rounded-lg bg-[#f1f0eb] p-1" aria-label="Authentication mode">
          <button type="button" onClick={() => setMode('login')} className={`min-h-10 rounded-md text-sm font-semibold ${mode === 'login' ? 'bg-white text-[#185a4f] shadow-sm' : 'text-[#707772]'}`}>Log in</button>
          <button type="button" onClick={() => setMode('signup')} className={`min-h-10 rounded-md text-sm font-semibold ${mode === 'signup' ? 'bg-white text-[#185a4f] shadow-sm' : 'text-[#707772]'}`}>Sign up</button>
        </div>

        <form className="mt-5 grid gap-4" onSubmit={submit}>
          {mode === 'signup' && (
            <label className="grid gap-1.5 text-sm font-medium text-[#424b46]">
              Full name
              <input required autoComplete="name" className="min-h-11 rounded-lg border border-[#d9d6ce] px-3 text-base outline-none focus:border-[#4e8174] focus:ring-2 focus:ring-[#dce9e3]" />
            </label>
          )}
          <label className="grid gap-1.5 text-sm font-medium text-[#424b46]">
            Email address
            <input required type="email" autoComplete="email" className="min-h-11 rounded-lg border border-[#d9d6ce] px-3 text-base outline-none focus:border-[#4e8174] focus:ring-2 focus:ring-[#dce9e3]" />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-[#424b46]">
            Password
            <input required type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} className="min-h-11 rounded-lg border border-[#d9d6ce] px-3 text-base outline-none focus:border-[#4e8174] focus:ring-2 focus:ring-[#dce9e3]" />
          </label>
          <Button type="submit" kind="primary" className="mt-1 w-full">{mode === 'login' ? 'Log in' : 'Create account'}</Button>
        </form>

        <p className="mt-5 rounded-lg bg-[#fbf3df] px-3 py-2 text-center text-xs text-[#765b24]">Prototype only · no real authentication · use synthetic data</p>
      </section>
    </main>
  )
}
