import { TrendingUp } from 'lucide-react';
import './ActivityChart.css';

export default function ActivityChart({ data, applications }) {
  const maxVal = Math.max(
    ...data.map((d) => Math.max(d.applications, d.responses)),
    1
  );

  const totalSent = data.reduce((sum, item) => sum + item.applications, 0);
  const totalResponses = data.reduce((sum, item) => sum + item.responses, 0);
  const responseRate =
    totalSent > 0 ? Math.round((totalResponses / totalSent) * 100) : 0;

  const statusCounts = {
    Applied: applications.filter((a) => a.status === 'Applied').length,
    'Under Review': applications.filter((a) => a.status === 'Under Review')
      .length,
    Interview: applications.filter((a) => a.status === 'Interview').length,
    'Offer Received': applications.filter((a) => a.status === 'Offer Received')
      .length,
  };

  return (
    <section
      className="activity-card"
      aria-labelledby="activity-chart-heading"
    >
      <div className="activity-card__header">
        <div>
          <h3 id="activity-chart-heading" className="activity-card__title">
            Application Activity
          </h3>
          <p className="activity-card__subtitle">
            Weekly applications submitted vs. recruiter responses
          </p>
        </div>

        <div className="activity-card__metric-pill">
          <TrendingUp size={14} aria-hidden="true" />
          <span>{responseRate}% response rate</span>
        </div>
      </div>

      <div className="activity-card__legend">
        <span className="activity-card__legend-item">
          <span className="activity-card__dot activity-card__dot--purple" />
          Applications Sent ({totalSent})
        </span>
        <span className="activity-card__legend-item">
          <span className="activity-card__dot activity-card__dot--navy" />
          Responses ({totalResponses})
        </span>
      </div>

      <div
        className="activity-chart"
        role="img"
        aria-label="Bar chart showing weekly application submissions and recruiter responses over six weeks"
      >
        {data.map((item) => {
          const appHeight = Math.round((item.applications / maxVal) * 100);
          const respHeight = Math.round((item.responses / maxVal) * 100);

          return (
            <div key={item.label} className="activity-chart__group">
              <div className="activity-chart__bars">
                <div
                  className="activity-chart__bar activity-chart__bar--purple"
                  style={{ blockSize: `${appHeight}%` }}
                  title={`${item.period}: ${item.applications} applications`}
                >
                  <span className="activity-chart__bar-val">
                    {item.applications}
                  </span>
                </div>
                <div
                  className="activity-chart__bar activity-chart__bar--navy"
                  style={{ blockSize: `${respHeight}%` }}
                  title={`${item.period}: ${item.responses} responses`}
                >
                  <span className="activity-chart__bar-val">
                    {item.responses}
                  </span>
                </div>
              </div>
              <span className="activity-chart__label">{item.label}</span>
            </div>
          );
        })}
      </div>

      <div className="activity-card__breakdown">
        <div className="activity-card__breakdown-item">
          <span className="activity-card__breakdown-label">Applied</span>
          <strong className="activity-card__breakdown-num">
            {statusCounts.Applied}
          </strong>
        </div>
        <div className="activity-card__breakdown-item">
          <span className="activity-card__breakdown-label">Under Review</span>
          <strong className="activity-card__breakdown-num">
            {statusCounts['Under Review']}
          </strong>
        </div>
        <div className="activity-card__breakdown-item">
          <span className="activity-card__breakdown-label">Interviews</span>
          <strong className="activity-card__breakdown-num">
            {statusCounts.Interview}
          </strong>
        </div>
        <div className="activity-card__breakdown-item">
          <span className="activity-card__breakdown-label">Offers</span>
          <strong className="activity-card__breakdown-num">
            {statusCounts['Offer Received']}
          </strong>
        </div>
      </div>
    </section>
  );
}
