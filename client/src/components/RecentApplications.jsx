import { useState } from 'react';
import { ArrowUpRight, Eye, Trash2 } from 'lucide-react';
import './RecentApplications.css';

const STATUS_CLASS_MAP = {
  Applied: 'status-pill--applied',
  'Under Review': 'status-pill--review',
  Interview: 'status-pill--interview',
  'Offer Received': 'status-pill--offer',
  Rejected: 'status-pill--rejected',
};

const FILTER_TABS = [
  'All',
  'Applied',
  'Under Review',
  'Interview',
  'Offer Received',
];

function formatDate(dateString) {
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function RecentApplications({
  applications,
  onSelectApplication,
  onDeleteApplication,
  onAdvanceStatus,
  title = 'Recent Applications',
  showFilters = true,
  limit,
}) {
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered =
    statusFilter === 'All'
      ? applications
      : applications.filter((app) => app.status === statusFilter);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="recent-apps" aria-labelledby="recent-apps-heading">
      <div className="recent-apps__header">
        <div>
          <h3 id="recent-apps-heading" className="recent-apps__title">
            {title}
          </h3>
          <p className="recent-apps__subtitle">
            Showing {displayed.length} of {filtered.length} tracked applications
          </p>
        </div>

        {showFilters && (
          <div
            className="recent-apps__filters"
            role="group"
            aria-label="Filter applications by status"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`recent-apps__filter-btn ${
                  statusFilter === tab ? 'recent-apps__filter-btn--active' : ''
                }`}
                onClick={() => setStatusFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="recent-apps__table-wrap">
        <table className="recent-apps__table">
          <thead>
            <tr>
              <th scope="col">Company</th>
              <th scope="col">Position</th>
              <th scope="col">Date Applied</th>
              <th scope="col">Status</th>
              <th scope="col" className="recent-apps__th-actions">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {displayed.length === 0 ? (
              <tr>
                <td colSpan={5} className="recent-apps__empty">
                  No applications match the current filter or search query.
                </td>
              </tr>
            ) : (
              displayed.map((app) => (
                <tr key={app.id}>
                  <td>
                    <div className="recent-apps__company">
                      <span
                        className="recent-apps__company-badge"
                        style={{ backgroundColor: app.brandColor }}
                        aria-hidden="true"
                      >
                        {app.companyInitials}
                      </span>
                      <div className="recent-apps__company-meta">
                        <span className="recent-apps__company-name">
                          {app.company}
                        </span>
                        <span className="recent-apps__company-location">
                          {app.location}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="recent-apps__position-meta">
                      <span className="recent-apps__position">
                        {app.position}
                      </span>
                      <span className="recent-apps__type">{app.type}</span>
                    </div>
                  </td>

                  <td className="recent-apps__date">
                    {formatDate(app.dateApplied)}
                  </td>

                  <td>
                    <span
                      className={`status-pill ${
                        STATUS_CLASS_MAP[app.status] || ''
                      }`}
                    >
                      {app.status}
                    </span>
                  </td>

                  <td className="recent-apps__actions-cell">
                    <div className="recent-apps__actions">
                      <button
                        type="button"
                        className="recent-apps__action-btn"
                        onClick={() => onSelectApplication(app)}
                        title="View details"
                        aria-label={`View ${app.company} ${app.position} details`}
                      >
                        <Eye size={15} />
                      </button>

                      {app.status !== 'Offer Received' &&
                        app.status !== 'Rejected' && (
                          <button
                            type="button"
                            className="recent-apps__action-btn recent-apps__action-btn--advance"
                            onClick={() => onAdvanceStatus(app.id)}
                            title="Advance to next stage"
                            aria-label={`Advance ${app.company} application stage`}
                          >
                            <ArrowUpRight size={15} />
                          </button>
                        )}

                      <button
                        type="button"
                        className="recent-apps__action-btn recent-apps__action-btn--danger"
                        onClick={() => onDeleteApplication(app.id)}
                        title="Remove application"
                        aria-label={`Remove ${app.company} application`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
