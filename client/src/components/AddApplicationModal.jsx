import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import './AddApplicationModal.css';

const BRAND_COLORS = ['#6d28d9', '#4f46e5', '#0f172a', '#2563eb', '#059669'];

const INITIAL_FORM = {
  company: '',
  position: '',
  location: 'Remote',
  type: 'Internship',
  dateApplied: '2026-12-13',
  status: 'Applied',
  compensation: '',
  notes: '',
};

export default function AddApplicationModal({ isOpen, onClose, onAdd }) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const companyName = form.company.trim();
    const positionTitle = form.position.trim();
    if (!companyName || !positionTitle) return;

    const initials = companyName
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const colorIndex = companyName.length % BRAND_COLORS.length;

    onAdd({
      id: `app-${Date.now()}`,
      company: companyName,
      companyInitials: initials || 'AW',
      brandColor: BRAND_COLORS[colorIndex],
      position: positionTitle,
      location: form.location.trim() || 'Remote',
      type: form.type,
      dateApplied: form.dateApplied,
      status: form.status,
      compensation: form.compensation.trim() || 'TBD',
      notes: form.notes.trim() || 'Added during this session.',
    });

    setForm(INITIAL_FORM);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="app-modal"
      aria-labelledby="add-app-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={handleBackdropClick}
    >
      <div className="app-modal__panel">
        <div className="app-modal__header">
          <div>
            <h1 id="add-app-modal-title" className="app-modal__title">
              Add Application
            </h1>
            <p className="app-modal__subtitle">
              Log a new internship or job application to your tracker.
            </p>
          </div>
          <button
            type="button"
            className="app-modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form className="app-modal__form" onSubmit={handleSubmit}>
          <div className="app-modal__grid">
            <label className="app-modal__field">
              <span>Company *</span>
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="e.g., Anthropic"
                required
                autoFocus
              />
            </label>

            <label className="app-modal__field">
              <span>Position *</span>
              <input
                type="text"
                name="position"
                value={form.position}
                onChange={handleChange}
                placeholder="e.g., Software Engineer Intern"
                required
              />
            </label>

            <label className="app-modal__field">
              <span>Location</span>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g., San Francisco, CA · Hybrid"
              />
            </label>

            <label className="app-modal__field">
              <span>Opportunity Type</span>
              <select name="type" value={form.type} onChange={handleChange}>
                <option value="Internship">Internship</option>
                <option value="Full-Time">Full-Time</option>
                <option value="Co-op">Co-op</option>
              </select>
            </label>

            <label className="app-modal__field">
              <span>Date Applied</span>
              <input
                type="date"
                name="dateApplied"
                value={form.dateApplied}
                onChange={handleChange}
                required
              />
            </label>

            <label className="app-modal__field">
              <span>Current Status</span>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="Applied">Applied</option>
                <option value="Under Review">Under Review</option>
                <option value="Interview">Interview</option>
                <option value="Offer Received">Offer Received</option>
              </select>
            </label>
          </div>

          <label className="app-modal__field">
            <span>Compensation (Optional)</span>
            <input
              type="text"
              name="compensation"
              value={form.compensation}
              onChange={handleChange}
              placeholder="e.g., $55/hr"
            />
          </label>

          <label className="app-modal__field">
            <span>Notes (Optional)</span>
            <textarea
              name="notes"
              rows={3}
              value={form.notes}
              onChange={handleChange}
              placeholder="Recruiter contact, referral details, or assessment link..."
            />
          </label>

          <div className="app-modal__footer">
            <button
              type="button"
              className="app-modal__btn app-modal__btn--secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="app-modal__btn app-modal__btn--primary"
            >
              Save Application
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
