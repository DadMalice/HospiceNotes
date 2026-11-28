import { useMemo, useState } from 'react'
import type { Patient, VisitData } from '../data/demo'
import { Button, Icon, PageFrame, Panel, TextAreaField } from '../components/Shared'

export type NoteSection = { title: string; content: string }

export function DraftReviewScreen({ patient, data, onBack, onSigned, onHome, onLogout }: {
  patient: Patient
  data: VisitData
  onBack: () => void
  onSigned: (sections: NoteSection[]) => void
  onHome: () => void
  onLogout: () => void
}) {
  const [tab, setTab] = useState<'draft' | 'source'>('draft')
  const [checked, setChecked] = useState<string[]>([])
  const [signOpen, setSignOpen] = useState(false)
  const [hasConfirmed, setHasConfirmed] = useState(false)
  const [editing, setEditing] = useState<string | null>(null)
  const [noteSections, setNoteSections] = useState(() => createNoteSections(patient, data))
  const issues = useMemo(() => createIssues(data), [data])
  const allIssuesChecked = issues.every((issue) => checked.includes(issue.id))

  function toggleIssue(issueId: string) {
    setChecked((current) => current.includes(issueId)
      ? current.filter((id) => id !== issueId)
      : [...current, issueId])
  }

  function updateSection(title: string, content: string) {
    setNoteSections((current) => current.map((section) => section.title === title ? { ...section, content } : section))
  }

  function refreshPreview() {
    setNoteSections(createNoteSections(patient, data))
    setChecked([])
    setEditing(null)
  }

  return (
    <PageFrame onHome={onHome} onLogout={onLogout} className="!max-w-5xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Button kind="quiet" className="-ml-3 shrink-0" onClick={onBack} aria-label="Back to visit form"><Icon name="arrowLeft" className="h-5 w-5" /></Button>
          <div>
            <h1 className="font-semibold text-[#29332e]">Review note · {patient.name}</h1>
            <p className="mt-1 text-sm text-[#737b76]">{data.visitType} · {data.visitDate} · {data.timeIn}–{data.timeOut}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button kind="secondary" onClick={refreshPreview}><Icon name="sparkles" className="h-4 w-4" />Regenerate sample</Button>
          <Button kind="primary" disabled={!allIssuesChecked} onClick={() => setSignOpen(true)}><Icon name="edit" className="h-4 w-4" />Review & sign</Button>
        </div>
      </div>

      <div className="mb-3 rounded-lg border border-[#e7d4a9] bg-[#fbf3df] px-4 py-3 text-sm text-[#765b24]">
        Demo preview only · No AI service is connected and this does not create a clinical record.
      </div>

      <div role="tablist" aria-label="Note review tabs" className="mb-3 grid grid-cols-2 rounded-xl border border-[#e1ded6] bg-[#efeee9] p-1">
        <button type="button" role="tab" aria-selected={tab === 'draft'} onClick={() => setTab('draft')} className={`min-h-10 rounded-lg text-sm font-semibold ${tab === 'draft' ? 'bg-white text-[#29332e] shadow-sm' : 'text-[#737b76]'}`}>AI draft</button>
        <button type="button" role="tab" aria-selected={tab === 'source'} onClick={() => setTab('source')} className={`min-h-10 rounded-lg text-sm font-semibold ${tab === 'source' ? 'bg-white text-[#29332e] shadow-sm' : 'text-[#737b76]'}`}>What you entered</button>
      </div>

      {tab === 'draft' ? (
        <Panel className="overflow-hidden border-[#e7d4a9]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ead9b5] bg-[#fcf4e3] px-5 py-3">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <Icon name="sparkles" className="h-4 w-4 text-[#987232]" />
              <h2 className="font-semibold text-[#69501e]">AI-generated draft</h2>
              <span className="text-xs text-[#8b7955]">Sample · Version 1 · Not signed</span>
            </div>
            <span className="text-xs text-[#8b7955]">Edits stay in this session only</span>
          </div>

          {issues.length > 0 && (
            <div className="border-b border-[#e8e4da] px-5 py-4">
              <h3 className="mb-3 text-sm font-semibold text-[#29332e]">{issues.length} item{issues.length === 1 ? '' : 's'} need your attention</h3>
              <ul className="grid gap-2">
                {issues.map((issue) => {
                  const isChecked = checked.includes(issue.id)
                  return (
                    <li key={issue.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#f5f4ef] px-3 py-3">
                      <p className="flex min-w-0 flex-1 items-start gap-2 text-sm leading-5 text-[#59635d]">
                        <Icon name={issue.id === 'pain' ? 'warning' : 'calendar'} className={`mt-0.5 h-4 w-4 shrink-0 ${issue.id === 'pain' ? 'text-[#a24e3d]' : 'text-[#718176]'}`} />
                        {issue.message}
                      </p>
                      <button type="button" onClick={() => toggleIssue(issue.id)} className="min-h-10 rounded-md px-2 text-sm font-semibold text-[#315f50] hover:bg-white focus-visible:outline-2 focus-visible:outline-[#185a4f]">
                        {isChecked ? 'Checked' : 'Mark checked'}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          <div className="divide-y divide-[#e9e6df] px-5">
            {noteSections.map((section) => (
              <article key={section.title} className="py-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-[#29332e]">{section.title}</h3>
                  <button type="button" onClick={() => setEditing(editing === section.title ? null : section.title)} className="inline-flex min-h-9 items-center gap-1.5 rounded px-2 text-sm text-[#477163] hover:bg-[#eff3f0]">
                    <Icon name="edit" className="h-4 w-4" />{editing === section.title ? 'Done' : 'Edit'}
                  </button>
                </div>
                {editing === section.title
                  ? <TextAreaField label={`Edit ${section.title}`} value={section.content} onChange={(value) => updateSection(section.title, value)} rows={4} />
                  : <p className="whitespace-pre-line font-serif text-[17px] leading-7 text-[#3d4640]">{section.content}</p>}
              </article>
            ))}
          </div>
          <p className="border-t border-[#e9e6df] px-5 py-3 text-xs text-[#858c87]">Prompt and model version metadata are examples only in this prototype.</p>
        </Panel>
      ) : (
        <SourceSummary patient={patient} data={data} />
      )}

      {signOpen && (
        <div className="fixed inset-0 z-30 grid place-items-center overflow-y-auto bg-[#18231f]/45 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSignOpen(false) }}>
          <section role="dialog" aria-modal="true" aria-labelledby="sign-heading" className="w-full max-w-lg rounded-xl border border-[#e1ded6] bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <h2 id="sign-heading" className="text-xl font-semibold text-[#29332e]">Sign this note</h2>
              <button type="button" aria-label="Close" onClick={() => setSignOpen(false)} className="grid h-10 w-10 place-items-center rounded-lg text-[#68716b] hover:bg-[#f1f0eb]"><Icon name="close" /></button>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#68716b]">Once signed in a real system, a note may become part of the patient record. That workflow is not connected in this demo.</p>
            <p className="mt-4 rounded-lg border border-[#e7d4a9] bg-[#fbf3df] p-3 text-sm text-[#765b24]">Prototype action only. This does not create an electronic signature or finalize a clinical record.</p>
            {!allIssuesChecked && <p className="mt-3 flex items-center gap-2 text-sm text-[#8a5c28]"><Icon name="warning" className="h-4 w-4" />Review all flagged items before continuing.</p>}
            <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-lg border border-[#e1ded6] p-3 text-sm leading-5 text-[#46534b]">
              <input type="checkbox" checked={hasConfirmed} onChange={(event) => setHasConfirmed(event.target.checked)} className="mt-1 h-4 w-4 accent-[#185a4f]" />
              <span>I reviewed this sample note against the demo visit entries.</span>
            </label>
            <p className="mt-4 text-sm text-[#68716b]">Signing as <strong className="font-semibold text-[#29332e]">Maria Okafor, RN (demo)</strong></p>
            <div className="mt-5 flex justify-end gap-2">
              <Button kind="secondary" onClick={() => setSignOpen(false)}>Keep reviewing</Button>
              <Button kind="primary" disabled={!hasConfirmed || !allIssuesChecked} onClick={() => { setSignOpen(false); onSigned(noteSections) }}>Sign note</Button>
            </div>
          </section>
        </div>
      )}
    </PageFrame>
  )
}

function createIssues(data: VisitData) {
  const reportedPain = data.patientStatements.match(/pain.*?(\d{1,2})/i)?.[1]
  const painMismatch = data.painScore && reportedPain && Number(data.painScore) !== Number(reportedPain)
  return [
    ...(painMismatch ? [{
      id: 'pain',
      message: `Pain score differs in this example: assessment is ${data.painScore}/10, while the patient statement reports about ${reportedPain}/10. Confirm the source information; this preview does not resolve the discrepancy.`,
    }] : []),
    ...(!data.temperature.trim() ? [{
      id: 'temperature',
      message: 'Temperature was not entered; the preview marks it as not recorded.',
    }] : []),
  ]
}

function createNoteSections(patient: Patient, data: VisitData): NoteSection[] {
  const recorded = (value: string) => value.trim() || 'Not recorded'
  const summary = `${data.visitType} at ${patient.setting.toLowerCase()} on ${data.visitDate}, ${data.timeIn}–${data.timeOut}. The source and sample content are synthetic.`
  const assessment = `Nurse-observed: ${recorded(data.appearance)}. BP ${recorded(data.bloodPressure)} mmHg, HR ${recorded(data.heartRate)} bpm, RR ${recorded(data.respiratoryRate)}/min, SpO₂ ${recorded(data.oxygenSaturation)}% on ${recorded(data.oxygen)}. Temperature ${recorded(data.temperature)}. ${recorded(data.respiratory)} ${recorded(data.cardiovascular)}`
  const statements = `Patient-reported: ${recorded(data.patientStatements)} Caregiver-reported: ${recorded(data.caregiverStatements)}`
  return [
    { title: 'Visit summary', content: summary },
    { title: 'Assessment / observations', content: assessment },
    { title: 'Patient and caregiver statements', content: statements },
    { title: 'Interventions', content: recorded(data.interventions) },
    { title: 'Follow-up / plan documented by nurse', content: `${recorded(data.education)} ${recorded(data.followUp)}` },
  ]
}

function SourceSummary({ patient, data }: { patient: Patient; data: VisitData }) {
  const groups = [
    { title: 'Visit details', items: [['Patient', `${patient.name} · ${patient.id}`], ['Nurse', data.nurse], ['Visit type', data.visitType], ['Visit date', data.visitDate], ['Time in', data.timeIn], ['Time out', data.timeOut]] },
    { title: 'Vital signs', items: [['Blood pressure', data.bloodPressure ? `${data.bloodPressure} mmHg` : 'Not recorded'], ['Heart rate', data.heartRate ? `${data.heartRate} bpm` : 'Not recorded'], ['Respiratory rate', data.respiratoryRate ? `${data.respiratoryRate} /min` : 'Not recorded'], ['Temperature', data.temperature ? `${data.temperature} °F` : 'Not recorded'], ['SpO₂', data.oxygenSaturation ? `${data.oxygenSaturation}%` : 'Not recorded'], ['Oxygen', data.oxygen || 'Not recorded']] },
    { title: 'Assessment', items: [['Appearance', data.appearance], ['Mobility', data.mobility], ['Pain score', data.painScore ? `${data.painScore}/10` : 'Not recorded'], ['Pain location', data.painLocation], ['Respiratory', data.respiratory], ['Cardiovascular', data.cardiovascular]] },
    { title: 'Statements and plan', items: [['Patient statements', data.patientStatements], ['Caregiver statements', data.caregiverStatements], ['Interventions', data.interventions], ['Education', data.education], ['Follow-up', data.followUp]] },
  ]

  return (
    <div className="grid gap-4">
      {groups.map((group) => (
        <Panel key={group.title} className="p-5">
          <h2 className="mb-4 font-semibold text-[#29332e]">{group.title}</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            {group.items.map(([label, value]) => <div key={label} className="min-w-0"><dt className="text-xs font-medium text-[#7b827d]">{label}</dt><dd className="mt-1 break-words text-sm leading-5 text-[#46534b]">{value || 'Not recorded'}</dd></div>)}
          </dl>
        </Panel>
      ))}
    </div>
  )
}
