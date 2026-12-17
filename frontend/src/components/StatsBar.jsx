const StatsBar = ({ stats }) => {
  const activeInterviews = (stats.Assessment || 0) + (stats.Interview || 0);
  const responseRate =
    stats.Total > 0
      ? Math.round(((activeInterviews + (stats.Offer || 0)) / stats.Total) * 100)
      : 0;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span>Total Applications</span>
        <h3>{stats.Total || 0}</h3>
      </div>
      <div className="stat-card" style={{ borderLeftColor: '#f59e0b' }}>
        <span>Assessments / Interviews</span>
        <h3>{activeInterviews}</h3>
      </div>
      <div className="stat-card" style={{ borderLeftColor: '#10b981' }}>
        <span>Offers</span>
        <h3>{stats.Offer || 0}</h3>
      </div>
      <div className="stat-card" style={{ borderLeftColor: '#6366f1' }}>
        <span>Response Rate</span>
        <h3>{responseRate}%</h3>
      </div>
    </div>
  );
};

export default StatsBar;