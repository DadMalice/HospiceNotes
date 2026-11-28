import { useState } from 'react'
import type { ReactNode } from 'react'

const iconPaths = {
  arrowLeft: 'M19 12H5m7 7-7-7 7-7',
  arrowRight: 'M5 12h14m-7-7 7 7-7 7',
  calendar: 'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Z',
  check: 'm5 12 4 4L19 6',
  chevronRight: 'm9 18 6-6-6-6',
  clipboard: 'M9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM9 13h6M9 17h6',
  close: 'M18 6 6 18M6 6l12 12',
  edit: 'm16 4 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z',
  heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
  note: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8m-8 4h8',
  plus: 'M12 5v14m-7-7h14',
  search: 'm21 21-4.3-4.3M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z',
  sparkles: 'm12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 12 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15ZM5 2l.7 1.8L7.5 4.5l-1.8.7L5 7l-.7-1.8-1.8-.7 1.8-.7L5 2Z',
  warning: 'M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0ZM12 9v4m0 4h.01',
} as const

export type IconName = keyof typeof iconPaths

export function Icon({ name, className = 'h-5 w-5' }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-none stroke-current stroke-[1.7]`} strokeLinecap="round" strokeLinejoin="round">
      <path d={iconPaths[name]} />
    </svg>
  )
}

export function AppHeader({ onHome, onLogout }: { onHome: () => void; onLogout: () => void }) {
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 flex min-h-14 items-center justify-between border-b border-[#e6e3db] bg-white px-6 max-[600px]:px-4">
      <button type="button" onClick={onHome} className="flex items-center gap-2.5 text-left">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#185a4f] text-sm font-bold text-white">H</span>
        <span className="font-semibold tracking-tight text-[#25332d]">HospiceNotes</span>
      </button>
      <div className="flex items-center gap-4">
        <span className="rounded border border-[#e7d4a9] bg-[#fbf3df] px-2 py-1 text-[11px] font-medium text-[#765b24] max-[500px]:hidden">Demo · synthetic data only</span>
        <span className="text-sm text-[#69716d] max-[600px]:hidden">Tue, Nov 18, 2026</span>
        <div className="relative">
          <button
            type="button"
            aria-label="Account menu"
            aria-expanded={accountMenuOpen}
            aria-controls="account-menu"
            onClick={() => setAccountMenuOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-full bg-[#e8eeea] text-xs font-semibold text-[#345b4e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#185a4f]"
          >
            MO
          </button>
          {accountMenuOpen && (
            <div id="account-menu" className="absolute right-0 top-full z-30 mt-2 w-48 rounded-lg border border-[#e1ded6] bg-white p-2 shadow-lg">
              <p className="px-3 py-2 text-xs text-[#737b76]">Maria Okafor, RN (demo)</p>
              <button
                type="button"
                onClick={onLogout}
                className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-[#8a4037] hover:bg-[#fbf1ef] focus-visible:outline-2 focus-visible:outline-[#185a4f]"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export function PageFrame({ children, onHome, onLogout, className = '' }: { children: ReactNode; onHome: () => void; onLogout: () => void; className?: string }) {
  return (
    <div className="min-h-screen bg-[#f5f4ef] text-[#29332e]">
      <AppHeader onHome={onHome} onLogout={onLogout} />
      <main className={`mx-auto w-full max-w-6xl px-6 py-8 max-[600px]:px-4 max-[600px]:py-5 ${className}`}>{children}</main>
    </div>
  )
}

export function Button({ children, onClick, kind = 'secondary', disabled = false, className = '', type = 'button' }: {
  children: ReactNode
  onClick?: () => void
  kind?: 'primary' | 'secondary' | 'quiet'
  disabled?: boolean
  className?: string
  type?: 'button' | 'submit'
}) {
  const styles = {
    primary: 'border border-[#185a4f] bg-[#185a4f] text-white hover:bg-[#12483f]',
    secondary: 'border border-[#d8d5cc] bg-white text-[#29332e] hover:bg-[#f9f8f4]',
    quiet: 'border border-transparent bg-transparent text-[#47695e] hover:bg-[#eaf0ec]',
  }
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#185a4f] disabled:cursor-not-allowed disabled:opacity-45 ${styles[kind]} ${className}`}
    >
      {children}
    </button>
  )
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-xl border border-[#e1ded6] bg-white ${className}`}>{children}</section>
}

export function Field({ label, value, onChange, placeholder, type = 'text', readOnly = false, suffix, className = '' }: {
  label: string
  value: string
  onChange?: (value: string) => void
  placeholder?: string
  type?: string
  readOnly?: boolean
  suffix?: string
  className?: string
}) {
  return (
    <label className={`grid content-start gap-1.5 text-sm font-medium text-[#424b46] ${className}`}>
      <span>{label}</span>
      <span className="flex min-h-11 overflow-hidden rounded-lg border border-[#d9d6ce] bg-white focus-within:border-[#4e8174] focus-within:ring-2 focus-within:ring-[#dce9e3]">
        <input
          type={type}
          value={value}
          onChange={onChange ? (event) => onChange(event.target.value) : undefined}
          readOnly={readOnly}
          placeholder={placeholder ?? 'Not recorded'}
          className={`min-w-0 flex-1 bg-transparent px-3 py-2.5 text-base text-[#303a34] outline-none placeholder:text-[#9aa19c] ${readOnly ? 'bg-[#f3f1ec] text-[#69716d]' : ''}`}
        />
        {suffix && <span className="flex items-center px-3 text-xs text-[#737b76]">{suffix}</span>}
      </span>
    </label>
  )
}

export function TextAreaField({ label, value, onChange, placeholder, rows = 3, className = '' }: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
  className?: string
}) {
  return (
    <label className={`grid content-start gap-1.5 text-sm font-medium text-[#424b46] ${className}`}>
      <span>{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder ?? 'Not recorded'}
        className="w-full resize-y rounded-lg border border-[#d9d6ce] bg-white px-3 py-2.5 text-base leading-6 text-[#303a34] outline-none placeholder:text-[#9aa19c] focus:border-[#4e8174] focus:ring-2 focus:ring-[#dce9e3]"
      />
    </label>
  )
}

export function StatusBadge({ children }: { children: ReactNode }) {
  const label = String(children)
  const style = label === 'In review'
    ? 'bg-[#f8f0dc] text-[#806020]'
    : label === 'Draft'
      ? 'bg-[#efeee9] text-[#626761]'
      : label === 'Demo signed'
        ? 'bg-[#e4f0e9] text-[#28634d]'
        : 'bg-[#e7f2eb] text-[#346b52]'
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${style}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{children}</span>
}
