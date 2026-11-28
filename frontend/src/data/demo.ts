export type Patient = {
  id: string
  initials: string
  name: string
  age: number
  gender: string
  diagnosis: string
  setting: string
  location: string
  status: 'In review' | 'Up to date' | 'Draft'
  lastVisit: string
  allergies: string[]
  caregiver: string
  history: string
  codeStatus: string
  medicationContext: string
}

export type VisitData = {
  patient: string
  nurse: string
  visitType: string
  visitDate: string
  timeIn: string
  timeOut: string
  bloodPressure: string
  heartRate: string
  respiratoryRate: string
  temperature: string
  oxygenSaturation: string
  oxygen: string
  heartRhythm: string
  position: string
  alertness: string
  appearance: string
  mobility: string
  painScore: string
  painLocation: string
  painCharacteristics: string
  respiratory: string
  cardiovascular: string
  nutrition: string
  skin: string
  bathing: string
  dressing: string
  transfers: string
  eating: string
  adlNotes: string
  patientStatements: string
  caregiverStatements: string
  interventions: string
  education: string
  followUp: string
}

export const demoPatients: Patient[] = [
  {
    id: 'HN-4K7Q',
    initials: 'EV',
    name: 'Eleanor Vance',
    age: 84,
    gender: 'F',
    diagnosis: 'Advanced heart failure',
    setting: 'Home',
    location: 'Pasadena',
    status: 'In review',
    lastVisit: 'Nov 14',
    allergies: ['Penicillin', 'Latex'],
    caregiver: 'Daniel Vance (son)',
    history: 'NYHA class IV heart failure, atrial fibrillation, type 2 diabetes. Admitted to hospice Sep 2, 2026. Goals of care: comfort-focused, remain at home.',
    codeStatus: 'DNR / POLST on file',
    medicationContext: 'Furosemide, metoprolol, lorazepam PRN, oxygen 2 L continuous. Full list held in the pharmacy record.',
  },
  {
    id: 'HN-9T2B',
    initials: 'HM',
    name: 'Harold Mendes',
    age: 77,
    gender: 'M',
    diagnosis: 'COPD, end stage',
    setting: 'Home',
    location: 'Glendale',
    status: 'Up to date',
    lastVisit: 'Nov 17',
    allergies: [],
    caregiver: 'Not included in this demo profile',
    history: 'Synthetic profile details are not included in this screen.',
    codeStatus: 'Not included in this demo profile',
    medicationContext: 'Not included in this demo profile',
  },
  {
    id: 'HN-2M8D',
    initials: 'GW',
    name: 'Grace Whitfield',
    age: 91,
    gender: 'F',
    diagnosis: 'Dementia, advanced',
    setting: 'Facility',
    location: 'Burbank',
    status: 'Draft',
    lastVisit: 'Nov 12',
    allergies: [],
    caregiver: 'Not included in this demo profile',
    history: 'Synthetic profile details are not included in this screen.',
    codeStatus: 'Not included in this demo profile',
    medicationContext: 'Not included in this demo profile',
  },
  {
    id: 'HN-6R3L',
    initials: 'TO',
    name: 'Thomas Okoro',
    age: 68,
    gender: 'M',
    diagnosis: 'Metastatic pancreatic cancer',
    setting: 'Home',
    location: 'Altadena',
    status: 'Up to date',
    lastVisit: 'Nov 16',
    allergies: [],
    caregiver: 'Not included in this demo profile',
    history: 'Synthetic profile details are not included in this screen.',
    codeStatus: 'Not included in this demo profile',
    medicationContext: 'Not included in this demo profile',
  },
  {
    id: 'HN-8C5W',
    initials: 'ML',
    name: 'Margaret Liu',
    age: 88,
    gender: 'F',
    diagnosis: 'End-stage renal disease',
    setting: 'Home',
    location: 'South Pasadena',
    status: 'Up to date',
    lastVisit: 'Nov 10',
    allergies: [],
    caregiver: 'Not included in this demo profile',
    history: 'Synthetic profile details are not included in this screen.',
    codeStatus: 'Not included in this demo profile',
    medicationContext: 'Not included in this demo profile',
  },
]

export function createInitialVisit(patient: Patient): VisitData {
  return {
    patient: `${patient.name} · ${patient.id}`,
    nurse: 'Maria Okafor, RN',
    visitType: 'Routine visit',
    visitDate: 'Nov 18, 2026',
    timeIn: '9:10 AM',
    timeOut: '10:05 AM',
    bloodPressure: '102/64',
    heartRate: '88',
    respiratoryRate: '22',
    temperature: '',
    oxygenSaturation: '91',
    oxygen: '2 L via nasal cannula',
    heartRhythm: 'Irregular',
    position: 'Sitting',
    alertness: 'Alert',
    appearance: 'Resting in recliner, appears fatigued',
    mobility: 'Transfers with 1-person assist',
    painScore: '6',
    painLocation: 'Both lower legs',
    painCharacteristics: 'Aching, constant',
    respiratory: 'Lung sounds diminished at bases with fine crackles. Orthopnea, sleeps upright in recliner.',
    cardiovascular: 'Bilateral lower-extremity edema 2+, increased from Nov 14 visit.',
    nutrition: 'Ate about half of breakfast. Fluid intake reduced.',
    skin: 'Skin on lower legs dry, intact. No breakdown.',
    bathing: 'Dependent',
    dressing: 'Assist',
    transfers: 'Assist',
    eating: 'Assist',
    adlNotes: '',
    patientStatements: '“My breathing is worse when I lie flat. I sleep in the chair now.” Rates pain about a 3 today, aching in both legs.',
    caregiverStatements: 'Son reports she has been sleeping more during the day and drinking less since the weekend.',
    interventions: 'Repositioned with legs elevated. Checked O2 concentrator and tubing. Applied emollient to lower legs.',
    education: 'Taught son signs of respiratory distress and when to call the 24-hour line. Son verbalized understanding.',
    followUp: 'Notify hospice physician of increased edema and orthopnea today. Next routine visit Nov 21.',
  }
}
