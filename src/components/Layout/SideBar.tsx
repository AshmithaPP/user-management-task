import { type ReactNode, useState } from 'react';
import { Menu, Home, Tv, Settings, CreditCard, User, Users, Search, Filter, LayoutGrid, ChevronDown, Bell } from 'lucide-react';
import NewButton from '../ui/Button';

interface SidebarProps {
  children: ReactNode;
  onAddUser?: () => void;
  showUserListHeader?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  children}) => {
  const [activeMenu, setActiveMenu] = useState('Users');

  const menuItems = [
    { icon: Menu, label: 'Menu', id: 'Menu' },
    { icon: Home, label: 'Properties', id: 'Properties' },
    { icon: Tv, label: 'TV', id: 'TV' },
    { icon: Settings, label: 'Settings', id: 'Settings' },
    { icon: CreditCard, label: 'Cards', id: 'Cards' },
    { icon: User, label: 'Profile', id: 'Profile' },
    { icon: Users, label: 'Users', id: 'Users' },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50">

      {/* TOP NAVBAR */}
      <div
        className="h-11 flex items-center justify-between px-3 sm:px-6 fixed top-0 left-0 right-0 z-50"
        style={{ backgroundColor: '#939393' }}
      >
        {/* Time */}
        <div className="hidden sm:flex items-center gap-2 ml-auto mr-4 text-white text-xs sm:text-sm">
          <span>01-Jul-2025, 09:00 AM</span>
        </div>

        {/* Icon Row */}
        <div className="flex items-center gap-3 sm:gap-4">

          {/* Profile Circle */}
          <button className="text-white hover:text-gray-200">
            <svg width="24" height="24" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="28" fill="none" stroke="white" strokeWidth="3"/>
              <text x="32" y="45" fontFamily="Arial" fontSize="38" fontWeight="bold" fill="white" textAnchor="middle">?</text>
            </svg>
          </button>

          {/* Notification */}
          <button className="relative text-white hover:text-gray-200">
            <Bell size={20}/>
            <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              1
            </span>
          </button>

          {/* Name */}
          <button className="hidden sm:flex items-center gap-2 text-white hover:text-gray-200">
            <span className="text-sm font-medium">John Lee</span>
            <ChevronDown size={16}/>
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 mt-11">

        {/* SIDEBAR (HIDDEN ON MOBILE) */}
        <div className="w-12 bg-white border-r gap-y-2.5 border-gray-200 flex-col items-center py-6 hidden sm:flex">

          {/* Profile + Arrow */}
          <div className="w-full flex items-center justify-center h-7 border-b border-gray-200">
            <div className="flex items-center gap-0">
              <div className="w-8 h-8 rounded-full mb-5 bg-gray-200 border border-gray-300 flex items-center justify-center">
                <span className="text-[10px] font-semibold text-gray-800">JL</span>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" className="text-gray-600">
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Menu Items */}
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`w-full h-12 flex flex-col items-center justify-center gap-1 relative ${
                activeMenu === item.id ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {activeMenu === item.id && (
                <div className="absolute left-0 w-1 h-8 bg-blue-600 rounded-r"></div>
              )}
              <item.icon size={20}/>
              <span className="text-[9px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1 flex flex-col">

          {/* Breadcrumb Header */}
          <div className="bg-white border-b border-gray-200">

            {/* Row 1 */}
            <div className="flex flex-wrap items-center justify-between px-6 py-1 gap-2">
              <div className="flex items-center gap-2">
                <button className="p-1 hover:bg-gray-100 rounded">
                  <LayoutGrid size={16} className="text-gray-600" />
                </button>

                <span className="text-gray-500 text-xs flex items-center gap-1.5">
                  <Users size={14} />
                  Users & Partners
                  <span className="text-gray-400">›</span>
                  <span className="text-gray-800 font-medium">Users</span>
                </span>
              </div>

              <NewButton onClick={function (): void {
                throw new Error('Function not implemented.');
              } } />
            </div>

            {/* Row 2 */}
            <div className="px-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 gap-2">

                <h1 className="text-xl font-semibold text-gray-900">Users & Partners</h1>

                <div className="flex items-center gap-2 shrink-0">
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <Filter size={18} className="text-gray-600"/>
                  </button>

                  <button className="p-2 hover:bg-gray-100 rounded">
                    <Search size={18} className="text-gray-600"/>
                  </button>

                  <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 rounded text-sm font-medium text-gray-700">
                    <LayoutGrid size={16}/>
                    Columns
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-6 overflow-x-auto no-scrollbar whitespace-nowrap">
                <button className="pb-2 border-b-2 border-black-600 text-black-600 font-medium text-sm">
                  Users
                </button>
                <button className="pb-2 border-b-2 border-transparent text-gray-600 hover:text-gray-900 text-sm">
                  Profile
                </button>
              </div>
            </div>
          </div>

          {/* Main content children */}
          <div className="flex-1 bg-gray-50 overflow-auto">
            {children}
          </div>

        </div>
      </div>
    </div>
  );
};
