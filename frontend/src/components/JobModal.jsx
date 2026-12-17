import { useState, useEffect } from 'react';

const STATUSES = ['Wishlist', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];
const JOB_TYPES = ['Internship', 'Full-time', 'Contract'];

const JobModal = ({ isOpen, onClose, onSave, editingJob }) => {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied',
    jobType: 'Internship',
    location: 'Remote',
    deadlineDate: '',
    jobUrl: '',
    notes: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingJob) {
      setFormData({
        company: editingJob.company || '',
        role: editingJob.role || '',
        status: editingJob.status || 'Applied',
        jobType: editingJob.jobType || 'Internship',
        location: editingJob.location || 'Remote',
        deadlineDate: editingJob.deadlineDate
          ? editingJob.deadlineDate.split('T')[0]
          : '',
        jobUrl: editingJob.jobUrl || '',
        notes: editingJob.notes || '',
      });
    } else {
      setFormData({
        company: '',
        role: '',
        status: 'Applied',
        jobType: 'Internship',
        location: 'Remote',
        deadlineDate: '',
        jobUrl: '',
        notes: '',
      });
    }
    setError('');
  }, [editingJob, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.company.trim() || !formData.role.trim()) {
      setError('Company and Role are required.');
      return;
    }
    try {
      await onSave(formData);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save application');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3 style={{ marginBottom: '1rem' }}>
          {editingJob ? 'Edit Application' : 'Add Job Application'}
        </h3>
        {error && <div className="error-banner">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Company *</label>
            <input
              type="text"
              placeholder="e.g., Frigga Cloud Labs"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Role *</label>
            <input
              type="text"
              placeholder="e.g., Software Developer Intern"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Job Type</label>
            <select
              value={formData.jobType}
              onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
            >
              {JOB_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              placeholder="e.g., Remote / Hyderabad"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Deadline / Interview Date</label>
            <input
              type="date"
              value={formData.deadlineDate}
              onChange={(e) => setFormData({ ...formData, deadlineDate: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Job Link (Optional)</label>
            <input
              type="url"
              placeholder="https://..."
              value={formData.jobUrl}
              onChange={(e) => setFormData({ ...formData, jobUrl: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Notes</label>
            <textarea
              rows="3"
              placeholder="Referral info, tech stack, assessment notes..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingJob ? 'Update' : 'Save Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobModal;