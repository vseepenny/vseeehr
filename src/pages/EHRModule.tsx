import { useState } from 'react';
import {
  User,
  AlertTriangle,
  FileText,
  Activity,
  Pill,
  Calendar,
  ClipboardList,
  Share2,
  Shield,
  Clock,
  Phone,
  Video,
  Plus,
  ChevronRight,
  Heart,
  Thermometer,
  Droplets,
  Wind,
  TrendingUp,
  Edit3,
  MoreHorizontal,
} from 'lucide-react';
import type { Patient } from '../types';

// Mock patient data
const mockPatient: Patient = {
  id: '1',
  aNumber: 'A# 098-765-432',
  firstName: 'John',
  lastName: 'Doe',
  dateOfBirth: '1985-03-15',
  gender: 'M',
  housingUnit: 'Unit 4A',
  bedAssignment: 'Bed 12',
  custodyLevel: 'Medium',
  facilityName: 'Adelanto IPC',
  admissionDate: '2024-01-15',
  allergies: ['Penicillin', 'Sulfa drugs'],
  activeProblems: ['Hypertension', 'Type 2 Diabetes', 'Anxiety Disorder'],
  medications: [
    {
      id: '1',
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'BID',
      route: 'PO',
      startDate: '2024-01-16',
      prescriber: 'Dr. Smith',
      isControlled: false,
      kop: true,
      dot: false,
    },
    {
      id: '2',
      name: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Daily',
      route: 'PO',
      startDate: '2024-01-16',
      prescriber: 'Dr. Smith',
      isControlled: false,
      kop: true,
      dot: false,
    },
    {
      id: '3',
      name: 'Sertraline',
      dosage: '50mg',
      frequency: 'Daily',
      route: 'PO',
      startDate: '2024-01-20',
      prescriber: 'Dr. Chen',
      isControlled: false,
      kop: true,
      dot: false,
    },
  ],
  medicalHold: false,
  transferClearance: true,
};

// Mock vitals data
const vitalsData = {
  bloodPressure: { value: '128/82', unit: 'mmHg', status: 'normal', timestamp: '08:30 AM' },
  heartRate: { value: '72', unit: 'bpm', status: 'normal', timestamp: '08:30 AM' },
  temperature: { value: '98.6', unit: '°F', status: 'normal', timestamp: '08:30 AM' },
  respiratoryRate: { value: '16', unit: '/min', status: 'normal', timestamp: '08:30 AM' },
  oxygenSaturation: { value: '98', unit: '%', status: 'normal', timestamp: '08:30 AM' },
  weight: { value: '180', unit: 'lbs', status: 'stable', timestamp: '08:30 AM' },
};

// Mock orders
const pendingOrders = [
  { id: 'ORD-001', type: 'Lab', name: 'CBC w/ Differential', status: 'pending', orderedBy: 'Dr. Smith', orderedDate: '01/17/2024' },
  { id: 'ORD-002', type: 'Lab', name: 'HbA1c', status: 'pending', orderedBy: 'Dr. Smith', orderedDate: '01/17/2024' },
  { id: 'ORD-003', type: 'Imaging', name: 'Chest X-Ray', status: 'scheduled', orderedBy: 'Dr. Chen', orderedDate: '01/16/2024' },
];

// Mock recent visits
const recentVisits = [
  { date: '01/17/2024', type: 'Sick Call', provider: 'NP Johnson', chief: 'Headache, fatigue' },
  { date: '01/15/2024', type: 'Intake Exam', provider: 'Dr. Smith', chief: 'New admission physical' },
];

export default function EHRModule() {
  const [activeTab, setActiveTab] = useState('summary');

  const tabs = [
    { id: 'summary', label: 'Summary' },
    { id: 'encounters', label: 'Encounters' },
    { id: 'medications', label: 'Medications' },
    { id: 'orders', label: 'Orders' },
    { id: 'labs', label: 'Labs' },
    { id: 'documents', label: 'Documents' },
    { id: 'history', label: 'History' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return 'text-green-600';
      case 'elevated':
        return 'text-yellow-600';
      case 'high':
        return 'text-red-600';
      default:
        return 'text-neutral-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-neutral-gray-100">
      {/* Patient Header Banner */}
      <div className="bg-white border-b border-neutral-gray-200">
        <div className="max-w-[1920px] mx-auto px-4 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Patient Photo & Basic Info */}
            <div className="flex items-center gap-4 flex-1">
              <div className="w-16 h-16 bg-vsee-primary rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-xl font-bold text-neutral-gray-800">
                    {mockPatient.lastName}, {mockPatient.firstName}
                  </h1>
                  <span className="px-2 py-0.5 bg-orange-100 text-orange-800 rounded text-xs font-medium">
                    {mockPatient.custodyLevel} Custody
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-gray-600">
                  <span className="font-mono text-vsee-primary font-medium">{mockPatient.aNumber}</span>
                  <span>DOB: {new Date(mockPatient.dateOfBirth).toLocaleDateString()}</span>
                  <span>{mockPatient.gender === 'M' ? 'Male' : 'Female'}, 38y</span>
                  <span>{mockPatient.housingUnit} • {mockPatient.bedAssignment}</span>
                </div>
              </div>
            </div>

            {/* Quick Status Indicators */}
            <div className="flex items-center gap-3">
              <div className={`px-3 py-2 rounded-lg ${mockPatient.medicalHold ? 'bg-red-100' : 'bg-green-100'}`}>
                <div className="text-xs text-neutral-gray-500">Medical Hold</div>
                <div className={`font-semibold text-sm ${mockPatient.medicalHold ? 'text-red-700' : 'text-green-700'}`}>
                  {mockPatient.medicalHold ? 'Yes' : 'None'}
                </div>
              </div>
              <div className={`px-3 py-2 rounded-lg ${mockPatient.transferClearance ? 'bg-green-100' : 'bg-yellow-100'}`}>
                <div className="text-xs text-neutral-gray-500">Transfer</div>
                <div className={`font-semibold text-sm ${mockPatient.transferClearance ? 'text-green-700' : 'text-yellow-700'}`}>
                  {mockPatient.transferClearance ? 'Cleared' : 'Pending'}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors">
                <Video className="w-4 h-4" />
                Start Telemedicine
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-vsee-primary hover:bg-vsee-primary-dark text-white rounded-lg text-sm font-medium transition-colors">
                <Plus className="w-4 h-4" />
                New Order
              </button>
              <button className="p-2 border border-neutral-gray-300 rounded-lg hover:bg-neutral-gray-50">
                <Phone className="w-5 h-5 text-neutral-gray-600" />
              </button>
              <button className="p-2 border border-neutral-gray-300 rounded-lg hover:bg-neutral-gray-50">
                <MoreHorizontal className="w-5 h-5 text-neutral-gray-600" />
              </button>
            </div>
          </div>

          {/* Interoperability & Tabs */}
          <div className="mt-4 flex items-center justify-between border-t border-neutral-gray-200 pt-4">
            <div className="flex items-center gap-4 overflow-x-auto">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-vsee-primary text-vsee-primary'
                      : 'border-transparent text-neutral-gray-600 hover:text-neutral-gray-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-xs text-neutral-gray-500">Interop:</span>
              <span className="px-2 py-0.5 bg-purple-100 text-purple-800 rounded text-xs font-medium">HL7</span>
              <span className="px-2 py-0.5 bg-orange-100 text-orange-800 rounded text-xs font-medium">FHIR</span>
              <span className="px-2 py-0.5 bg-green-100 text-green-800 rounded text-xs font-medium">C-CDA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1920px] mx-auto px-4 py-4">
        <div className="flex gap-4">
          {/* Main Content Area */}
          <div className="flex-1 space-y-4">
            {/* Vitals Section */}
            <div className="bg-white rounded-lg shadow-card overflow-hidden">
              <div className="px-4 py-3 bg-neutral-gray-50 border-b border-neutral-gray-200 flex items-center justify-between">
                <h2 className="font-semibold text-neutral-gray-800 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-vsee-primary" />
                  Vital Signs
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-neutral-gray-500">Last recorded: Today, 8:30 AM</span>
                  <button className="flex items-center gap-1 px-3 py-1 bg-vsee-primary text-white rounded text-sm hover:bg-vsee-primary-dark transition-colors">
                    <Plus className="w-3 h-3" />
                    New Vitals
                  </button>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div className="bg-neutral-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Heart className="w-4 h-4 text-red-500" />
                      <span className="text-xs text-neutral-gray-500">Blood Pressure</span>
                    </div>
                    <div className={`text-xl font-bold ${getStatusColor(vitalsData.bloodPressure.status)}`}>
                      {vitalsData.bloodPressure.value}
                    </div>
                    <div className="text-xs text-neutral-gray-500">{vitalsData.bloodPressure.unit}</div>
                  </div>

                  <div className="bg-neutral-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Activity className="w-4 h-4 text-pink-500" />
                      <span className="text-xs text-neutral-gray-500">Heart Rate</span>
                    </div>
                    <div className={`text-xl font-bold ${getStatusColor(vitalsData.heartRate.status)}`}>
                      {vitalsData.heartRate.value}
                    </div>
                    <div className="text-xs text-neutral-gray-500">{vitalsData.heartRate.unit}</div>
                  </div>

                  <div className="bg-neutral-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Thermometer className="w-4 h-4 text-orange-500" />
                      <span className="text-xs text-neutral-gray-500">Temperature</span>
                    </div>
                    <div className={`text-xl font-bold ${getStatusColor(vitalsData.temperature.status)}`}>
                      {vitalsData.temperature.value}
                    </div>
                    <div className="text-xs text-neutral-gray-500">{vitalsData.temperature.unit}</div>
                  </div>

                  <div className="bg-neutral-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Wind className="w-4 h-4 text-cyan-500" />
                      <span className="text-xs text-neutral-gray-500">Resp. Rate</span>
                    </div>
                    <div className={`text-xl font-bold ${getStatusColor(vitalsData.respiratoryRate.status)}`}>
                      {vitalsData.respiratoryRate.value}
                    </div>
                    <div className="text-xs text-neutral-gray-500">{vitalsData.respiratoryRate.unit}</div>
                  </div>

                  <div className="bg-neutral-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span className="text-xs text-neutral-gray-500">SpO2</span>
                    </div>
                    <div className={`text-xl font-bold ${getStatusColor(vitalsData.oxygenSaturation.status)}`}>
                      {vitalsData.oxygenSaturation.value}
                    </div>
                    <div className="text-xs text-neutral-gray-500">{vitalsData.oxygenSaturation.unit}</div>
                  </div>

                  <div className="bg-neutral-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="text-xs text-neutral-gray-500">Weight</span>
                    </div>
                    <div className={`text-xl font-bold ${getStatusColor(vitalsData.weight.status)}`}>
                      {vitalsData.weight.value}
                    </div>
                    <div className="text-xs text-neutral-gray-500">{vitalsData.weight.unit}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Active Problems */}
              <div className="bg-white rounded-lg shadow-card overflow-hidden">
                <div className="px-4 py-3 bg-neutral-gray-50 border-b border-neutral-gray-200 flex items-center justify-between">
                  <h2 className="font-semibold text-neutral-gray-800 flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-vsee-primary" />
                    Active Problems
                  </h2>
                  <button className="text-sm text-vsee-primary hover:underline">View All</button>
                </div>
                <div className="divide-y divide-neutral-gray-200">
                  {mockPatient.activeProblems.map((problem, index) => (
                    <div key={index} className="px-4 py-3 flex items-center justify-between hover:bg-neutral-gray-50">
                      <div>
                        <span className="text-sm font-medium text-neutral-gray-800">{problem}</span>
                        <span className="ml-2 text-xs text-neutral-gray-500">ICD-10: XXX.XX</span>
                      </div>
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs font-medium">Active</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pending Orders */}
              <div className="bg-white rounded-lg shadow-card overflow-hidden">
                <div className="px-4 py-3 bg-neutral-gray-50 border-b border-neutral-gray-200 flex items-center justify-between">
                  <h2 className="font-semibold text-neutral-gray-800 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-vsee-primary" />
                    Pending Orders
                  </h2>
                  <button className="text-sm text-vsee-primary hover:underline">View All</button>
                </div>
                <div className="divide-y divide-neutral-gray-200">
                  {pendingOrders.map((order) => (
                    <div key={order.id} className="px-4 py-3 flex items-center justify-between hover:bg-neutral-gray-50">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                            order.type === 'Lab' ? 'bg-purple-100 text-purple-800' : 'bg-cyan-100 text-cyan-800'
                          }`}>
                            {order.type}
                          </span>
                          <span className="text-sm font-medium text-neutral-gray-800">{order.name}</span>
                        </div>
                        <div className="text-xs text-neutral-gray-500 mt-0.5">{order.orderedBy} • {order.orderedDate}</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {order.status === 'pending' ? 'Pending' : 'Scheduled'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Current Medications */}
            <div className="bg-white rounded-lg shadow-card overflow-hidden">
              <div className="px-4 py-3 bg-neutral-gray-50 border-b border-neutral-gray-200 flex items-center justify-between">
                <h2 className="font-semibold text-neutral-gray-800 flex items-center gap-2">
                  <Pill className="w-5 h-5 text-module-pharmacy" />
                  Current Medications
                </h2>
                <div className="flex items-center gap-2">
                  <button className="text-sm text-vsee-primary hover:underline">View All</button>
                  <button className="flex items-center gap-1 px-3 py-1 bg-vsee-primary text-white rounded text-sm hover:bg-vsee-primary-dark transition-colors">
                    <Plus className="w-3 h-3" />
                    New Rx
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-neutral-gray-100 border-b border-neutral-gray-200">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-neutral-gray-600 uppercase">Medication</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-neutral-gray-600 uppercase">Dosage</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-neutral-gray-600 uppercase">Frequency</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-neutral-gray-600 uppercase">Route</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-neutral-gray-600 uppercase">Prescriber</th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-neutral-gray-600 uppercase">Type</th>
                      <th className="px-4 py-2 text-center text-xs font-semibold text-neutral-gray-600 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-gray-200">
                    {mockPatient.medications.map((med) => (
                      <tr key={med.id} className="hover:bg-neutral-gray-50">
                        <td className="px-4 py-3 text-sm font-medium text-neutral-gray-800">{med.name}</td>
                        <td className="px-4 py-3 text-sm text-neutral-gray-600">{med.dosage}</td>
                        <td className="px-4 py-3 text-sm text-neutral-gray-600">{med.frequency}</td>
                        <td className="px-4 py-3 text-sm text-neutral-gray-600">{med.route}</td>
                        <td className="px-4 py-3 text-sm text-neutral-gray-600">{med.prescriber}</td>
                        <td className="px-4 py-3">
                          {med.kop && <span className="px-2 py-0.5 bg-green-100 text-green-800 rounded text-xs font-medium mr-1">KOP</span>}
                          {med.dot && <span className="px-2 py-0.5 bg-orange-100 text-orange-800 rounded text-xs font-medium mr-1">DOT</span>}
                          {med.isControlled && <span className="px-2 py-0.5 bg-red-100 text-red-800 rounded text-xs font-medium">Ctrl</span>}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button className="p-1 hover:bg-neutral-gray-100 rounded">
                            <Edit3 className="w-4 h-4 text-neutral-gray-500" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 flex-shrink-0 space-y-4">
            {/* Allergies Alert */}
            <div className="bg-red-50 border border-red-200 rounded-lg overflow-hidden">
              <div className="px-4 py-3 bg-red-100 border-b border-red-200 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h2 className="font-semibold text-red-800">Allergies</h2>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-2">
                  {mockPatient.allergies.map((allergy, index) => (
                    <span key={index} className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                      {allergy}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Visits */}
            <div className="bg-white rounded-lg shadow-card overflow-hidden">
              <div className="px-4 py-3 bg-neutral-gray-50 border-b border-neutral-gray-200 flex items-center justify-between">
                <h2 className="font-semibold text-neutral-gray-800 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-vsee-primary" />
                  Recent Visits
                </h2>
              </div>
              <div className="divide-y divide-neutral-gray-200">
                {recentVisits.map((visit, index) => (
                  <div key={index} className="px-4 py-3 hover:bg-neutral-gray-50 cursor-pointer">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-neutral-gray-800">{visit.type}</span>
                      <span className="text-xs text-neutral-gray-500">{visit.date}</span>
                    </div>
                    <div className="text-xs text-neutral-gray-500">{visit.provider}</div>
                    <div className="text-xs text-neutral-gray-600 mt-1">{visit.chief}</div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 bg-neutral-gray-50 border-t border-neutral-gray-200">
                <button className="text-sm text-vsee-primary hover:underline flex items-center gap-1">
                  View All Encounters
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-card overflow-hidden">
              <div className="px-4 py-3 bg-neutral-gray-50 border-b border-neutral-gray-200">
                <h2 className="font-semibold text-neutral-gray-800">Quick Actions</h2>
              </div>
              <div className="p-4 space-y-2">
                <button className="w-full flex items-center justify-between px-4 py-2 bg-vsee-primary text-white rounded-lg text-sm font-medium hover:bg-vsee-primary-dark transition-colors">
                  <span className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    New Encounter Note
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button className="w-full flex items-center justify-between px-4 py-2 border border-neutral-gray-300 text-neutral-gray-700 rounded-lg text-sm font-medium hover:bg-neutral-gray-50 transition-colors">
                  <span className="flex items-center gap-2">
                    <Pill className="w-4 h-4" />
                    New Prescription
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button className="w-full flex items-center justify-between px-4 py-2 border border-neutral-gray-300 text-neutral-gray-700 rounded-lg text-sm font-medium hover:bg-neutral-gray-50 transition-colors">
                  <span className="flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Create Referral
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white rounded-lg shadow-card overflow-hidden">
              <div className="px-4 py-3 bg-neutral-gray-50 border-b border-neutral-gray-200">
                <h2 className="font-semibold text-neutral-gray-800 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  System Status
                </h2>
              </div>
              <div className="p-4 space-y-2">
                {[
                  { name: 'Pharmacy Integration', status: 'Online' },
                  { name: 'Lab Interface', status: 'Online' },
                  { name: 'FHIR Gateway', status: 'Online' },
                ].map((system) => (
                  <div key={system.name} className="flex items-center justify-between py-1">
                    <span className="text-sm text-neutral-gray-600">{system.name}</span>
                    <span className="flex items-center gap-1 text-xs text-green-600">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      {system.status}
                    </span>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 bg-neutral-gray-50 border-t border-neutral-gray-200 flex items-center justify-center">
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded text-xs font-medium flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  ONC-HIT Certified
                </span>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-card overflow-hidden">
              <div className="px-4 py-3 bg-neutral-gray-50 border-b border-neutral-gray-200">
                <h2 className="font-semibold text-neutral-gray-800 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-vsee-primary" />
                  Recent Activity
                </h2>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <div className="text-sm text-neutral-gray-800">Vitals recorded</div>
                  <div className="text-xs text-neutral-gray-500">Today, 8:30 AM • Nurse Johnson</div>
                </div>
                <div>
                  <div className="text-sm text-neutral-gray-800">Medication administered</div>
                  <div className="text-xs text-neutral-gray-500">Today, 7:00 AM • Nurse Smith</div>
                </div>
                <div>
                  <div className="text-sm text-neutral-gray-800">Lab results received</div>
                  <div className="text-xs text-neutral-gray-500">Yesterday, 3:45 PM • System</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
