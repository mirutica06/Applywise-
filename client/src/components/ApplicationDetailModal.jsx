import { useEffect, useRef } from 'react';
import { Briefcase, Calendar, DollarSign, MapPin, X } from 'lucide-react';
import './AddApplicationModal.css';

const STATUS_OPTIONS = [
  'Applied',
  'Under Review',
  'Interview',
  'Offer Received',
  'Rejected',
];

export default function ApplicationDetailModal({
  application,
  onClose,
  onStatusChange,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (application && !dialog.open) {
      dialog.showModal();
    } else if (!application && dialog.open) {
      dialog.close();
    }
  }, [application]);

  const handleBackdropClick = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (clickedOutside) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="app-modal"
      aria-labelledby="detail-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={handleBackdropClick}
    >
      {application && (
        <div className="app-modal__panel">
          <div className="app-modal__header">
            <div>
              <h1 id="detail-modal-title" className="app-modal__title">
                {application.company}
              </h1>
              <p className="app-modal__subtitle">{application.position}</p>
            </div>
            <button
              type="button"
              className="app-modal__close"
              onClick={onClose}
              aria-label="Close application details"
            >
              <X size={18} />
            </button>
          </div>

          <div className="app-modal__grid">
            <div className="app-modal__field">
              <span>Location</span>
              <p className="detail-meta-line">
                <MapPin size={14} aria-hidden="true" />
                {application.location}
              </p>
            </div>

            <div className="app-modal__field">
              <span>Opportunity Type</span>
              <p className="detail-meta-line">
                <Briefcase size={14} aria-hidden="true" />
                {application.type}
              </p>
            </div>

            <div className="app-modal__field">
              <span>Date Applied</span>
              <p className="detail-meta-line">
                <Calendar size={14} aria-hidden="true" />
                {application.dateApplied}
              </p>
            </div>

            <div className="app-modal__field">
              <span>Compensation</span>
              <p className="detail-meta-line">
                <DollarSign size={14} aria-hidden="true" />
                {application.compensation || 'TBD'}
              </p>
            </div>
          </div>

          <label className="app-modal__field">
            <span>Application Status</span>
            <select
              value={application.status}
              onChange={(e) => onStatusChange(application.id, e.target.value)}
              autoFocus
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <div className="app-modal__field">
            <span>Notes</span>
            <p className="detail-notes-box">
              {application.notes || 'No notes recorded yet.'}
            </p>
          </div>

          <div className="app-modal__footer">
            <button
              type="button"
              className="app-modal__btn app-modal__btn--primary"
              onClick={onClose}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
