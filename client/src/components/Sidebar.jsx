import {
  Briefcase,
  CalendarClock,
  Kanban,
  LayoutDashboard,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import './Sidebar.css';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'applications', label: 'My Applications', icon: Briefcase },
  { id: 'pipeline', label: 'Application Pipeline', icon: Kanban },
  { id: 'interviews', label: 'Interview Tracker', icon: CalendarClock },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({
  activePage,
  onSelectPage,
  totalApplications,
  isMobileOpen,
  onCloseMobile,
}) {
  const handleNavClick = (pageId) => {
    onSelectPage(pageId);
    onCloseMobile();
  };

  const monthlyGoal = 12;
  const progressPercent = Math.min(
    100,
    Math.round((totalApplications / monthlyGoal) * 100)
  );

  return (
    <>
      {isMobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isMobileOpen ? 'sidebar--open' : ''}`}
        aria-label="Primary Navigation"
      >
        <div className="sidebar__header">
          <button
            type="button"
            className="sidebar__brand"
            onClick={() => handleNavClick('dashboard')}
          >
            <span className="sidebar__logo-mark" aria-hidden="true">
              <Sparkles size={18} strokeWidth={2.2} />
            </span>
            <span className="sidebar__brand-text">
              <span className="sidebar__brand-name">ApplyWise</span>
              <span className="sidebar__brand-tag">Student Workspace</span>
            </span>
          </button>

          <button
            type="button"
            className="sidebar__close-btn"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar__nav">
          <p className="sidebar__section-label">Workspace</p>
          <ul className="sidebar__nav-list">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`sidebar__nav-link ${
                      isActive ? 'sidebar__nav-link--active' : ''
                    }`}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon size={18} strokeWidth={isActive ? 2.2 : 1.9} />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__goal-card">
            <div className="sidebar__goal-header">
              <span className="sidebar__goal-title">Cycle Goal</span>
              <span className="sidebar__goal-count">
                {totalApplications}/{monthlyGoal}
              </span>
            </div>
            <div
              className="sidebar__goal-track"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Monthly application goal progress"
            >
              <div
                className="sidebar__goal-fill"
                style={{ inlineSize: `${progressPercent}%` }}
              />
            </div>
            <p className="sidebar__goal-caption">
              {totalApplications >= monthlyGoal
                ? 'Target reached for this cycle!'
                : `${monthlyGoal - totalApplications} more applications to hit your target`}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
