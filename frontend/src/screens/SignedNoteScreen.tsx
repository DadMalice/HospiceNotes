import type { Patient } from '../data/demo'
import type { NoteSection } from './DraftReviewScreen'
import { Button, Icon, PageFrame, Panel, StatusBadge } from '../components/Shared'

export function SignedNoteScreen({ patient, sections, onHome, onBack, onLogout }: {
  patient: Patient
  sections: NoteSection[]
  onHome: () => void
  onBack: () => void
  onLogout: () => void
}) {
  return (
    <PageFrame onHome={onHome} onLogout={onLogout} className="!max-w-5xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Button kind="quiet" className="-ml-3 shrink-0" onClick={onBack} aria-label="Back to draft"><Icon name="arrowLeft" className="h-5 w-5" /></Button>
          <div>
            <h1 className="text-xl font-semibold text-[#29332e]">Signed note · {patient.name}</h1>
            <p className="mt-1 text-sm text-[#737b76]">Routine visit · Nov 18, 2026</p>
          </div>
        </div>
        <StatusBadge>Demo signed</StatusBadge>
      </div>

      <div className="mb-4 rounded-lg border border-[#bad6c5] bg-[#eaf3ed] px-4 py-3 text-sm text-[#315f47]">
        Prototype sign-off recorded in this browser session only. It is not an electronic signature or clinical record.
      </div>

      <Panel className="overflow-hidden">
        <div className="border-b border-[#e9e6df] bg-[#fbfaf7] px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#718078]">Hospice nursing visit note · Demo</p>
          <h2 className="mt-1 text-lg font-semibold text-[#29332e]">{patient.name}</h2>
          <p className="mt-1 text-sm text-[#737b76]">{patient.id} · Nov 18, 2026 · Maria Okafor, RN (demo)</p>
        </div>
        <div className="divide-y divide-[#e9e6df] px-5">
          {sections.map((section) => (
            <section key={section.title} className="py-4">
              <h3 className="mb-2 font-semibold text-[#29332e]">{section.title}</h3>
              <p className="whitespace-pre-line font-serif text-[17px] leading-7 text-[#3d4640]">{section.content}</p>
            </section>
          ))}
        </div>
        <div className="border-t border-[#e9e6df] bg-[#fbfaf7] px-5 py-4 text-sm text-[#68716b]">
          <p className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-[#347255]" />Signed by Maria Okafor, RN (demo)</p>
          <p className="mt-1 pl-6 text-xs">Nov 18, 2026 · This is a simulated state; no record was saved.</p>
        </div>
      </Panel>

      <div className="mt-5 flex justify-end"><Button kind="primary" onClick={onHome}>Return to dashboard</Button></div>
    </PageFrame>
  )
}
