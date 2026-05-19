import { Link, useLocation } from 'react-router-dom';

const tabs = [
  { path: '/', icon: 'home', label: 'Home' },
  { path: '/health', icon: 'rebase_edit', label: 'Health' },
  { path: '/explore', icon: 'explore', label: 'Explore' },
  { path: '/profile', icon: 'person', label: 'Profile' },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <div className="tabbar">
      <nav className="tabbar-inner">
        {tabs.map((tab) => {
          const active = tab.path === '/' ? pathname === '/' : pathname.startsWith(tab.path);
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`tabbar-item ${active ? 'active' : ''}`}
            >
              <span
                className="material-symbols-outlined"
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {tab.icon}
              </span>
              <span className="text-[11px] font-medium leading-4">{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
