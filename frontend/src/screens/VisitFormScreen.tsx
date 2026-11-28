import { useState } from 'react'
import type { ReactNode } from 'react'
import type { Patient, VisitData } from '../data/demo'
import { AppHeader, Button, Field, Icon, TextAreaField } from '../components/Shared'

const sections = [
  { id: 'details', label: 'Visit details' },
  { id: 'vitals', label: 'Vital signs' },
  { id: 'assessment', label: 'Assessment' },
  { id: 'function', label: 'Function & ADLs' },
  { id: 'statements', label: 'Statements' },
  { id: 'plan', label: 'Interventions & plan' },
] as const

type SectionId = typeof sections[number]['id']
type FormField = keyof VisitData

export function VisitFormScreen({ patient, data, onChange, onBack, onGenerate, onHome, onLogout }: {
  patient: Patient
  data: VisitData
  onChange: (field: FormField, value: string) => void
  onBack: () => void
  onGenerate: () => void
  onHome: () => void
  onLogout: () => void
}) {
  const [activeSection, setActiveSection] = useState<SectionId>('details')
  const [saved, setSaved] = useState(false)
  const activeIndex = sections.findIndex((section) => section.id === activeSection)
  const activeLabel = sections[activeIndex].label

  function update(field: FormField) {
    return (value: string) => {
      setSaved(false)
      onChange(field, value)
    }
  }

  function save() {
    setSaved(true)
  }

  function goNext() {
    const next = sections[activeIndex + 1]
    if (next) setActiveSection(next.id)
  }

  return (
    <div className="min-h-screen bg-[#f5f4ef] text-[#29332e]">
      <AppHeader onHome={onHome} onLogout={onLogout} />
      <div className="border-b border-[#e5e2da] bg-white px-6 py-3 max-[600px]:px-4">
        <div className="mx-auto flex max-w-6xl items-center gap-4">
          <Button kind="quiet" className="-ml-3 shrink-0" onClick={onBack} aria-label="Back to patient"><Icon name="arrowLeft" className="h-5 w-5" /></Button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">Routine visit · {patient.name}</p>
            <p className="truncate text-xs text-[#737b76]">{patient.id} · Allergies: {patient.allergies.length ? patient.allergies.join(', ') : 'Not listed'}</p>
          </div>
          <span className="hidden items-center gap-1.5 text-sm text-[#61776b] sm:inline-flex"><Icon name="check" className="h-4 w-4" />{saved ? 'Draft saved just now' : 'Draft in this session'}</span>
        </div>
      </div>

      <main className="mx-auto grid max-w-6xl gap-6 px-6 py-7 pb-8 md:grid-cols-[230px_minmax(0,1fr)] max-[600px]:px-4 max-[600px]:py-4">
        <aside className="min-w-0">
          <nav aria-label="Visit sections" className="grid gap-1 max-md:flex max-md:overflow-x-auto max-md:pb-2">
            {sections.map((section, index) => {
              const isActive = activeSection === section.id
              return (
                <button key={section.id} type="button" onClick={() => setActiveSection(section.id)} className={`flex min-h-11 shrink-0 items-center gap-3 rounded-lg px-3 text-left text-sm font-medium transition ${isActive ? 'bg-[#e6efea] text-[#285e4d]' : 'text-[#626d66] hover:bg-white'}`}>
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border text-xs ${isActive ? 'border-[#2f6d58] bg-[#2f6d58] text-white' : index < activeIndex ? 'border-[#2f6d58] bg-[#2f6d58] text-white' : 'border-[#d2d0c8] text-[#7b827d]'}`}>
                    {index < activeIndex ? <Icon name="check" className="h-3.5 w-3.5" /> : index + 1}
                  </span>
                  {section.label}
                </button>
              )
            })}
          </nav>
          <p className="mt-4 hidden text-xs leading-5 text-[#858c87] md:block">Required fields will be marked after the clinical team confirms the template.</p>
        </aside>

        <section aria-labelledby="section-heading" className="min-w-0">
          <h1 id="section-heading" className="text-2xl font-semibold tracking-tight text-[#25332d]">{activeLabel}</h1>
          <p className="mb-5 mt-1 text-sm text-[#737b76]">{sectionDescription(activeSection)}</p>

          <div className="grid gap-4">
            {activeSection === 'details' && (
              <Panel title="Visit details">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Patient" value={data.patient} readOnly />
                  <Field label="Nurse" value={data.nurse} readOnly />
                  <Field label="Visit type" value={data.visitType} readOnly />
                  <Field label="Visit date" value={data.visitDate} onChange={update('visitDate')} />
                  <Field label="Time in" value={data.timeIn} onChange={update('timeIn')} />
                  <Field label="Time out" value={data.timeOut} onChange={update('timeOut')} />
                </div>
              </Panel>
            )}

            {activeSection === 'vitals' && (
              <Panel title="Vital signs">
                <p className="mb-4 text-sm text-[#737b76]">Leave a field empty if it wasn’t measured. The sample draft will label it as not recorded.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Blood pressure" value={data.bloodPressure} onChange={update('bloodPressure')} suffix="mmHg" />
                  <Field label="Heart rate" value={data.heartRate} onChange={update('heartRate')} suffix="bpm" />
                  <Field label="Respiratory rate" value={data.respiratoryRate} onChange={update('respiratoryRate')} suffix="/min" />
                  <Field label="Temperature" value={data.temperature} onChange={update('temperature')} suffix="°F" />
                  <Field label="SpO₂" value={data.oxygenSaturation} onChange={update('oxygenSaturation')} suffix="%" />
                  <Field label="Oxygen" value={data.oxygen} onChange={update('oxygen')} />
                  <ChoiceGroup label="Heart rhythm" options={['Regular', 'Irregular']} value={data.heartRhythm} onChange={update('heartRhythm')} />
                  <ChoiceGroup label="Position measured" options={['Sitting', 'Lying', 'Standing']} value={data.position} onChange={update('position')} />
                </div>
              </Panel>
            )}

            {activeSection === 'assessment' && (
              <>
                <Panel title="General">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <ChoiceGroup label="Alertness" options={['Alert', 'Drowsy', 'Lethargic', 'Unresponsive']} value={data.alertness} onChange={update('alertness')} />
                    <Field label="Appearance" value={data.appearance} onChange={update('appearance')} />
                    <Field label="Mobility" value={data.mobility} onChange={update('mobility')} />
                  </div>
                </Panel>
                <Panel title="Pain">
                  <div className="grid gap-4">
                    <ChoiceGroup label="Pain score (0–10)" options={Array.from({ length: 11 }, (_, i) => String(i))} value={data.painScore} onChange={update('painScore')} />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Location" value={data.painLocation} onChange={update('painLocation')} />
                      <Field label="Characteristics" value={data.painCharacteristics} onChange={update('painCharacteristics')} />
                    </div>
                  </div>
                </Panel>
                <Panel title="Body systems">
                  <div className="grid gap-4">
                    <TextAreaField label="Respiratory" rows={2} value={data.respiratory} onChange={update('respiratory')} />
                    <TextAreaField label="Cardiovascular" rows={2} value={data.cardiovascular} onChange={update('cardiovascular')} />
                    <TextAreaField label="Gastrointestinal / nutrition" rows={2} value={data.nutrition} onChange={update('nutrition')} />
                    <TextAreaField label="Skin / wound" rows={2} value={data.skin} onChange={update('skin')} />
                  </div>
                </Panel>
              </>
            )}

            {activeSection === 'function' && (
              <Panel title="Function & ADLs">
                <p className="mb-4 text-sm text-[#737b76]">How much help the patient needs today.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <ChoiceGroup label="Bathing" options={['Independent', 'Assist', 'Dependent']} value={data.bathing} onChange={update('bathing')} />
                  <ChoiceGroup label="Dressing" options={['Independent', 'Assist', 'Dependent']} value={data.dressing} onChange={update('dressing')} />
                  <ChoiceGroup label="Transfers" options={['Independent', 'Assist', 'Dependent']} value={data.transfers} onChange={update('transfers')} />
                  <ChoiceGroup label="Eating" options={['Independent', 'Assist', 'Dependent']} value={data.eating} onChange={update('eating')} />
                  <TextAreaField label="Notes" value={data.adlNotes} onChange={update('adlNotes')} placeholder="Changes since the last visit" rows={3} className="sm:col-span-2" />
                </div>
              </Panel>
            )}

            {activeSection === 'statements' && (
              <Panel title="Statements">
                <p className="mb-4 text-sm text-[#737b76]">Use the patient’s and caregiver’s own words where possible. The sample draft keeps them clearly attributed.</p>
                <div className="grid gap-4">
                  <TextAreaField label="Patient statements" value={data.patientStatements} onChange={update('patientStatements')} rows={4} />
                  <TextAreaField label="Caregiver statements" value={data.caregiverStatements} onChange={update('caregiverStatements')} rows={4} />
                </div>
              </Panel>
            )}

            {activeSection === 'plan' && (
              <Panel title="Interventions & plan">
                <p className="mb-4 text-sm text-[#737b76]">What you did, what you taught, and what happens next.</p>
                <div className="grid gap-4">
                  <TextAreaField label="Interventions performed" value={data.interventions} onChange={update('interventions')} rows={3} />
                  <TextAreaField label="Education / communication" value={data.education} onChange={update('education')} rows={3} />
                  <TextAreaField label="Follow-up and plan" value={data.followUp} onChange={update('followUp')} rows={3} />
                </div>
              </Panel>
            )}
          </div>

          {activeIndex < sections.length - 1 && <div className="mt-5 border-t border-[#e1ded6] pt-4"><Button kind="secondary" onClick={goNext}>Next: {sections[activeIndex + 1].label} <Icon name="arrowRight" className="h-4 w-4" /></Button></div>}
        </section>
      </main>

      <footer className="sticky bottom-0 z-10 border-t border-[#e1ded6] bg-white/95 px-6 py-3 backdrop-blur max-[600px]:px-4">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-end gap-2">
          <Button kind="secondary" onClick={save}><Icon name="check" className="h-4 w-4" />Save draft</Button>
          <Button kind="primary" onClick={onGenerate}><Icon name="sparkles" className="h-4 w-4" />Generate draft note</Button>
        </div>
      </footer>
    </div>
  )
}

function sectionDescription(section: SectionId) {
  const descriptions: Record<SectionId, string> = {
    details: 'Filled in from the patient record and your sign-in.',
    vitals: 'Enter only values recorded during this visit.',
    assessment: 'Record what you observed. Patient-reported details belong in Statements.',
    function: 'How much help the patient needs today.',
    statements: 'Use the patient’s and caregiver’s own words where you can.',
    plan: 'What you did, what you taught, and what happens next.',
  }
  return descriptions[section]
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="rounded-xl border border-[#e1ded6] bg-white p-5 max-[600px]:p-4"><h2 className="mb-4 font-semibold text-[#29332e]">{title}</h2>{children}</section>
}

function ChoiceGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (value: string) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-medium text-[#424b46]">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm transition ${value === option ? 'border-[#7fa395] bg-[#eaf1ed] text-[#285e4d]' : 'border-[#d9d6ce] bg-white text-[#626c66]'}`}>
            <input type="radio" name={label} value={option} checked={value === option} onChange={() => onChange(option)} className="accent-[#185a4f]" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
