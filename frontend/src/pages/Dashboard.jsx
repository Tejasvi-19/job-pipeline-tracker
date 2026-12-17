import { useState, useEffect, useCallback } from 'react';
import axiosClient from '../api/axiosClient';
import StatsBar from '../components/StatsBar';
import JobModal from '../components/JobModal';

const STATUSES = ['Wishlist', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({});
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [jobsRes, statsRes] = await Promise.all([
        axiosClient.get('/jobs', {
          params: { status: statusFilter, search: searchQuery },
        }),
        axiosClient.get('/jobs/stats'),
      ]);
      setJobs(jobsRes.data);
      setStats(statsRes.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Error loading applications');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, searchQuery]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSaveJob = async (formData) => {
    if (editingJob) {
      await axiosClient.put(`/jobs/${editingJob._id}`, formData);
    } else {
      await axiosClient.post('/jobs', formData);
    }
    setEditingJob(null);
    fetchData();
  };

  const handleStatusChange = async (jobId, newStatus) => {
    try {
      await axiosClient.put(`/jobs/${jobId}`, { status: newStatus });
      fetchData();
    } catch (err) {
      setError('Failed to update status');
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm('Delete this job application?')) return;
    try {
      await axiosClient.delete(`/jobs/${jobId}`);
      fetchData();
    } catch (err) {
      setError('Failed to delete application');
    }
  };

  const getDeadlineLabel = (dateStr) => {
    if (!dateStr) return null;
    const diffDays = Math.ceil((new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24));
    if (diffDays < 0) return { text: `Deadline passed (${Math.abs(diffDays)}d ago)`, urgent: true };
    if (diffDays <= 3) return { text: `Due in ${diffDays} day(s)!`, urgent: true };
    return { text: `Date: ${new Date(dateStr).toLocaleDateString()}`, urgent: false };
  };

  return (
    <div className="container">
      <StatsBar stats={stats} />

      {error && <div className="error-banner">{error}</div>}

      <div className="toolbar">
        <div className="filters">
          <input
            type="text"
            placeholder="Search company or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Stages</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingJob(null);
            setIsModalOpen(true);
          }}
        >
          + Add Application
        </button>
      </div>

      {loading ? (
        <p>Loading applications...</p>
      ) : jobs.length === 0 ? (
        <div style={{ background: '#fff', padding: '2rem', borderRadius: '8px', textAlign: 'center' }}>
          <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
            No job applications found. Start tracking your pipeline!
          </p>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            + Add Your First Application
          </button>
        </div>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => {
            const deadlineInfo = getDeadlineLabel(job.deadlineDate);
            return (
              <div key={job._id} className="job-card">
                <div>
                  <div className="job-header">
                    <div>
                      <h3 style={{ fontSize: '1.1rem' }}>{job.role}</h3>
                      <p style={{ color: '#374151', fontWeight: 600 }}>{job.company}</p>
                    </div>
                    <span className={`badge badge-${job.status}`}>{job.status}</span>
                  </div>

                  <div className="job-meta" style={{ marginTop: '0.75rem' }}>
                    <span>{job.jobType} • {job.location}</span>
                    {deadlineInfo && (
                      <span className={deadlineInfo.urgent ? 'deadline-urgent' : ''}>
                        {deadlineInfo.text}
                      </span>
                    )}
                    {job.notes && (
                      <p style={{ marginTop: '0.35rem', fontStyle: 'italic' }}>{job.notes}</p>
                    )}
                    {job.jobUrl && (
                      <a
                        href={job.jobUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 600 }}
                      >
                        View Posting ↗
                      </a>
                    )}
                  </div>
                </div>

                <div className="job-actions">
                  <select
                    value={job.status}
                    onChange={(e) => handleStatusChange(job._id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>

                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      className="btn btn-secondary"
                      style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                      onClick={() => {
                        setEditingJob(job);
                        setIsModalOpen(true);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                      onClick={() => handleDelete(job._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <JobModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingJob(null);
        }}
        onSave={handleSaveJob}
        editingJob={editingJob}
      />
    </div>
  );
};

export default Dashboard;