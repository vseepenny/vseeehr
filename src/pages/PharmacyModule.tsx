import {
  Search,
  AlertTriangle,
  AlertCircle,
  ChevronDown,
  Edit,
  Trash2
} from 'lucide-react';
import { useState } from 'react';

// Mock inventory data based on Figma design
const inventoryData = [
  {
    id: 1,
    medication: 'Buspirone',
    ndc: '1 NDC',
    strength: '10mg',
    quantityDeployed: 300,
    unit: 'tab',
    totalOnHand: 265,
    pharmacyOnHand: 240,
    floorStockOnHand: 25,
    used: 16,
    wasted: 3,
    quarantined: 0,
    stockStatus: 'normal'
  },
  {
    id: 2,
    medication: 'Amiodarone HCl Inj.',
    ndc: '1 NDC',
    strength: '150mg/3mL',
    quantityDeployed: 40,
    unit: 'mL',
    totalOnHand: 15,
    pharmacyOnHand: 8,
    floorStockOnHand: 17,
    used: 2,
    wasted: 0,
    quarantined: 0,
    stockStatus: 'low'
  },
  {
    id: 3,
    medication: 'Calcium Gluconate Inj.',
    ndc: '1 NDC',
    strength: '10% (100mg/mL)',
    quantityDeployed: 50,
    unit: 'mL',
    totalOnHand: 41,
    pharmacyOnHand: 33,
    floorStockOnHand: 8,
    used: 4,
    wasted: 1,
    quarantined: 1,
    stockStatus: 'normal',
    subItems: [
      { ndc: 'NDC 0189-2610-49 Accord Healthcare', exp: '3/12/2026', lot: '000001', quantityDeployed: 50, totalOnHand: 41, pharmacyOnHand: 33, floorStockOnHand: 8, used: 4, wasted: 1, quarantined: 1 },
    ]
  },
  {
    id: 4,
    medication: 'Acetaminophen Inj.',
    ndc: '2 NDCs',
    strength: '10mg/mL',
    quantityDeployed: 80,
    unit: 'mL',
    totalOnHand: 12,
    pharmacyOnHand: 10,
    floorStockOnHand: 2,
    used: 47,
    wasted: 0,
    quarantined: 2,
    stockStatus: 'critical'
  },
  {
    id: 5,
    medication: 'Albendazole Tablets',
    ndc: '3 NDCs',
    strength: '200 mg',
    quantityDeployed: 120,
    unit: 'tabs',
    totalOnHand: 96,
    pharmacyOnHand: 90,
    floorStockOnHand: 26,
    used: 14,
    wasted: 2,
    quarantined: 0,
    stockStatus: 'normal',
    subItems: [
      { ndc: 'NDC 0189-2610-49 Accord Healthcare', exp: '3/12/2026', lot: '000001', quantityDeployed: 30, totalOnHand: 24, pharmacyOnHand: 20, floorStockOnHand: 4, used: 7, wasted: 0, quarantined: 0 },
      { ndc: 'NDC 0781-1506-01 Sandoz', exp: '3/12/2026', lot: '000051', quantityDeployed: 50, totalOnHand: 32, pharmacyOnHand: 20, floorStockOnHand: 12, used: 4, wasted: 0, quarantined: 0 },
      { ndc: 'NDC 02918-1326-04 Mylan', exp: '3/12/2026', lot: '000008', quantityDeployed: 40, totalOnHand: 40, pharmacyOnHand: 30, floorStockOnHand: 10, used: 3, wasted: 2, quarantined: 0 },
    ]
  },
  {
    id: 6,
    medication: 'Amoxicillin Oral Susp.',
    ndc: '1 NDC',
    strength: '250mg/5mL',
    quantityDeployed: 45,
    unit: 'mL',
    totalOnHand: 39,
    pharmacyOnHand: 34,
    floorStockOnHand: 35,
    used: 6,
    wasted: 0,
    quarantined: 0,
    stockStatus: 'normal'
  },
];

// Selected patient/order mock data
const selectedOrderDetails = {
  patient: {
    name: 'MENDEZ, Orian',
    mrn: 'DT00982264',
    ndmsMrn: '0098264',
    age: 42,
    alerts: ['Allergy: Penicillin']
  },
  medication: 'Acetaminophen Tablets 325mg',
  rxNumber: '#1900767360',
  orderDetails: {
    dose: '650 mg',
    form: 'TAB',
    route: 'PO',
    duration: '48 hrs',
    comments: 'Administer for fever >38.5°C. Reassess temperature and...',
    orderDate: '12/27/2025 10:30 PM',
    orderedBy: 'Ken L.'
  },
  status: 'Processing',
  ndcList: [
    { ndc: '0172-4339-60', manufacturer: 'Accord Healthcare', exp: '3/12/2026', lot: '000005' },
    { ndc: '0781-1506-01', manufacturer: 'Sandoz', exp: '6/11/2027', lot: '000002' },
    { ndc: '####-####-##', manufacturer: 'Pfizer', exp: '6/11/2027', lot: '000002' },
  ]
};

export default function PharmacyModule() {
  const [activeTab, setActiveTab] = useState<string>('Site Inventory');
  const [activeSubTab, setActiveSubTab] = useState<string>('Medication');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOrderDetails] = useState(true);

  const tabs = ['Unverified Orders', 'Verified Orders', 'Returned to Pharmacy', 'Floor Stock Usage', 'Site Inventory', 'Formulary', 'Administrative'];
  const subTabs = ['Medication', 'IV Fluids'];

  const lowStockCount = inventoryData.filter(i => i.stockStatus === 'low').length;
  const criticalStockCount = inventoryData.filter(i => i.stockStatus === 'critical').length;

  return (
    <div className="flex bg-neutral-gray-100 min-h-screen">
      {/* Main Content */}
      <div className={`flex-1 p-4 ${showOrderDetails ? 'mr-80' : ''}`}>
        <div className="bg-white rounded-lg shadow-sm">
          {/* Header */}
          <div className="p-4 border-b border-neutral-gray-200">
            <h1 className="text-xl font-bold text-neutral-gray-700 mb-4">Pharmacy</h1>

            {/* Tabs */}
            <div className="flex items-center gap-1 mb-4 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 text-sm font-medium rounded whitespace-nowrap transition-colors ${
                    activeTab === tab
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-neutral-gray-600 hover:bg-neutral-gray-100'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Sub-tabs and Search */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {subTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveSubTab(tab)}
                    className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                      activeSubTab === tab
                        ? 'bg-vsee-primary text-white'
                        : 'bg-neutral-gray-100 text-neutral-gray-600 hover:bg-neutral-gray-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center bg-neutral-gray-100 rounded px-3 py-1.5">
                  <input
                    type="text"
                    placeholder="Medication or IV Fluids"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent border-none outline-none text-sm text-neutral-gray-700 w-40"
                  />
                  <Search className="w-4 h-4 text-neutral-gray-400 ml-2" />
                </div>
                <button className="px-3 py-1.5 bg-vsee-primary text-white text-sm rounded hover:bg-vsee-primary-dark">
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="px-4 py-3 border-b border-neutral-gray-200 flex items-center justify-between">
            <button className="text-vsee-primary text-sm font-medium hover:underline">
              Export Inventory
            </button>
            <div className="flex items-center gap-2">
              {lowStockCount > 0 && (
                <span className="flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded">
                  <AlertCircle className="w-3 h-3" />
                  Low stock ({lowStockCount})
                </span>
              )}
              {criticalStockCount > 0 && (
                <span className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                  <AlertTriangle className="w-3 h-3" />
                  Critically low stock ({criticalStockCount})
                </span>
              )}
            </div>
          </div>

          {/* Inventory Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-neutral-gray-50 border-b border-neutral-gray-200">
                  <th className="px-3 py-2 text-left font-medium text-neutral-gray-500">
                    <div className="flex items-center gap-1">
                      Medication
                      <ChevronDown className="w-3 h-3" />
                    </div>
                  </th>
                  <th className="px-3 py-2 text-left font-medium text-neutral-gray-500">Strength/Concentration</th>
                  <th className="px-3 py-2 text-center font-medium text-neutral-gray-500">Quantity Deployed</th>
                  <th className="px-3 py-2 text-center font-medium text-neutral-gray-500">Total On-hand</th>
                  <th className="px-3 py-2 text-center font-medium text-neutral-gray-500">Pharmacy On-Hand</th>
                  <th className="px-3 py-2 text-center font-medium text-neutral-gray-500">Floor Stock On-Hand</th>
                  <th className="px-3 py-2 text-center font-medium text-neutral-gray-500">Used</th>
                  <th className="px-3 py-2 text-center font-medium text-neutral-gray-500">Wasted</th>
                  <th className="px-3 py-2 text-center font-medium text-neutral-gray-500">Quarantined</th>
                  <th className="px-3 py-2 text-center font-medium text-neutral-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventoryData.map((item) => (
                  <>
                    <tr key={item.id} className="border-b border-neutral-gray-100 hover:bg-blue-50">
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          {item.subItems && (
                            <ChevronDown className="w-4 h-4 text-neutral-gray-400" />
                          )}
                          <div>
                            <div className="font-medium text-neutral-gray-700">{item.medication}</div>
                            <div className="text-xs text-neutral-gray-400">{item.ndc}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2 text-neutral-gray-600">{item.strength}</td>
                      <td className="px-3 py-2 text-center text-neutral-gray-600">{item.quantityDeployed} {item.unit}</td>
                      <td className={`px-3 py-2 text-center font-medium ${
                        item.stockStatus === 'critical' ? 'text-red-600' :
                        item.stockStatus === 'low' ? 'text-green-600' : 'text-neutral-gray-600'
                      }`}>
                        {item.totalOnHand} {item.unit}
                      </td>
                      <td className="px-3 py-2 text-center text-neutral-gray-600">{item.pharmacyOnHand} {item.unit}</td>
                      <td className="px-3 py-2 text-center text-neutral-gray-600">{item.floorStockOnHand} {item.unit}</td>
                      <td className="px-3 py-2 text-center text-neutral-gray-600">{item.used} {item.unit}</td>
                      <td className="px-3 py-2 text-center text-neutral-gray-600">{item.wasted} {item.unit}</td>
                      <td className="px-3 py-2 text-center text-neutral-gray-600">{item.quarantined}</td>
                      <td className="px-3 py-2 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button className="p-1 hover:bg-neutral-gray-200 rounded">
                            <Edit className="w-3 h-3 text-neutral-gray-400" />
                          </button>
                          <button className="p-1 hover:bg-neutral-gray-200 rounded">
                            <Trash2 className="w-3 h-3 text-neutral-gray-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {/* Sub-items (NDC breakdown) */}
                    {item.subItems && item.subItems.map((subItem, idx) => (
                      <tr key={`${item.id}-${idx}`} className="border-b border-neutral-gray-100 bg-neutral-gray-50/50">
                        <td className="px-3 py-2 pl-10">
                          <div className="text-xs text-neutral-gray-500">{subItem.ndc}</div>
                          <div className="text-[10px] text-neutral-gray-400">exp. date: {subItem.exp}, lot# {subItem.lot}</div>
                        </td>
                        <td className="px-3 py-2"></td>
                        <td className="px-3 py-2 text-center text-xs text-neutral-gray-500">{subItem.quantityDeployed} {item.unit}</td>
                        <td className="px-3 py-2 text-center text-xs text-neutral-gray-500">{subItem.totalOnHand} {item.unit}</td>
                        <td className="px-3 py-2 text-center text-xs text-neutral-gray-500">{subItem.pharmacyOnHand} {item.unit}</td>
                        <td className="px-3 py-2 text-center text-xs text-neutral-gray-500">{subItem.floorStockOnHand} {item.unit}</td>
                        <td className="px-3 py-2 text-center text-xs text-neutral-gray-500">{subItem.used} {item.unit}</td>
                        <td className="px-3 py-2 text-center text-xs text-neutral-gray-500">{subItem.wasted} {item.unit}</td>
                        <td className="px-3 py-2 text-center text-xs text-neutral-gray-500">{subItem.quarantined}</td>
                        <td className="px-3 py-2"></td>
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-4 py-3 border-t border-neutral-gray-200 flex items-center justify-between">
            <div className="text-xs text-neutral-gray-500">
              Showing 15 of 15 entries
            </div>
            <div className="flex items-center gap-1">
              <button className="px-2.5 py-1 text-xs bg-vsee-primary text-white rounded">1</button>
              <button className="px-2.5 py-1 text-xs text-neutral-gray-600 hover:bg-neutral-gray-100 rounded">2</button>
              <button className="px-2.5 py-1 text-xs text-neutral-gray-600 hover:bg-neutral-gray-100 rounded">3</button>
              <button className="px-2.5 py-1 text-xs text-neutral-gray-600 hover:bg-neutral-gray-100 rounded">4</button>
              <span className="px-2 text-neutral-gray-400">...</span>
              <button className="px-2.5 py-1 text-xs text-neutral-gray-600 hover:bg-neutral-gray-100 rounded">9</button>
              <button className="px-2.5 py-1 text-xs text-neutral-gray-600 hover:bg-neutral-gray-100 rounded">10</button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Order Details */}
      {showOrderDetails && (
        <div className="fixed right-0 top-12 bottom-0 w-80 bg-white border-l border-neutral-gray-200 overflow-y-auto">
          <div className="p-4">
            <h2 className="text-sm font-semibold text-neutral-gray-700 mb-4">Medication Order Details (inpatient)</h2>

            {/* Patient Info */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-medium">
                {selectedOrderDetails.patient.name.charAt(0)}
              </div>
              <div>
                <div className="font-medium text-neutral-gray-700">{selectedOrderDetails.patient.name}</div>
                <div className="text-xs text-neutral-gray-500">
                  ASPR DT MRN: {selectedOrderDetails.patient.mrn}
                </div>
                <div className="text-xs text-neutral-gray-500">
                  NDMS MRN: {selectedOrderDetails.patient.ndmsMrn}
                </div>
              </div>
              <div className="ml-auto">
                <span className="text-xs text-neutral-gray-500">Age:</span>
                <span className="text-sm font-medium ml-1">{selectedOrderDetails.patient.age} yo</span>
              </div>
            </div>

            {/* Alerts */}
            <div className="flex items-center gap-1 mb-4">
              <span className="text-xs text-neutral-gray-500">Alerts:</span>
              {selectedOrderDetails.patient.alerts.map((alert, i) => (
                <span key={i} className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded">
                  {alert}
                </span>
              ))}
            </div>

            {/* Medication */}
            <div className="mb-4">
              <div className="font-semibold text-neutral-gray-700">{selectedOrderDetails.medication}</div>
              <div className="text-xs text-neutral-gray-500">{selectedOrderDetails.rxNumber}</div>
            </div>

            {/* Order Details */}
            <div className="mb-4">
              <button className="flex items-center gap-1 text-sm font-medium text-neutral-gray-700 mb-2">
                <ChevronDown className="w-4 h-4" />
                Order Details
              </button>
              <div className="space-y-2 pl-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-gray-500">Dose</span>
                  <span className="text-neutral-gray-700">{selectedOrderDetails.orderDetails.dose}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-gray-500">Total Dose</span>
                  <span className="text-neutral-gray-700">...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-gray-500">Form</span>
                  <span className="text-neutral-gray-700">{selectedOrderDetails.orderDetails.form}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-gray-500">Route</span>
                  <span className="text-neutral-gray-700">{selectedOrderDetails.orderDetails.route}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-gray-500">Start</span>
                  <span className="text-neutral-gray-700">...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-gray-500">Duration</span>
                  <span className="text-neutral-gray-700">{selectedOrderDetails.orderDetails.duration}</span>
                </div>
              </div>
            </div>

            {/* Comments */}
            <div className="mb-4">
              <div className="text-xs text-neutral-gray-500 mb-1">Comments</div>
              <div className="text-sm text-neutral-gray-700">{selectedOrderDetails.orderDetails.comments}</div>
              <div className="text-xs text-neutral-gray-400 mt-1">
                Order Date: {selectedOrderDetails.orderDetails.orderDate} | Ordered By: {selectedOrderDetails.orderDetails.orderedBy}
              </div>
            </div>

            {/* Status */}
            <div className="mb-4">
              <div className="flex items-center gap-2">
                <div className="w-full bg-blue-500 text-white text-center py-1 rounded text-sm">
                  {selectedOrderDetails.status}
                </div>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span className="text-xs text-neutral-gray-500">In Progress (Pharmacy) · on 3/10/2025 9:58 AM</span>
              </div>
            </div>

            {/* NDC Section */}
            <div className="border-t border-neutral-gray-200 pt-4">
              <div className="text-sm font-medium text-neutral-gray-700 mb-2">NDC#</div>
              <div className="text-xs text-neutral-gray-500 mb-2">Select or scan NDC code</div>

              <div className="text-xs text-neutral-gray-500 mb-2">Added NDC#</div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-neutral-gray-500">
                    <th className="text-left py-1">NDC#</th>
                    <th className="text-left py-1">Manufacturer</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrderDetails.ndcList.map((ndc, i) => (
                    <tr key={i} className="border-t border-neutral-gray-100">
                      <td className="py-1 text-neutral-gray-700">{ndc.ndc}</td>
                      <td className="py-1 text-neutral-gray-600">{ndc.manufacturer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="text-[10px] text-neutral-gray-400 mt-1">Exp. date: 3/12/2026, lot# 000005</div>

              {/* Checkboxes */}
              <div className="mt-4 space-y-2">
                <label className="flex items-center gap-2 text-xs text-neutral-gray-600">
                  <input type="checkbox" className="rounded" />
                  Multi-dose package designated for single patient
                </label>
                <label className="flex items-center gap-2 text-xs text-neutral-gray-600">
                  <input type="checkbox" className="rounded" defaultChecked />
                  Automatically print label
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
