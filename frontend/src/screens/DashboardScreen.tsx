import { useMemo, useState } from 'react'
import type { Patient } from '../data/demo'
import { Button, Icon, PageFrame, Panel, StatusBadge } from '../components/Shared'

export function DashboardScreen({ patients, onSelectPatient, onOpenReview, onContinueVisit, onHome, onLogout }: {
  patients: Patient[]
  onSelectPatient: (patient: Patient) => void
  onOpenReview: (patient: Patient) => void
  onContinueVisit: (patient: Patient) => void
  onHome: () => void
  onLogout: () => void
}) {
  const [query, setQuery] = useState('')
  const filteredPatients = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return patients
    return patients.filter((patient) =>
      `${patient.name} ${patient.id} ${patient.diagnosis} ${patient.location}`.toLowerCase().includes(normalizedQuery),
    )
  }, [patients, query])
  const firstPatient = patients[0]
  const thirdPatient = patients[2]

  return (
    <PageFrame onHome={onHome} onLogout={onLogout}>
      <div className="mb-7">
        <h1 className="text-3xl font-semibold tracking-tight text-[#25332d] max-[600px]:text-2xl">Good morning, Maria</h1>
        <p className="mt-1 text-[#737b76]">5 patients assigned to you · 2 notes waiting on you</p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.8fr)]">
        <section aria-labelledby="patients-heading">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 id="patients-heading" className="font-semibold text-[#29332e]">My patients</h2>
            <span className="text-sm text-[#7b827d]">{filteredPatients.length} shown</span>
          </div>
          <label className="mb-4 flex min-h-12 items-center gap-2 rounded-lg border border-[#d9d6ce] bg-white px-3 text-[#7b827d] focus-within:border-[#4e8174] focus-within:ring-2 focus-within:ring-[#dce9e3]">
            <Icon name="search" className="h-5 w-5 shrink-0" />
            <span className="sr-only">Search patients</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or patient code" className="min-w-0 flex-1 bg-transparent text-base text-[#303a34] outline-none placeholder:text-[#9aa19c]" />
          </label>

          <Panel className="divide-y divide-[#e9e6df] overflow-hidden">
            {filteredPatients.map((patient) => (
              <button
                type="button"
                key={patient.id}
                onClick={() => onSelectPatient(patient)}
                className="group flex min-h-[76px] w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-[#fbfaf7] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#185a4f] max-[600px]:items-start"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#f0eee7] text-sm font-semibold text-[#50635a]">{patient.initials}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-semibold text-[#29332e]">{patient.name}</span>
                    <span className="text-xs text-[#818983]">{patient.id}</span>
                  </span>
                  <span className="mt-1 block text-sm text-[#737b76]">{patient.age} {patient.gender} · {patient.diagnosis} · {patient.setting} · {patient.location}</span>
                </span>
                <span className="flex min-w-[92px] flex-col items-end gap-1 max-[600px]:hidden">
                  <StatusBadge>{patient.status}</StatusBadge>
                  <span className="text-xs text-[#818983]">Last visit {patient.lastVisit}</span>
                </span>
                <Icon name="chevronRight" className="mt-1 h-5 w-5 shrink-0 text-[#9aa19c] group-hover:text-[#185a4f]" />
              </button>
            ))}
            {filteredPatients.length === 0 && <p className="px-4 py-8 text-center text-sm text-[#737b76]">No patients match that search.</p>}
          </Panel>
        </section>

        <aside aria-labelledby="waiting-heading">
          <h2 id="waiting-heading" className="font-semibold text-[#29332e]">Waiting on you</h2>
          <p className="mb-3 mt-1 text-sm text-[#737b76]">Notes are not part of the record until you sign them.</p>
          <div className="grid gap-3">
            {firstPatient && (
              <Panel className="p-4">
                <div className="flex gap-3">
                  <Icon name="note" className="mt-0.5 h-5 w-5 shrink-0 text-[#876b30]" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{firstPatient.name}</p>
                    <p className="mt-1 text-sm text-[#737b76]">Draft from Nov 14 needs signature</p>
                    <Button kind="quiet" className="mt-2 min-h-9 px-2" onClick={() => onOpenReview(firstPatient)}>Review and sign <Icon name="arrowRight" className="h-4 w-4" /></Button>
                  </div>
                </div>
              </Panel>
            )}
            {thirdPatient && (
              <Panel className="p-4">
                <div className="flex gap-3">
                  <Icon name="clipboard" className="mt-0.5 h-5 w-5 shrink-0 text-[#64796d]" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{thirdPatient.name}</p>
                    <p className="mt-1 text-sm text-[#737b76]">Visit started, not submitted</p>
                    <Button kind="quiet" className="mt-2 min-h-9 px-2" onClick={() => onContinueVisit(thirdPatient)}>Continue visit <Icon name="arrowRight" className="h-4 w-4" /></Button>
                  </div>
                </div>
              </Panel>
            )}
          </div>
        </aside>
      </div>
    </PageFrame>
  )
}
