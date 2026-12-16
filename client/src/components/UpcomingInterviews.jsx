import { Calendar, Clock, Video } from 'lucide-react';
import './UpcomingInterviews.css';

export default function UpcomingInterviews({ interviews, onViewAll }) {
  return (
    <section
      className="interviews-card"
      aria-labelledby="upcoming-interviews-heading"
    >
      <div className="interviews-card__header">
        <div>
          <h3
            id="upcoming-interviews-heading"
            className="interviews-card__title"
          >
            Upcoming Interviews
          </h3>
          <p className="interviews-card__subtitle">
            {interviews.length} scheduled this week
          </p>
        </div>

        {onViewAll && (
          <button
            type="button"
            className="interviews-card__link-btn"
            onClick={onViewAll}
          >
            View all
          </button>
        )}
      </div>

      <ul className="interviews-card__list">
        {interviews.map((interview) => (
          <li key={interview.id} className="interviews-card__item">
            <div className="interviews-card__top">
              <div className="interviews-card__company">
                <span
                  className="interviews-card__badge"
                  style={{ backgroundColor: interview.brandColor }}
                  aria-hidden="true"
                >
                  {interview.companyInitials}
                </span>
                <div>
                  <h4 className="interviews-card__company-name">
                    {interview.company}
                  </h4>
                  <p className="interviews-card__round">{interview.round}</p>
                </div>
              </div>

              <span
                className={`interviews-card__prep ${
                  interview.prepStatus === 'Ready'
                    ? 'interviews-card__prep--ready'
                    : 'interviews-card__prep--progress'
                }`}
              >
                {interview.prepStatus}
              </span>
            </div>

            <div className="interviews-card__meta">
              <span className="interviews-card__meta-item">
                <Calendar size={13} aria-hidden="true" />
                {interview.date}
              </span>
              <span className="interviews-card__meta-item">
                <Clock size={13} aria-hidden="true" />
                {interview.time}
              </span>
              <span className="interviews-card__meta-item">
                <Video size={13} aria-hidden="true" />
                {interview.format}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
