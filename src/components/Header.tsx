import {
  Menu,
  Search,
  Bell,
  User,
  ChevronDown,
  Plus,
  Settings,
  Moon
} from 'lucide-react';
import { useState } from 'react';
import type { ModuleType } from '../types';

interface HeaderProps {
  currentModule: ModuleType;
  onModuleChange: (module: ModuleType) => void;
  currentFacility: string;
  userName: string;
  userRole: string;
  onMenuClick: () => void;
}

// Navigation tabs matching the new Figma design
const navTabs: { id: ModuleType; label: string }[] = [
  { id: 'Dashboard', label: 'Tracking Board' },
  { id: 'Utilization', label: 'Utilization' },
  { id: 'EHR', label: 'Telemedicine' },
  { id: 'Pharmacy', label: 'Pharmacy' },
  { id: 'Dental', label: 'Dental' },
  { id: 'Claims', label: 'Claim' },
  { id: 'Facilities', label: 'Administrative' },
];

export default function Header({
  currentModule,
  onModuleChange,
  currentFacility,
  userName,
  userRole,
  onMenuClick,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-header">
      {/* Main Header Bar */}
      <div className="bg-vsee-primary text-white">
        <div className="max-w-[1920px] mx-auto px-4">
          <div className="flex items-center justify-between h-12">
            {/* Left section: Logo and Branding */}
            <div className="flex items-center space-x-3">
              <button
                onClick={onMenuClick}
                className="p-1.5 hover:bg-vsee-primary-dark rounded transition-colors lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* ICE Logo and Branding */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-vsee-primary">
                    <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.1"/>
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" fill="currentColor"/>
                  </svg>
                </div>
                <div className="hidden sm:block">
                  <div className="text-xs font-semibold leading-tight">U.S. Immigration</div>
                  <div className="text-xs leading-tight">and Customs</div>
                  <div className="text-xs leading-tight">Enforcement</div>
                </div>
              </div>

              {/* New Patient Button */}
              <button className="hidden md:flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded text-sm font-medium transition-colors">
                <Plus className="w-4 h-4" />
                <span>New Patient</span>
              </button>

              {/* Patient Search */}
              <div className="hidden lg:flex items-center bg-white/10 rounded px-3 py-1.5">
                <Search className="w-4 h-4 text-white/70" />
                <input
                  type="text"
                  placeholder="Patient Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-none text-sm text-white placeholder-white/60 ml-2 w-32"
                />
              </div>
            </div>

            {/* Center: Navigation Tabs */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => onModuleChange(tab.id)}
                  className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                    currentModule === tab.id
                      ? 'bg-white/20 text-white'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            {/* Right section: Actions + Profile */}
            <div className="flex items-center space-x-2">
              {/* Mobile Search */}
              <button className="lg:hidden p-1.5 hover:bg-vsee-primary-dark rounded transition-colors">
                <Search className="w-5 h-5" />
              </button>

              {/* Dark Mode Toggle */}
              <button className="p-1.5 hover:bg-vsee-primary-dark rounded transition-colors hidden md:block">
                <Moon className="w-5 h-5" />
              </button>

              {/* Settings */}
              <button className="p-1.5 hover:bg-vsee-primary-dark rounded transition-colors hidden md:block">
                <Settings className="w-5 h-5" />
              </button>

              {/* Notifications */}
              <button className="relative p-1.5 hover:bg-vsee-primary-dark rounded transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* User Profile */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="flex items-center space-x-2 p-1 hover:bg-vsee-primary-dark rounded transition-colors"
                >
                  <div className="w-7 h-7 bg-gray-300 rounded-full overflow-hidden flex items-center justify-center">
                    <User className="w-4 h-4 text-gray-600" />
                  </div>
                  <ChevronDown className="w-3 h-3 hidden sm:block" />
                </button>

                {showProfileDropdown && (
                  <div className="absolute top-full mt-1 right-0 bg-white rounded-lg shadow-lg py-1 min-w-[200px] z-50">
                    <div className="px-4 py-3 border-b border-neutral-gray-200">
                      <div className="text-sm font-medium text-neutral-gray-700">{userName}</div>
                      <div className="text-xs text-neutral-gray-500">{userRole}</div>
                      <div className="text-xs text-neutral-gray-400 mt-1">{currentFacility}</div>
                    </div>
                    <button className="w-full text-left px-4 py-2 text-sm text-neutral-gray-700 hover:bg-neutral-gray-100">
                      Profile Settings
                    </button>
                    <button className="w-full text-left px-4 py-2 text-sm text-neutral-gray-700 hover:bg-neutral-gray-100">
                      Help & Support
                    </button>
                    <button className="w-full text-left px-4 py-2 text-sm text-status-error hover:bg-neutral-gray-100">
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Tabs */}
      <div className="lg:hidden bg-vsee-primary border-t border-white/10">
        <div className="max-w-[1920px] mx-auto px-2">
          <div className="flex items-center overflow-x-auto hide-scrollbar py-1">
            {navTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onModuleChange(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                  currentModule === tab.id
                    ? 'bg-white/20 text-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
