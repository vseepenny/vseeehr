import {
  Search,
  Filter,
  AlertTriangle,
  Phone,
  Video,
  FileText,
  Pill,
  Activity,
  Stethoscope,
  User,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';

// Mock patient data for the tracking board
const trackingBoardData = [
  {
    id: 1,
    site: 'NE-12',
    bed: 'C-3',
    triageLevel: 'E',
    lastName: 'SMITH',
    firstName: 'John',
    age: 16,
    sex: 'M',
    chiefComplaint: 'Chest pain, Palpitations',
    rn: 'EC',
    medic: 'MC',
    provider: 'JS',
    bp: '90/120',
    hr: 145,
    rr: 30,
    o2: '98% 2L NC',
    temp: 38.6,
    pewsScore: 4,
    tmStatus: 'IP',
    meds: true,
    labs: true,
    psych: false,
    imaging: false,
    dig: true,
    contact: true,
    alert: 'With dad, plan to transfer by car',
    dis: '1h 45m',
    los: '○'
  },
  {
    id: 2,
    site: 'NE-12',
    bed: '2',
    triageLevel: 'E',
    lastName: 'VU',
    firstName: 'Yolanda (Yoda)',
    age: 42,
    sex: 'M',
    chiefComplaint: 'Inhalation',
    rn: 'AK',
    medic: 'KK',
    provider: 'JS',
    bp: '90/120',
    hr: 113,
    rr: 18,
    o2: '99% 2L NC',
    temp: 38.6,
    pewsScore: null,
    tmStatus: 'IP',
    meds: false,
    labs: false,
    psych: false,
    imaging: false,
    dig: false,
    contact: false,
    alert: null,
    dis: '10d 12h',
    los: '○'
  },
  {
    id: 3,
    site: 'DMAT-1',
    bed: 'WA',
    triageLevel: 'D',
    lastName: 'TRAUMA2',
    firstName: 'Nebraska*',
    age: 34,
    sex: 'F',
    chiefComplaint: 'AMS',
    rn: 'AK',
    medic: 'TC',
    provider: null,
    bp: null,
    hr: 95,
    rr: null,
    o2: null,
    temp: 36.5,
    pewsScore: null,
    tmStatus: 'IP',
    meds: false,
    labs: true,
    psych: true,
    imaging: false,
    dig: false,
    contact: false,
    alert: null,
    dis: '1h 5m',
    los: '○'
  },
  {
    id: 4,
    site: 'Cent Hosp',
    bed: 'WC',
    triageLevel: 'E',
    lastName: '####',
    firstName: '####',
    age: 34,
    sex: 'F',
    chiefComplaint: 'Chest pain, Palpitations',
    rn: 'EC',
    medic: null,
    provider: null,
    bp: '100/120',
    hr: 99,
    rr: 50,
    o2: null,
    temp: 36.5,
    pewsScore: null,
    tmStatus: 'D/C',
    meds: false,
    labs: true,
    psych: false,
    imaging: false,
    dig: false,
    contact: false,
    alert: null,
    dis: '32m',
    los: '○'
  },
  {
    id: 5,
    site: 'DMAT-1',
    bed: 'C-3',
    triageLevel: 'M',
    lastName: 'SMITH',
    firstName: 'Eric',
    age: 50,
    sex: 'F',
    chiefComplaint: 'Trauma',
    rn: 'AK',
    medic: 'MM',
    provider: null,
    bp: '100/120',
    hr: 99,
    rr: 50,
    o2: null,
    temp: 36.5,
    pewsScore: null,
    tmStatus: 'IP',
    meds: true,
    labs: true,
    psych: true,
    imaging: true,
    dig: false,
    contact: true,
    alert: null,
    dis: '3h 50m',
    los: '●'
  },
  {
    id: 6,
    site: 'DMAT-1',
    bed: 'C-3',
    triageLevel: 'M',
    lastName: 'DOE',
    firstName: 'Jane',
    age: 34,
    sex: 'F',
    chiefComplaint: 'Trauma',
    rn: 'AK',
    medic: 'MM',
    provider: null,
    bp: '100/120',
    hr: 99,
    rr: 50,
    o2: null,
    temp: 36.5,
    pewsScore: null,
    tmStatus: 'IP',
    meds: false,
    labs: true,
    psych: false,
    imaging: false,
    dig: false,
    contact: false,
    alert: null,
    dis: '3h 50m',
    los: '○'
  },
  {
    id: 7,
    site: 'NE-12',
    bed: 'C-3',
    triageLevel: 'E',
    lastName: 'SMITH',
    firstName: 'John',
    age: 10,
    sex: 'M',
    chiefComplaint: 'Chest pain, Palpitations',
    rn: 'EC',
    medic: 'MC',
    provider: 'JS',
    bp: '90/120',
    hr: 145,
    rr: 30,
    o2: '98% 2L NC',
    temp: 38.6,
    pewsScore: 4,
    tmStatus: 'IP',
    meds: true,
    labs: true,
    psych: true,
    imaging: true,
    dig: false,
    contact: true,
    alert: 'Patient request to transfer to another site',
    dis: '1h 45m',
    los: '○'
  },
  {
    id: 8,
    site: 'NE-12',
    bed: '2',
    triageLevel: 'E',
    lastName: 'VU',
    firstName: 'Yolanda (Yoda)',
    age: 42,
    sex: 'M',
    chiefComplaint: 'Inhalation',
    rn: 'AK',
    medic: 'KK',
    provider: 'JS',
    bp: '90/120',
    hr: 113,
    rr: 18,
    o2: '99% 2L NC',
    temp: 38.6,
    pewsScore: null,
    tmStatus: 'OTW',
    meds: false,
    labs: false,
    psych: false,
    imaging: false,
    dig: false,
    contact: true,
    alert: null,
    dis: '10d 12h',
    los: '○'
  },
];

// PEWS Score colors
const getPewsColor = (score: number | null) => {
  if (score === null) return 'bg-gray-100 text-gray-600';
  if (score >= 7) return 'bg-red-500 text-white';
  if (score >= 4) return 'bg-orange-500 text-white';
  if (score >= 2) return 'bg-yellow-400 text-gray-800';
  return 'bg-green-500 text-white';
};

// Triage Level colors
const getTriageColor = (level: string) => {
  switch (level) {
    case 'E': return 'bg-red-500 text-white'; // Emergency
    case 'D': return 'bg-orange-500 text-white'; // Delayed/Urgent
    case 'M': return 'bg-yellow-400 text-gray-800'; // Minor
    case 'C': return 'bg-blue-500 text-white'; // Comfort
    default: return 'bg-gray-300 text-gray-700';
  }
};

// TM Status colors
const getTmStatusColor = (status: string) => {
  switch (status) {
    case 'IP': return 'text-purple-600 bg-purple-100';
    case 'D/C': return 'text-red-600 bg-red-100';
    case 'OTW': return 'text-blue-600 bg-blue-100';
    default: return 'text-gray-600 bg-gray-100';
  }
};

export default function DashboardModule() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const totalEntries = 96;
  const entriesPerPage = 25;

  return (
    <div className="p-4 bg-neutral-gray-100 min-h-screen">
      {/* Tracking Board Header */}
      <div className="bg-white rounded-lg shadow-sm mb-4">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-neutral-gray-700">Tracking Board</h1>
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="flex items-center bg-neutral-gray-100 rounded px-3 py-1.5">
                <Search className="w-4 h-4 text-neutral-gray-400" />
                <input
                  type="text"
                  placeholder="Search for patient"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-none text-sm text-neutral-gray-700 ml-2 w-40"
                />
              </div>
              {/* My patients toggle */}
              <label className="flex items-center gap-2 text-sm text-neutral-gray-600">
                <input type="checkbox" className="rounded border-neutral-gray-300" />
                My patients
              </label>
              {/* Filter */}
              <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-neutral-gray-600 bg-neutral-gray-100 rounded hover:bg-neutral-gray-200">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>
          </div>

          {/* Tracking Board Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-neutral-gray-50 border-b border-neutral-gray-200">
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">Site</th>
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">Bed</th>
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">TL</th>
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">Last, First Name</th>
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">Age</th>
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">Sex</th>
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">Chief Complaint</th>
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">RN</th>
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">MEDIC</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500" colSpan={5}>
                    <div className="text-[10px]">Vital Signs</div>
                    <div className="flex justify-center gap-2 text-[9px] text-neutral-gray-400">
                      <span>BP</span>
                      <span>HR</span>
                      <span>RR</span>
                      <span>O2</span>
                      <span>T°C</span>
                    </div>
                  </th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">PEWS</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">Status</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">TM Status</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">
                    <Pill className="w-3 h-3 mx-auto" />
                  </th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">
                    <Activity className="w-3 h-3 mx-auto" />
                  </th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">Psych</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">Imag</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">DIG</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">
                    <Phone className="w-3 h-3 mx-auto" />
                  </th>
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">Alert</th>
                  <th className="px-2 py-2 text-left font-medium text-neutral-gray-500">Comments</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">DIS</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">LOS</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">Signal</th>
                  <th className="px-2 py-2 text-center font-medium text-neutral-gray-500">Action</th>
                </tr>
              </thead>
              <tbody>
                {trackingBoardData.map((patient, index) => (
                  <tr
                    key={patient.id}
                    className={`border-b border-neutral-gray-100 hover:bg-blue-50 ${index % 2 === 0 ? 'bg-white' : 'bg-neutral-gray-50/50'}`}
                  >
                    <td className="px-2 py-2 text-neutral-gray-700">{patient.site}</td>
                    <td className="px-2 py-2 text-neutral-gray-700">{patient.bed}</td>
                    <td className="px-2 py-2">
                      <span className={`inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-bold ${getTriageColor(patient.triageLevel)}`}>
                        {patient.triageLevel}
                      </span>
                    </td>
                    <td className="px-2 py-2">
                      <span className="font-medium text-neutral-gray-700">{patient.lastName}, {patient.firstName}</span>
                    </td>
                    <td className="px-2 py-2 text-neutral-gray-600">{patient.age}</td>
                    <td className="px-2 py-2 text-neutral-gray-600">{patient.sex}</td>
                    <td className="px-2 py-2 text-neutral-gray-600 max-w-[120px] truncate">{patient.chiefComplaint}</td>
                    <td className="px-2 py-2 text-neutral-gray-600">{patient.rn || '-'}</td>
                    <td className="px-2 py-2 text-neutral-gray-600">{patient.medic || '-'}</td>
                    {/* Vital Signs */}
                    <td className="px-1 py-2 text-center text-neutral-gray-600">{patient.bp || '-'}</td>
                    <td className={`px-1 py-2 text-center ${patient.hr && patient.hr > 100 ? 'text-red-600 font-medium' : 'text-neutral-gray-600'}`}>
                      {patient.hr || '-'}
                    </td>
                    <td className={`px-1 py-2 text-center ${patient.rr && patient.rr > 20 ? 'text-orange-600 font-medium' : 'text-neutral-gray-600'}`}>
                      {patient.rr || '-'}
                    </td>
                    <td className="px-1 py-2 text-center text-neutral-gray-600 text-[10px]">{patient.o2 || '-'}</td>
                    <td className={`px-1 py-2 text-center ${patient.temp && patient.temp > 38 ? 'text-red-600 font-medium' : 'text-neutral-gray-600'}`}>
                      {patient.temp || '-'}
                    </td>
                    {/* PEWS Score */}
                    <td className="px-2 py-2 text-center">
                      {patient.pewsScore !== null && (
                        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-bold ${getPewsColor(patient.pewsScore)}`}>
                          {patient.pewsScore}
                        </span>
                      )}
                    </td>
                    {/* Status indicators */}
                    <td className="px-2 py-2 text-center">
                      <div className="flex gap-0.5 justify-center">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                      </div>
                    </td>
                    {/* TM Status */}
                    <td className="px-2 py-2 text-center">
                      <span className={`inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium ${getTmStatusColor(patient.tmStatus)}`}>
                        {patient.tmStatus}
                      </span>
                    </td>
                    {/* Icons */}
                    <td className="px-2 py-2 text-center">
                      {patient.meds && <Pill className="w-3 h-3 mx-auto text-purple-500" />}
                    </td>
                    <td className="px-2 py-2 text-center">
                      {patient.labs && <Activity className="w-3 h-3 mx-auto text-blue-500" />}
                    </td>
                    <td className="px-2 py-2 text-center">
                      {patient.psych && <User className="w-3 h-3 mx-auto text-pink-500" />}
                    </td>
                    <td className="px-2 py-2 text-center">
                      {patient.imaging && <FileText className="w-3 h-3 mx-auto text-green-500" />}
                    </td>
                    <td className="px-2 py-2 text-center">
                      {patient.dig && <Stethoscope className="w-3 h-3 mx-auto text-orange-500" />}
                    </td>
                    <td className="px-2 py-2 text-center">
                      {patient.contact && <Phone className="w-3 h-3 mx-auto text-blue-500" />}
                    </td>
                    {/* Alert */}
                    <td className="px-2 py-2">
                      {patient.alert && (
                        <div className="flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-yellow-500" />
                          <span className="text-[10px] text-neutral-gray-500 max-w-[100px] truncate">{patient.alert}</span>
                        </div>
                      )}
                    </td>
                    {/* Comments */}
                    <td className="px-2 py-2 text-neutral-gray-400">-</td>
                    {/* DIS */}
                    <td className="px-2 py-2 text-center text-neutral-gray-600">{patient.dis}</td>
                    {/* LOS */}
                    <td className="px-2 py-2 text-center">{patient.los}</td>
                    {/* Signal */}
                    <td className="px-2 py-2 text-center">
                      <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                    </td>
                    {/* Action */}
                    <td className="px-2 py-2 text-center">
                      <div className="flex gap-1 justify-center">
                        <button className="p-1 hover:bg-neutral-gray-200 rounded">
                          <FileText className="w-3 h-3 text-neutral-gray-400" />
                        </button>
                        <button className="p-1 hover:bg-neutral-gray-200 rounded">
                          <Video className="w-3 h-3 text-blue-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-gray-200">
            <div className="text-xs text-neutral-gray-500">
              Showing 1 to {Math.min(entriesPerPage, totalEntries)} of {totalEntries} entries
            </div>
            <div className="flex items-center gap-1">
              <button className="px-2 py-1 text-xs text-neutral-gray-400 hover:bg-neutral-gray-100 rounded">
                <ChevronLeft className="w-4 h-4" />
              </button>
              {[1, 2, 3, 4, '...', 9, 10].map((page, i) => (
                <button
                  key={i}
                  className={`px-2.5 py-1 text-xs rounded ${
                    page === currentPage
                      ? 'bg-vsee-primary text-white'
                      : 'text-neutral-gray-600 hover:bg-neutral-gray-100'
                  }`}
                  onClick={() => typeof page === 'number' && setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
              <button className="px-2 py-1 text-xs text-neutral-gray-400 hover:bg-neutral-gray-100 rounded">
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-neutral-gray-500 ml-2">Next</span>
              <span className="text-xs text-neutral-gray-500 ml-2">Show</span>
              <select className="text-xs border border-neutral-gray-200 rounded px-2 py-1 ml-1">
                <option>25</option>
                <option>50</option>
                <option>100</option>
              </select>
              <span className="text-xs text-neutral-gray-500 ml-1">entries</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
