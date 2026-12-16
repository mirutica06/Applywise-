import { useState } from 'react';
import { Bell, Menu, Search, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar({
  pageTitle,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  user,
  onOpenMobileSidebar,
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter((item) => item.unread).length;

  return (
    <header className="navbar">
      <div className="navbar__left">
        <button
          type="button"
          className="navbar__menu-btn"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="navbar__title-group">
          <h2 className="navbar__title">{pageTitle}</h2>
        </div>
      </div>

      <div className="navbar__right">
        <div className="navbar__search">
          <Search
            size={16}
            className="navbar__search-icon"
            aria-hidden="true"
          />
          <input
            type="search"
            className="navbar__search-input"
            placeholder="Search company, role, or status..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search applications"
          />
          {searchQuery && (
            <button
              type="button"
              className="navbar__search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="navbar__notification-wrap">
          <button
            type="button"
            className="navbar__icon-btn"
            onClick={() => setShowNotifications((prev) => !prev)}
            aria-label={`Notifications${
              unreadCount > 0 ? `, ${unreadCount} unread` : ''
            }`}
            aria-expanded={showNotifications}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="navbar__badge" aria-hidden="true">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div
              className="navbar__popover"
              role="region"
              aria-label="Recent notifications"
            >
              <div className="navbar__popover-header">
                <span className="navbar__popover-title">Notifications</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    className="navbar__popover-action"
                    onClick={onMarkAllRead}
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <ul className="navbar__popover-list">
                {notifications.map((item) => (
                  <li
                    key={item.id}
                    className={`navbar__popover-item ${
                      item.unread ? 'navbar__popover-item--unread' : ''
                    }`}
                  >
                    <div className="navbar__popover-item-top">
                      <span className="navbar__popover-item-title">
                        {item.title}
                      </span>
                      <span className="navbar__popover-item-time">
                        {item.time}
                      </span>
                    </div>
                    <p className="navbar__popover-item-detail">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="navbar__profile">
          <div className="navbar__avatar" aria-hidden="true">
            {user.initials}
          </div>
          <div className="navbar__profile-info">
            <span className="navbar__profile-name">{user.name}</span>
            <span className="navbar__profile-role">{user.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
