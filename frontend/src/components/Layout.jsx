import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
  { to: '/', label: 'Dashboard', exact: true, icon: (
    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
      <rect x="1" y="1" width="6" height="6" rx="1" fill="currentColor" opacity="0.8"/>
      <rect x="9" y="1" width="6" height="6" rx="1" fill="currentColor" opacity="0.5"/>
      <rect x="1" y="9" width="6" height="6" rx="1" fill="currentColor" opacity="0.5"/>
      <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" opacity="0.8"/>
    </svg>
  )},
  { to: '/resume', label: 'Resume Analyzer', icon: (
    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
      <rect x="2" y="1" width="12" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="5" y1="5" x2="11" y2="5" stroke="currentColor" strokeWidth="1.2"/>
      <line x1="5" y1="8" x2="11" y2="8" stroke="currentColor" strokeWidth="1.2"/>
      <line x1="5" y1="11" x2="9" y2="11" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  )},
  { to: '/skill-gap', label: 'Skill Gap', icon: (
    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )},
  { to: '/jobs', label: 'Job Tracker', icon: (
    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
      <rect x="1" y="5" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M5 5V4a3 3 0 016 0v1" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  )},
];

const aiItems = [
  { to: '/suggestions', label: 'AI Suggestions', icon: (
    <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
      <path d="M8 1l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4L2.2 5.2l4-.6L8 1z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )},
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

  const NavItem = ({ item }) => (
    <NavLink
      to={item.to}
      end={item.exact}
      className={({ isActive }) =>
        `nav-item ${isActive ? 'nav-item-active' : ''}`
      }
    >
      {item.icon}
      {item.label}
    </NavLink>
  );

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[220px] min-w-[220px] bg-surface border-r border-border flex flex-col">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-border">
          <div className="font-mono text-accent text-sm tracking-wide">CAREERAI</div>
          <div className="text-[10px] text-text3 mt-0.5">Intelligence Platform</div>
        </div>

        <nav className="flex-1 py-3 overflow-y-auto">
          <div className="text-[9px] tracking-widest text-text3 px-5 py-3">MAIN</div>
          {navItems.map((item) => <NavItem key={item.to} item={item} />)}
          <div className="text-[9px] tracking-widest text-text3 px-5 py-3 mt-2">AI TOOLS</div>
          {aiItems.map((item) => <NavItem key={item.to} item={item} />)}
        </nav>

        {/* User */}
        <div className="px-5 py-4 border-t border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent2
                            flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate">{user?.name}</div>
              <div className="text-[10px] text-text3 truncate">{user?.email}</div>
            </div>
            <button onClick={handleLogout} title="Logout"
              className="text-text3 hover:text-accent3 transition-colors ml-1">
              <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5">
                <path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3M11 11l3-3-3-3M14 8H6"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto bg-bg">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
