import type { ReactNode } from 'react'
import type { Patient } from '../data/demo'
import { Button, Icon, PageFrame, Panel, StatusBadge } from '../components/Shared'

export function PatientProfileScreen({ patient, onBack, onStartVisit, onOpenNote, onHome, onLogout }: {
  patient: Patient
  onBack: () => void
  onStartVisit: () => void
  onOpenNote: () => void
  onHome: () => void
  onLogout: () => void
}) {
  const history = patient.id === 'HN-4K7Q' ? [
    { date: 'Nov 14, 2026', type: 'Routine visit', nurse: 'Maria Okafor, RN', status: 'In review' },
    { date: 'Nov 10, 2026', type: 'Routine visit', nurse: 'Maria Okafor, RN', status: 'Approved' },
    { date: 'Nov 6, 2026', type: 'Routine visit', nurse: 'James Park, RN', status: 'Approved' },
    { date: 'Nov 3, 2026', type: 'Routine visit', nurse: 'Maria Okafor, RN', status: 'Amended' },
  ] : []

  return (
    <PageFrame onHome={onHome} onLogout={onLogout}>
      <Button kind="quiet" className="mb-5 -ml-3" onClick={onBack}><Icon name="arrowLeft" className="h-4 w-4" />My patients</Button>

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#dedbd3] pb-6">
        <div>
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-[#25332d] max-[600px]:text-2xl">{patient.name}</h1>
            <span className="text-sm text-[#737b76]">{patient.id}</span>
          </div>
          <p className="mt-2 text-[#626c66]">{patient.age} {patient.gender} · {patient.diagnosis} · {patient.setting} · {patient.location}</p>
        </div>
        <Button kind="primary" onClick={onStartVisit}><Icon name="plus" className="h-4 w-4" />Start routine visit</Button>
      </div>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)]">
        <section className="grid gap-5">
          <ProfileDetail title="Allergies">
            {patient.allergies.length ? (
              <div className="flex flex-wrap gap-2">{patient.allergies.map((allergy) => <span key={allergy} className="rounded-md bg-[#fae8e4] px-2.5 py-1 text-sm text-[#914a3e]">{allergy}</span>)}</div>
            ) : <p className="text-sm text-[#737b76]">Not included in this demo profile.</p>}
          </ProfileDetail>
          <ProfileDetail title="Primary caregiver"><p>{patient.caregiver}</p></ProfileDetail>
          <ProfileDetail title="Relevant history"><p>{patient.history}</p></ProfileDetail>
          <ProfileDetail title="Code status"><p>{patient.codeStatus}</p></ProfileDetail>
          <ProfileDetail title="Medication context"><p>{patient.medicationContext}</p></ProfileDetail>
        </section>

        <section aria-labelledby="history-heading">
          <h2 id="history-heading" className="mb-3 font-semibold text-[#29332e]">Visit history</h2>
          <Panel className="overflow-hidden">
            <div className="hidden grid-cols-[1.1fr_1fr_1.2fr_0.8fr_auto] gap-3 border-b border-[#e4e1d9] bg-[#f7f6f1] px-4 py-3 text-xs text-[#737b76] md:grid">
              <span>Date</span><span>Type</span><span>Nurse</span><span>Note</span><span />
            </div>
            <ul className="divide-y divide-[#e9e6df]">
              {history.map((item) => (
                <li key={item.date}>
                  <button type="button" onClick={onOpenNote} className="grid w-full grid-cols-1 gap-2 px-4 py-3 text-left hover:bg-[#fbfaf7] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#185a4f] md:grid-cols-[1.1fr_1fr_1.2fr_0.8fr_auto] md:items-center md:gap-3">
                    <span className="font-medium">{item.date}</span>
                    <span className="text-sm text-[#626c66]">{item.type}</span>
                    <span className="text-sm text-[#626c66]">{item.nurse}</span>
                    <span><StatusBadge>{item.status}</StatusBadge></span>
                    <Icon name="chevronRight" className="hidden h-4 w-4 text-[#89918b] md:block" />
                  </button>
                </li>
              ))}
            </ul>
            {history.length === 0 && <p className="px-4 py-6 text-sm text-[#737b76]">No visit history included in this demo profile.</p>}
          </Panel>
        </section>
      </div>
      <p className="mt-6 text-xs text-[#858c87]">All patient details shown here are synthetic demo content.</p>
    </PageFrame>
  )
}

function ProfileDetail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Panel className="p-4">
      <h2 className="mb-2 text-sm font-semibold text-[#46534b]">{title}</h2>
      <div className="text-sm leading-6 text-[#68716b]">{children}</div>
    </Panel>
  )
}
