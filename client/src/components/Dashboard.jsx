import {
  Award,
  Briefcase,
  CalendarCheck2,
  Clock,
  Plus,
} from 'lucide-react';
import ActivityChart from './ActivityChart';
import RecentApplications from './RecentApplications';
import StatCard from './StatCard';
import UpcomingInterviews from './UpcomingInterviews';
import './Dashboard.css';

export default function Dashboard({
  applications,
  interviews,
  activityData,
  onOpenAddModal,
  onSelectApplication,
  onDeleteApplication,
  onAdvanceStatus,
  onNavigate,
}) {
  const totalCount = applications.length;
  const underReviewCount = applications.filter(
    (app) => app.status === 'Under Review'
  ).length;
  const interviewCount = applications.filter(
    (app) => app.status === 'Interview'
  ).length;
  const offerCount = applications.filter(
    (app) => app.status === 'Offer Received'
  ).length;

  return (
    <div className="dashboard">
      <section className="dashboard__welcome" aria-labelledby="welcome-heading">
        <div className="dashboard__welcome-text">
          <h1 id="welcome-heading" className="dashboard__heading">
            Good morning, welcome back!
          </h1>
          <p className="dashboard__description">
            Stay on top of your internship and full-time applications. You have{' '}
            <strong>{interviews.length} upcoming interviews</strong> and{' '}
            <strong>{underReviewCount} applications</strong> currently under
            review.
          </p>
        </div>

        <button
          type="button"
          className="dashboard__cta-btn"
          onClick={onOpenAddModal}
        >
          <Plus size={17} strokeWidth={2.4} aria-hidden="true" />
          <span>Add Application</span>
        </button>
      </section>

      <section
        className="dashboard__stats-grid"
        aria-label="Application summary statistics"
      >
        <StatCard
          title="Total Applications"
          value={totalCount}
          icon={Briefcase}
          trend="+3 this week"
          tone="purple"
          caption="Active cycle submissions"
        />
        <StatCard
          title="Under Review"
          value={underReviewCount}
          icon={Clock}
          trend="In progress"
          tone="amber"
          caption="Awaiting recruiter response"
        />
        <StatCard
          title="Interviews"
          value={interviewCount}
          icon={CalendarCheck2}
          trend={`${interviews.length} scheduled`}
          tone="indigo"
          caption="Technical & behavioral rounds"
        />
        <StatCard
          title="Offers Received"
          value={offerCount}
          icon={Award}
          trend="1 pending review"
          tone="emerald"
          caption="Internship & new grad offers"
        />
      </section>

      <div className="dashboard__middle-grid">
        <ActivityChart data={activityData} applications={applications} />
        <UpcomingInterviews
          interviews={interviews}
          onViewAll={() => onNavigate('interviews')}
        />
      </div>

      <RecentApplications
        applications={applications}
        onSelectApplication={onSelectApplication}
        onDeleteApplication={onDeleteApplication}
        onAdvanceStatus={onAdvanceStatus}
        limit={6}
      />
    </div>
  );
}
