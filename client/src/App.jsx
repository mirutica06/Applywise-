import { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import AddApplicationModal from './components/AddApplicationModal';
import ApplicationDetailModal from './components/ApplicationDetailModal';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import RecentApplications from './components/RecentApplications';
import Sidebar from './components/Sidebar';
import UpcomingInterviews from './components/UpcomingInterviews';
import {
  NOTIFICATIONS,
  UPCOMING_INTERVIEWS,
  USER_PROFILE,
  WEEKLY_ACTIVITY,
} from './data/sampleData';
import './App.css';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  applications: 'My Applications',
  pipeline: 'Application Pipeline',
  interviews: 'Interview Tracker',
  settings: 'Settings',
};

const NEXT_STAGE = {
  Applied: 'Under Review',
  'Under Review': 'Interview',
  Interview: 'Offer Received',
};

const PIPELINE_STAGES = [
  'Applied',
  'Under Review',
  'Interview',
  'Offer Received',
];

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const API_URL = 'http://localhost:5000/api/applications';

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setIsLoading(true);

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Failed to fetch applications');
        }

        const data = await response.json();

        setApplications(
          data.map((app) => ({
            ...app,
            id: app._id,
          }))
        );

        setApiError('');
      } catch (error) {
        console.error(error);
        setApiError('Unable to load applications. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const filteredApplications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return applications;

    return applications.filter(
      (app) =>
        app.company.toLowerCase().includes(query) ||
        app.position.toLowerCase().includes(query) ||
        app.status.toLowerCase().includes(query) ||
        app.location.toLowerCase().includes(query)
    );
  }, [applications, searchQuery]);

  const selectedApplication = useMemo(
    () => applications.find((app) => app.id === selectedAppId) || null,
    [applications, selectedAppId]
  );

  const handleAddApplication = async (newApp) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newApp),
    });

    if (!response.ok) {
      throw new Error('Failed to save application');
    }

    const savedApp = await response.json();

    setApplications((prev) => [
      { ...savedApp, id: savedApp._id },
      ...prev,
    ]);

    setApiError('');
  } catch (error) {
    console.error(error);
    setApiError('Unable to save application. Please try again.');
    throw error;
  }
};

const handleDeleteApplication = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete application');
    }

    setApplications((prev) =>
      prev.filter((app) => app.id !== id)
    );

    if (selectedAppId === id) {
      setSelectedAppId(null);
    }

    setApiError('');
  } catch (error) {
    console.error(error);
    setApiError('Unable to delete application. Please try again.');
  }
};

  const handleAdvanceStatus = async (id) => {
  const application = applications.find((app) => app.id === id);
  if (!application) return;

  const nextStatus = NEXT_STAGE[application.status];
  if (!nextStatus) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status: nextStatus }),
    });

    if (!response.ok) {
      throw new Error('Failed to update status');
    }

    const updatedApp = await response.json();

    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? { ...updatedApp, id: updatedApp._id }
          : app
      )
    );

    setApiError('');
  } catch (error) {
    console.error(error);
    setApiError('Unable to update application status.');
  }
};

  const handleStatusChange = async (id, status) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      throw new Error('Failed to update status');
    }

    const updatedApp = await response.json();

    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? { ...updatedApp, id: updatedApp._id }
          : app
      )
    );

    setApiError('');
  } catch (error) {
    console.error(error);
    setApiError('Unable to change application status.');
  }
};

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const renderMainContent = () => {
    if (activePage === 'dashboard') {
      return (
        <Dashboard
          applications={filteredApplications}
          interviews={UPCOMING_INTERVIEWS}
          activityData={WEEKLY_ACTIVITY}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          onSelectApplication={(app) => setSelectedAppId(app.id)}
          onDeleteApplication={handleDeleteApplication}
          onAdvanceStatus={handleAdvanceStatus}
          onNavigate={setActivePage}
        />
      );
    }

    if (activePage === 'applications') {
      return (
        <div>
          <div className="view-header">
            <div>
              <h1 className="view-header__title">My Applications</h1>
              <p className="view-header__subtitle">
                Manage and update all your submitted internship and job
                applications.
              </p>
            </div>
            <button
              type="button"
              className="view-primary-btn"
              onClick={() => setIsAddModalOpen(true)}
            >
              <Plus size={16} aria-hidden="true" />
              <span>Add Application</span>
            </button>
          </div>

          <RecentApplications
            applications={filteredApplications}
            onSelectApplication={(app) => setSelectedAppId(app.id)}
            onDeleteApplication={handleDeleteApplication}
            onAdvanceStatus={handleAdvanceStatus}
            title="All Applications"
          />
        </div>
      );
    }

    if (activePage === 'pipeline') {
      return (
        <div>
          <div className="view-header">
            <div>
              <h1 className="view-header__title">Application Pipeline</h1>
              <p className="view-header__subtitle">
                Track how your applications move across each recruiting stage.
              </p>
            </div>
            <button
              type="button"
              className="view-primary-btn"
              onClick={() => setIsAddModalOpen(true)}
            >
              <Plus size={16} aria-hidden="true" />
              <span>Add Application</span>
            </button>
          </div>

          <div className="pipeline-grid">
            {PIPELINE_STAGES.map((stage) => {
              const stageApps = filteredApplications.filter(
                (app) => app.status === stage
              );
              return (
                <section key={stage} className="pipeline-col">
                  <div className="pipeline-col__header">
                    <h2 className="pipeline-col__title">{stage}</h2>
                    <span className="pipeline-col__count">
                      {stageApps.length}
                    </span>
                  </div>

                  {stageApps.length === 0 ? (
                    <p className="pipeline-empty">No applications here</p>
                  ) : (
                    stageApps.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        className="pipeline-card"
                        onClick={() => setSelectedAppId(app.id)}
                      >
                        <span className="pipeline-card__company">
                          {app.company}
                        </span>
                        <span className="pipeline-card__role">
                          {app.position}
                        </span>
                        <span className="pipeline-card__meta">
                          {app.location}
                        </span>
                      </button>
                    ))
                  )}
                </section>
              );
            })}
          </div>
        </div>
      );
    }

    if (activePage === 'interviews') {
      return (
        <div>
          <div className="view-header">
            <div>
              <h1 className="view-header__title">Interview Tracker</h1>
              <p className="view-header__subtitle">
                Review upcoming rounds, interviewers, and preparation readiness.
              </p>
            </div>
          </div>

          <UpcomingInterviews interviews={UPCOMING_INTERVIEWS} />
        </div>
      );
    }

    return (
      <div>
        <div className="view-header">
          <div>
            <h1 className="view-header__title">Settings</h1>
            <p className="view-header__subtitle">
              Student profile and workspace preferences (sample UI preview).
            </p>
          </div>
        </div>

        <section className="settings-card" aria-label="Workspace settings">
          <div className="settings-row">
            <div>
              <p className="settings-row__label">Student Name</p>
              <p className="settings-row__desc">
                Displayed across your ApplyWise workspace
              </p>
            </div>
            <span className="settings-row__value">{USER_PROFILE.name}</span>
          </div>

          <div className="settings-row">
            <div>
              <p className="settings-row__label">Academic Program</p>
              <p className="settings-row__desc">
                Major and expected graduation year
              </p>
            </div>
            <span className="settings-row__value">{USER_PROFILE.role}</span>
          </div>

          <div className="settings-row">
            <div>
              <p className="settings-row__label">University Email</p>
              <p className="settings-row__desc">
                Used for recruiting reminders and interview digests
              </p>
            </div>
            <span className="settings-row__value">{USER_PROFILE.email}</span>
          </div>

          <div className="settings-row">
            <div>
              <p className="settings-row__label">Target Role</p>
              <p className="settings-row__desc">
                Primary internship or new-grad focus
              </p>
            </div>
            <span className="settings-row__value">
              {USER_PROFILE.targetRole}
            </span>
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onSelectPage={setActivePage}
        totalApplications={applications.length}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="app-main">
        <Navbar
          pageTitle={PAGE_TITLES[activePage] || 'Dashboard'}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          user={USER_PROFILE}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />

        <main className="app-content">
  {isLoading ? (
    <p>Loading your applications...</p>
  ) : (
    <>
      {apiError && (
        <p style={{ color: 'red', padding: '12px' }}>
          {apiError}
        </p>
      )}
      {renderMainContent()}
    </>
  )}
</main>
      </div>

      <AddApplicationModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddApplication}
      />

      <ApplicationDetailModal
        application={selectedApplication}
        onClose={() => setSelectedAppId(null)}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}
