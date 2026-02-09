import { useState } from 'react';
import {
  Search,
  Filter,
  ChevronDown,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Calendar,
  User,
  Building2,
  Activity,
  TrendingUp,
  BarChart3,
} from 'lucide-react';

// Types
interface AuthorizationRequest {
  id: string;
  patientName: string;
  patientId: string;
  requestType: string;
  serviceType: string;
  provider: string;
  facility: string;
  requestDate: string;
  dueDate: string;
  status: 'pending' | 'approved' | 'denied' | 'in_review' | 'info_needed';
  priority: 'routine' | 'urgent' | 'emergent';
  assignedTo: string;
  daysInQueue: number;
}

// Mock data
const authorizationRequests: AuthorizationRequest[] = [
  {
    id: 'UM-2024-001234',
    patientName: 'Martinez, Carlos',
    patientId: 'A-123456',
    requestType: 'Prior Authorization',
    serviceType: 'Cardiology Consultation',
    provider: 'Dr. Sarah Johnson',
    facility: 'Adelanto ICE Processing Center',
    requestDate: '2024-01-15',
    dueDate: '2024-01-22',
    status: 'pending',
    priority: 'urgent',
    assignedTo: 'Jennifer Smith',
    daysInQueue: 3,
  },
  {
    id: 'UM-2024-001235',
    patientName: 'Nguyen, Thi',
    patientId: 'A-123457',
    requestType: 'Concurrent Review',
    serviceType: 'Extended Hospital Stay',
    provider: 'Dr. Michael Chen',
    facility: 'Adelanto ICE Processing Center',
    requestDate: '2024-01-14',
    dueDate: '2024-01-21',
    status: 'in_review',
    priority: 'routine',
    assignedTo: 'Robert Davis',
    daysInQueue: 4,
  },
  {
    id: 'UM-2024-001236',
    patientName: 'Garcia, Maria',
    patientId: 'A-123458',
    requestType: 'Prior Authorization',
    serviceType: 'MRI Brain w/ Contrast',
    provider: 'Dr. Emily Brown',
    facility: 'Florence Correctional Center',
    requestDate: '2024-01-16',
    dueDate: '2024-01-23',
    status: 'info_needed',
    priority: 'routine',
    assignedTo: 'Jennifer Smith',
    daysInQueue: 2,
  },
  {
    id: 'UM-2024-001237',
    patientName: 'Johnson, David',
    patientId: 'A-123459',
    requestType: 'Retrospective Review',
    serviceType: 'Emergency Surgery',
    provider: 'Dr. James Wilson',
    facility: 'Adelanto ICE Processing Center',
    requestDate: '2024-01-10',
    dueDate: '2024-01-17',
    status: 'approved',
    priority: 'emergent',
    assignedTo: 'Robert Davis',
    daysInQueue: 0,
  },
  {
    id: 'UM-2024-001238',
    patientName: 'Smith, Robert',
    patientId: 'A-123460',
    requestType: 'Prior Authorization',
    serviceType: 'Physical Therapy (12 sessions)',
    provider: 'Dr. Lisa Anderson',
    facility: 'Eloy Detention Center',
    requestDate: '2024-01-12',
    dueDate: '2024-01-19',
    status: 'denied',
    priority: 'routine',
    assignedTo: 'Jennifer Smith',
    daysInQueue: 0,
  },
  {
    id: 'UM-2024-001239',
    patientName: 'Williams, James',
    patientId: 'A-123461',
    requestType: 'Prior Authorization',
    serviceType: 'Psychiatric Evaluation',
    provider: 'Dr. Rachel Kim',
    facility: 'Adelanto ICE Processing Center',
    requestDate: '2024-01-17',
    dueDate: '2024-01-24',
    status: 'pending',
    priority: 'urgent',
    assignedTo: 'Robert Davis',
    daysInQueue: 1,
  },
];

// Helper functions
const getStatusColor = (status: AuthorizationRequest['status']) => {
  switch (status) {
    case 'approved':
      return 'bg-green-100 text-green-800';
    case 'denied':
      return 'bg-red-100 text-red-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'in_review':
      return 'bg-blue-100 text-blue-800';
    case 'info_needed':
      return 'bg-orange-100 text-orange-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusIcon = (status: AuthorizationRequest['status']) => {
  switch (status) {
    case 'approved':
      return <CheckCircle className="w-4 h-4" />;
    case 'denied':
      return <XCircle className="w-4 h-4" />;
    case 'pending':
      return <Clock className="w-4 h-4" />;
    case 'in_review':
      return <Activity className="w-4 h-4" />;
    case 'info_needed':
      return <AlertCircle className="w-4 h-4" />;
    default:
      return null;
  }
};

const getPriorityColor = (priority: AuthorizationRequest['priority']) => {
  switch (priority) {
    case 'emergent':
      return 'bg-red-500 text-white';
    case 'urgent':
      return 'bg-orange-500 text-white';
    case 'routine':
      return 'bg-gray-200 text-gray-700';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

const formatStatus = (status: string) => {
  return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

export default function UtilizationModule() {
  const [activeTab, setActiveTab] = useState('queue');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedRequest, setSelectedRequest] = useState<AuthorizationRequest | null>(null);

  const tabs = [
    { id: 'queue', label: 'Authorization Queue', count: 4 },
    { id: 'approved', label: 'Approved', count: 12 },
    { id: 'denied', label: 'Denied', count: 3 },
    { id: 'appeals', label: 'Appeals', count: 2 },
    { id: 'reports', label: 'Reports' },
  ];

  // Filter requests based on active tab and filters
  const filteredRequests = authorizationRequests.filter(req => {
    if (activeTab === 'queue' && (req.status === 'approved' || req.status === 'denied')) return false;
    if (activeTab === 'approved' && req.status !== 'approved') return false;
    if (activeTab === 'denied' && req.status !== 'denied') return false;
    if (statusFilter !== 'all' && req.status !== statusFilter) return false;
    if (searchQuery && !req.patientName.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !req.id.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Stats for dashboard cards
  const stats = {
    pendingReviews: authorizationRequests.filter(r => r.status === 'pending' || r.status === 'in_review').length,
    avgTurnaround: 2.4,
    approvalRate: 78,
    urgentCases: authorizationRequests.filter(r => r.priority === 'urgent' || r.priority === 'emergent').length,
  };

  return (
    <div className="min-h-screen bg-neutral-gray-100">
      {/* Stats Cards */}
      <div className="bg-white border-b border-neutral-gray-200 py-4">
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-600 font-medium">Pending Reviews</p>
                  <p className="text-2xl font-bold text-blue-900">{stats.pendingReviews}</p>
                </div>
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 font-medium">Avg Turnaround</p>
                  <p className="text-2xl font-bold text-green-900">{stats.avgTurnaround} days</p>
                </div>
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-600 font-medium">Approval Rate</p>
                  <p className="text-2xl font-bold text-purple-900">{stats.approvalRate}%</p>
                </div>
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-orange-600 font-medium">Urgent Cases</p>
                  <p className="text-2xl font-bold text-orange-900">{stats.urgentCases}</p>
                </div>
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-white" />
                </div>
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
                    ? 'border-vsee-primary text-vsee-primary'
                    : 'border-transparent text-neutral-gray-600 hover:text-neutral-gray-800'
                }`}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id
                      ? 'bg-vsee-primary text-white'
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
        <div className="flex gap-4">
          {/* Main Table Area */}
          <div className="flex-1">
            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-card p-4 mb-4">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by patient name or request ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-neutral-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-vsee-primary focus:border-transparent"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="appearance-none bg-white border border-neutral-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-vsee-primary"
                    >
                      <option value="all">All Statuses</option>
                      <option value="pending">Pending</option>
                      <option value="in_review">In Review</option>
                      <option value="info_needed">Info Needed</option>
                      <option value="approved">Approved</option>
                      <option value="denied">Denied</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-gray-400 pointer-events-none" />
                  </div>

                  <button className="flex items-center gap-2 px-4 py-2 border border-neutral-gray-300 rounded-lg text-sm hover:bg-neutral-gray-50">
                    <Filter className="w-4 h-4" />
                    More Filters
                  </button>
                </div>
              </div>
            </div>

            {/* Requests Table */}
            <div className="bg-white rounded-lg shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-neutral-gray-100 border-b border-neutral-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Request ID</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Patient</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Service Type</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Provider</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Due Date</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Priority</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Assigned</th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-neutral-gray-600 uppercase tracking-wider">Days</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-gray-200">
                    {filteredRequests.map((request) => (
                      <tr
                        key={request.id}
                        onClick={() => setSelectedRequest(request)}
                        className={`hover:bg-blue-50 cursor-pointer transition-colors ${
                          selectedRequest?.id === request.id ? 'bg-blue-50' : ''
                        }`}
                      >
                        <td className="px-4 py-3">
                          <span className="text-sm font-medium text-vsee-primary">{request.id}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div>
                            <div className="text-sm font-medium text-neutral-gray-800">{request.patientName}</div>
                            <div className="text-xs text-neutral-gray-500">{request.patientId}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div>
                            <div className="text-sm text-neutral-gray-800">{request.serviceType}</div>
                            <div className="text-xs text-neutral-gray-500">{request.requestType}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-neutral-gray-600">{request.provider}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1 text-sm text-neutral-gray-600">
                            <Calendar className="w-3 h-3" />
                            {request.dueDate}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(request.priority)}`}>
                            {request.priority.charAt(0).toUpperCase() + request.priority.slice(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${getStatusColor(request.status)}`}>
                            {getStatusIcon(request.status)}
                            {formatStatus(request.status)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-neutral-gray-300 rounded-full flex items-center justify-center">
                              <User className="w-3 h-3 text-neutral-gray-600" />
                            </div>
                            <span className="text-sm text-neutral-gray-600">{request.assignedTo.split(' ')[0]}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`text-sm font-medium ${
                            request.daysInQueue > 3 ? 'text-red-600' :
                            request.daysInQueue > 1 ? 'text-yellow-600' : 'text-green-600'
                          }`}>
                            {request.daysInQueue}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-4 py-3 bg-neutral-gray-50 border-t border-neutral-gray-200 flex items-center justify-between">
                <div className="text-sm text-neutral-gray-600">
                  Showing {filteredRequests.length} of {authorizationRequests.length} requests
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1 text-sm border border-neutral-gray-300 rounded hover:bg-white disabled:opacity-50" disabled>
                    Previous
                  </button>
                  <button className="px-3 py-1 text-sm bg-vsee-primary text-white rounded">1</button>
                  <button className="px-3 py-1 text-sm border border-neutral-gray-300 rounded hover:bg-white">2</button>
                  <button className="px-3 py-1 text-sm border border-neutral-gray-300 rounded hover:bg-white">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Details Panel */}
          {selectedRequest && (
            <div className="w-96 bg-white rounded-lg shadow-card overflow-hidden flex-shrink-0">
              <div className="bg-vsee-primary text-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">Request Details</h3>
                  <button
                    onClick={() => setSelectedRequest(null)}
                    className="text-white/70 hover:text-white"
                  >
                    ×
                  </button>
                </div>
                <p className="text-sm text-white/80">{selectedRequest.id}</p>
              </div>

              <div className="p-4 space-y-4">
                {/* Patient Info */}
                <div>
                  <h4 className="text-xs font-semibold text-neutral-gray-500 uppercase tracking-wider mb-2">Patient Information</h4>
                  <div className="bg-neutral-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-vsee-primary rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-neutral-gray-800">{selectedRequest.patientName}</div>
                        <div className="text-sm text-neutral-gray-500">{selectedRequest.patientId}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Request Info */}
                <div>
                  <h4 className="text-xs font-semibold text-neutral-gray-500 uppercase tracking-wider mb-2">Request Information</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-neutral-gray-500">Type</span>
                      <span className="text-sm font-medium text-neutral-gray-800">{selectedRequest.requestType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-neutral-gray-500">Service</span>
                      <span className="text-sm font-medium text-neutral-gray-800">{selectedRequest.serviceType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-neutral-gray-500">Provider</span>
                      <span className="text-sm font-medium text-neutral-gray-800">{selectedRequest.provider}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-neutral-gray-500">Facility</span>
                      <span className="text-sm font-medium text-neutral-gray-800 flex items-center gap-1">
                        <Building2 className="w-3 h-3" />
                        {selectedRequest.facility.split(' ')[0]}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <h4 className="text-xs font-semibold text-neutral-gray-500 uppercase tracking-wider mb-2">Timeline</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-neutral-gray-500">Request Date</span>
                      <span className="text-sm font-medium text-neutral-gray-800">{selectedRequest.requestDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-neutral-gray-500">Due Date</span>
                      <span className="text-sm font-medium text-neutral-gray-800">{selectedRequest.dueDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-neutral-gray-500">Days in Queue</span>
                      <span className={`text-sm font-medium ${
                        selectedRequest.daysInQueue > 3 ? 'text-red-600' : 'text-neutral-gray-800'
                      }`}>
                        {selectedRequest.daysInQueue} days
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status & Priority */}
                <div>
                  <h4 className="text-xs font-semibold text-neutral-gray-500 uppercase tracking-wider mb-2">Status</h4>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded text-sm font-medium ${getStatusColor(selectedRequest.status)}`}>
                      {getStatusIcon(selectedRequest.status)}
                      {formatStatus(selectedRequest.status)}
                    </span>
                    <span className={`px-3 py-1.5 rounded text-sm font-medium ${getPriorityColor(selectedRequest.priority)}`}>
                      {selectedRequest.priority.charAt(0).toUpperCase() + selectedRequest.priority.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-neutral-gray-200 space-y-2">
                  <button className="w-full bg-vsee-primary text-white py-2 rounded-lg text-sm font-medium hover:bg-vsee-primary-dark transition-colors">
                    Review Request
                  </button>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-green-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors">
                      Approve
                    </button>
                    <button className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors">
                      Deny
                    </button>
                  </div>
                  <button className="w-full border border-neutral-gray-300 text-neutral-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-neutral-gray-50 transition-colors">
                    Request More Information
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
