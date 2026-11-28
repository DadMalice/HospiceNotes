import { useState } from 'react'
import { DraftReviewScreen } from './screens/DraftReviewScreen'
import { DashboardScreen } from './screens/DashboardScreen'
import { LoginScreen } from './screens/LoginScreen'
import { PatientProfileScreen } from './screens/PatientProfileScreen'
import { SignedNoteScreen } from './screens/SignedNoteScreen'
import { VisitFormScreen } from './screens/VisitFormScreen'
import { createInitialVisit, demoPatients } from './data/demo'
import type { Patient, VisitData } from './data/demo'
import type { NoteSection } from './screens/DraftReviewScreen'

type Screen = 'login' | 'dashboard' | 'patient' | 'visit' | 'draft' | 'signed'

export default function App() {
  const [screen, setScreen] = useState<Screen>('login')
  const [selectedPatient, setSelectedPatient] = useState<Patient>(demoPatients[0])
  const [visitData, setVisitData] = useState<VisitData>(() => createInitialVisit(demoPatients[0]))
  const [signedSections, setSignedSections] = useState<NoteSection[]>([])

  function startVisit(patient: Patient) {
    setSelectedPatient(patient)
    setVisitData(createInitialVisit(patient))
    setScreen('visit')
  }

  function openReview(patient: Patient) {
    setSelectedPatient(patient)
    setVisitData(createInitialVisit(patient))
    setScreen('draft')
  }

  function updateVisit(field: keyof VisitData, value: string) {
    setVisitData((current) => ({ ...current, [field]: value }))
  }

  function logout() {
    setSelectedPatient(demoPatients[0])
    setVisitData(createInitialVisit(demoPatients[0]))
    setSignedSections([])
    setScreen('login')
  }

  if (screen === 'login') return <LoginScreen onContinue={() => setScreen('dashboard')} />

  if (screen === 'dashboard') {
    return (
      <DashboardScreen
        patients={demoPatients}
        onHome={() => setScreen('dashboard')}
        onLogout={logout}
        onSelectPatient={(patient) => { setSelectedPatient(patient); setScreen('patient') }}
        onOpenReview={openReview}
        onContinueVisit={startVisit}
      />
    )
  }

  if (screen === 'patient') {
    return (
      <PatientProfileScreen
        patient={selectedPatient}
        onHome={() => setScreen('dashboard')}
        onLogout={logout}
        onBack={() => setScreen('dashboard')}
        onStartVisit={() => startVisit(selectedPatient)}
        onOpenNote={() => openReview(selectedPatient)}
      />
    )
  }

  if (screen === 'visit') {
    return (
      <VisitFormScreen
        patient={selectedPatient}
        data={visitData}
        onChange={updateVisit}
        onBack={() => setScreen('patient')}
        onGenerate={() => setScreen('draft')}
        onHome={() => setScreen('dashboard')}
        onLogout={logout}
      />
    )
  }

  if (screen === 'draft') {
    return (
      <DraftReviewScreen
        patient={selectedPatient}
        data={visitData}
        onBack={() => setScreen('visit')}
        onSigned={(sections) => { setSignedSections(sections); setScreen('signed') }}
        onHome={() => setScreen('dashboard')}
        onLogout={logout}
      />
    )
  }

  return (
    <SignedNoteScreen
      patient={selectedPatient}
      sections={signedSections}
      onHome={() => setScreen('dashboard')}
      onLogout={logout}
      onBack={() => setScreen('draft')}
    />
  )
}
