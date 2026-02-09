import { useState } from 'react';
import {
  Search,
  Calendar,
  Clock,
  User,
  FileText,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Plus,
  Filter,
  ChevronDown,
} from 'lucide-react';

// Types
interface Appointment {
  id: string;
  time: string;
  patientName: string;
  patientId: string;
  appointmentType: string;
  provider: string;
  status: 'scheduled' | 'checked_in' | 'in_progress' | 'completed' | 'no_show';
  duration: number;
  notes?: string;
}

interface PendingNote {
  id: string;
  patientName: string;
  patientId: string;
  visitDate: string;
  provider: string;
  noteType: string;
  daysOverdue: number;
  priority: 'high' | 'medium' | 'low';
}

// Mock data
const todayAppointments: Appointment[] = [
  {
    id: 'APT-001',
    time: '08:00',
    patientName: 'Martinez, Carlos',
    patientId: 'A-123456',
    appointmentType: 'Routine Cleaning',
    provider: 'Dr. Wilson',
    status: 'completed',
    duration: 45,
  },
  {
    id: 'APT-002',
    time: '09:00',
    patientName: 'Nguyen, Thi',
    patientId: 'A-123457',
    appointmentType: 'Crown Prep',
    provider: 'Dr. Wilson',
    status: 'completed',
    duration: 60,
  },
  {
    id: 'APT-003',
    time: '10:30',
    patientName: 'Garcia, Maria',
    patientId: 'A-123458',
    appointmentType: 'Extraction',
    provider: 'Dr. Wilson',
    status: 'in_progress',
    duration: 45,
  },
  {
    id: 'APT-004',
    time: '11:30',
    patientName: 'Johnson, David',
    patientId: 'A-123459',
    appointmentType: 'Emergency',
    provider: 'Dr. Wilson',
    status: 'checked_in',
    duration: 30,
    notes: 'Severe toothache - possible abscess',
  },
  {
    id: 'APT-005',
    time: '13:00',
    patientName: 'Smith, Robert',
    patientId: 'A-123460',
    appointmentType: 'Root Canal',
    provider: 'Dr. Wilson',
    status: 'scheduled',
    duration: 90,
  },
  {
    id: 'APT-006',
    time: '14:30',
    patientName: 'Williams, James',
    patientId: 'A-123461',
    appointmentType: 'Filling',
    provider: 'Dr. Wilson',
    status: 'scheduled',
    duration: 30,
  },
  {
    id: 'APT-007',
    time: '15:30',
    patientName: 'Brown, Michael',
    patientId: 'A-123462',
    appointmentType: 'Routine Cleaning',
    provider: 'Dr. Wilson',
    status: 'scheduled',
    duration: 45,
  },
];

const pendingNotes: PendingNote[] = [
  {
    id: 'NOTE-001',
    patientName: 'Rodriguez, Ana',
    patientId: 'A-123470',
    visitDate: '2024-01-12',
    provider: 'Dr. Wilson',
    noteType: 'Procedure Note',
    daysOverdue: 5,
    priority: 'high',
  },
  {
    id: 'NOTE-002',
    patientName: 'Lee, Kevin',
    patientId: 'A-123471',
    visitDate: '2024-01-14',
    provider: 'Dr. Wilson',
    noteType: 'Progress Note',
    daysOverdue: 3,
    priority: 'high',
  },
  {
    id: 'NOTE-003',
    patientName: 'Davis, Sarah',
    patientId: 'A-123472',
    visitDate: '2024-01-15',
    provider: 'Dr. Wilson',
    noteType: 'Consultation Note',
    daysOverdue: 2,
    priority: 'medium',
  },
  {
    id: 'NOTE-004',
    patientName: 'Taylor, John',
    patientId: 'A-123473',
    visitDate: '2024-01-16',
    provider: 'Dr. Wilson',
    noteType: 'Treatment Plan',
    daysOverdue: 1,
    priority: 'low',
  },
];

// Helper functions
const getStatusColor = (status: Appointment['status']) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'in_progress':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'checked_in':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'scheduled':
      return 'bg-gray-100 text-gray-800 border-gray-200';
    case 'no_show':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-gray-100 text-gray-600 border-gray-200';
  }
};

const getStatusLabel = (status: Appointment['status']) => {
  switch (status) {
    case 'completed':
      return 'Completed';
    case 'in_progress':
      return 'In Progress';
    case 'checked_in':
      return 'Checked In';
    case 'scheduled':
      return 'Scheduled';
    case 'no_show':
      return 'No Show';
    default:
      return status;
  }
};

const getPriorityColor = (priority: PendingNote['priority']) => {
  switch (priority) {
    case 'high':
      return 'bg-red-500';
    case 'medium':
      return 'bg-orange-500';
    case 'low':
      return 'bg-yellow-500';
    default:
      return 'bg-gray-500';
  }
};

export default function DentalModule() {
  const [activeTab, setActiveTab] = useState('schedule');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate] = useState(new Date().toISOString().split('T')[0]);

  const tabs = [
    { id: 'schedule', label: 'Today\'s Schedule', count: todayAppointments.length },
    { id: 'pending', label: 'Pending Notes', count: pendingNotes.length },
    { id: 'patients', label: 'Dental Patients' },
    { id: 'procedures', label: 'Procedures' },
    { id: 'reports', label: 'Reports' },
  ];

  // Stats
  const stats = {
    totalAppointments: todayAppointments.length,
    completed: todayAppointments.filter(a => a.status === 'completed').length,
    inProgress: todayAppointments.filter(a => a.status === 'in_progress').length,
    remaining: todayAppointments.filter(a => a.status === 'scheduled' || a.status === 'checked_in').length,
    pendingNotesCount: pendingNotes.length,
    overdueNotes: pendingNotes.filter(n => n.daysOverdue > 2).length,
  };

  return (
    <div className="min-h-screen bg-neutral-gray-100">
      {/* Stats Cards */}
      <div className="bg-white border-b border-neutral-gray-200 py-4">
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 font-medium">Today's Appointments</p>
                  <p className="text-2xl font-bold text-blue-900">{stats.totalAppointments}</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-500" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 font-medium">Completed</p>
                  <p className="text-2xl font-bold text-green-900">{stats.completed}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg p-4 border border-cyan-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-cyan-600 font-medium">In Progress</p>
                  <p className="text-2xl font-bold text-cyan-900">{stats.inProgress}</p>
                </div>
                <Clock className="w-8 h-8 text-cyan-500" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Remaining</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.remaining}</p>
                </div>
                <User className="w-8 h-8 text-gray-500" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-600 font-medium">Pending Notes</p>
                  <p className="text-2xl font-bold text-orange-900">{stats.pendingNotesCount}</p>
                </div>
                <FileText className="w-8 h-8 text-orange-500" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 border border-red-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-600 font-medium">Overdue Notes</p>
                  <p className="text-2xl font-bold text-red-900">{stats.overdueNotes}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-neutral-gray-200">
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="flex items-center space-x-1 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-module-dental text-module-dental'
                    : 'border-transparent text-neutral-gray-600 hover:text-neutral-gray-800'
                }`}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id
                      ? 'bg-module-dental text-white'
                      : 'bg-neutral-gray-200 text-neutral-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1920px] mx-auto px-4 py-4">
        {activeTab === 'schedule' && (
          <div className="flex gap-4">
            {/* Schedule List */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="bg-white rounded-lg shadow-card p-4 mb-4">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="date"
                      value={selectedDate}
                      className="border border-neutral-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-module-dental"
                    />
                    <button className="flex items-center gap-2 px-4 py-2 bg-module-dental text-white rounded-lg text-sm font-medium hover:bg-module-dental/90 transition-colors">
                      <Plus className="w-4 h-4" />
                      New Appointment
                    </button>
                  </div>

                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-gray-400" />
                    <input
                      type="text"
                      placeholder="Search patients..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-neutral-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-module-dental focus:border-transparent"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <select className="appearance-none bg-white border border-neutral-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-module-dental">
                        <option>All Providers</option>
                        <option>Dr. Wilson</option>
                        <option>Dr. Chen</option>
                      </select>
                      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-gray-400 pointer-events-none" />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-neutral-gray-300 rounded-lg text-sm hover:bg-neutral-gray-50">
                      <Filter className="w-4 h-4" />
                      Filter
                    </button>
                  </div>
                </div>
              </div>

              {/* Appointments List */}
              <div className="bg-white rounded-lg shadow-card overflow-hidden">
                <div className="divide-y divide-neutral-gray-200">
                  {todayAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      onClick={() => setSelectedAppointment(appointment)}
                      className={`p-4 hover:bg-blue-50 cursor-pointer transition-colors ${
                        selectedAppointment?.id === appointment.id ? 'bg-blue-50 border-l-4 border-l-module-dental' : ''
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {/* Time */}
                        <div className="w-16 text-center">
                          <div className="text-lg font-bold text-neutral-gray-800">{appointment.time}</div>
                          <div className="text-xs text-neutral-gray-500">{appointment.duration} min</div>
                        </div>

                        {/* Status Indicator */}
                        <div className={`w-3 h-3 rounded-full ${
                          appointment.status === 'completed' ? 'bg-green-500' :
                          appointment.status === 'in_progress' ? 'bg-blue-500' :
                          appointment.status === 'checked_in' ? 'bg-yellow-500' :
                          'bg-gray-300'
                        }`} />

                        {/* Patient Info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-neutral-gray-800">{appointment.patientName}</span>
                            <span className="text-xs text-neutral-gray-500">({appointment.patientId})</span>
                          </div>
                          <div className="text-sm text-neutral-gray-600">{appointment.appointmentType}</div>
                          {appointment.notes && (
                            <div className="text-xs text-orange-600 mt-1 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              {appointment.notes}
                            </div>
                          )}
                        </div>

                        {/* Provider */}
                        <div className="text-sm text-neutral-gray-600">{appointment.provider}</div>

                        {/* Status Badge */}
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
                          {getStatusLabel(appointment.status)}
                        </span>

                        {/* Arrow */}
                        <ChevronRight className="w-5 h-5 text-neutral-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Appointment Details Panel */}
            {selectedAppointment && (
              <div className="w-96 bg-white rounded-lg shadow-card overflow-hidden flex-shrink-0">
                <div className="bg-module-dental text-white p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">Appointment Details</h3>
                    <button
                      onClick={() => setSelectedAppointment(null)}
                      className="text-white/70 hover:text-white"
                    >
                      ×
                    </button>
                  </div>
                  <p className="text-sm text-white/80">{selectedAppointment.time} - {selectedAppointment.appointmentType}</p>
                </div>

                <div className="p-4 space-y-4">
                  {/* Patient Info */}
                  <div>
                    <h4 className="text-xs font-semibold text-neutral-gray-500 uppercase tracking-wider mb-2">Patient</h4>
                    <div className="bg-neutral-gray-50 rounded-lg p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-module-dental rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-neutral-gray-800">{selectedAppointment.patientName}</div>
                          <div className="text-sm text-neutral-gray-500">{selectedAppointment.patientId}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Appointment Info */}
                  <div>
                    <h4 className="text-xs font-semibold text-neutral-gray-500 uppercase tracking-wider mb-2">Details</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-neutral-gray-500">Type</span>
                        <span className="text-sm font-medium text-neutral-gray-800">{selectedAppointment.appointmentType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-neutral-gray-500">Duration</span>
                        <span className="text-sm font-medium text-neutral-gray-800">{selectedAppointment.duration} minutes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-neutral-gray-500">Provider</span>
                        <span className="text-sm font-medium text-neutral-gray-800">{selectedAppointment.provider}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-neutral-gray-500">Status</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(selectedAppointment.status)}`}>
                          {getStatusLabel(selectedAppointment.status)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  {selectedAppointment.notes && (
                    <div>
                      <h4 className="text-xs font-semibold text-neutral-gray-500 uppercase tracking-wider mb-2">Notes</h4>
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                        <p className="text-sm text-orange-800">{selectedAppointment.notes}</p>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="pt-4 border-t border-neutral-gray-200 space-y-2">
                    <button className="w-full bg-module-dental text-white py-2 rounded-lg text-sm font-medium hover:bg-module-dental/90 transition-colors">
                      Start Appointment
                    </button>
                    <div className="flex gap-2">
                      <button className="flex-1 border border-neutral-gray-300 text-neutral-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-neutral-gray-50 transition-colors">
                        Check In
                      </button>
                      <button className="flex-1 border border-neutral-gray-300 text-neutral-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-neutral-gray-50 transition-colors">
                        Reschedule
                      </button>
                    </div>
                    <button className="w-full border border-red-300 text-red-600 py-2 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">
                      Cancel Appointment
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'pending' && (
          <div className="bg-white rounded-lg shadow-card overflow-hidden">
            <div className="p-4 border-b border-neutral-gray-200">
              <h2 className="text-lg font-semibold text-neutral-gray-800">Pending Clinical Notes</h2>
              <p className="text-sm text-neutral-gray-500 mt-1">Notes that require completion or signature</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-gray-100 border-b border-neutral-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Priority</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Patient</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Visit Date</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Note Type</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Provider</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Days Overdue</th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-gray-200">
                  {pendingNotes.map((note) => (
                    <tr key={note.id} className="hover:bg-blue-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className={`w-3 h-3 rounded-full ${getPriorityColor(note.priority)}`} />
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <div className="text-sm font-medium text-neutral-gray-800">{note.patientName}</div>
                          <div className="text-xs text-neutral-gray-500">{note.patientId}</div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-neutral-gray-600">{note.visitDate}</td>
                      <td className="px-4 py-3 text-sm text-neutral-gray-600">{note.noteType}</td>
                      <td className="px-4 py-3 text-sm text-neutral-gray-600">{note.provider}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`text-sm font-medium ${
                          note.daysOverdue > 3 ? 'text-red-600' :
                          note.daysOverdue > 1 ? 'text-orange-600' : 'text-yellow-600'
                        }`}>
                          {note.daysOverdue} {note.daysOverdue === 1 ? 'day' : 'days'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button className="px-3 py-1 bg-module-dental text-white rounded text-sm hover:bg-module-dental/90 transition-colors">
                          Complete Note
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(activeTab === 'patients' || activeTab === 'procedures' || activeTab === 'reports') && (
          <div className="bg-white rounded-lg shadow-card p-12 text-center">
            <h2 className="text-xl font-semibold text-neutral-gray-700 mb-2">
              {activeTab === 'patients' && 'Dental Patients'}
              {activeTab === 'procedures' && 'Procedures'}
              {activeTab === 'reports' && 'Reports'}
            </h2>
            <p className="text-neutral-gray-500">This section is coming soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}
