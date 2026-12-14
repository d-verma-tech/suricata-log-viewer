function DashboardStats({
  totalEvents,
  alertCount,
  criticalCount,
  invalidLines,
}) {
  const stats = [
    {
      label: "Total events",
      value: totalEvents,
      icon: "bi-activity",
      tone: "blue",
    },
    {
      label: "Alerts",
      value: alertCount,
      icon: "bi-shield",
      tone: "red",
    },
    {
      label: "Critical alerts",
      value: criticalCount,
      icon: "bi-exclamation-triangle",
      tone: "critical",
    },
    {
      label: "Invalid lines",
      value: invalidLines,
      icon: "bi-file-earmark-x",
      tone: "amber",
    },
  ];

  return (
    <section className="dashboard-stats" aria-label="Event summary">
      {stats.map(({ label, value, icon, tone }) => (
        <article className={`stat-card stat-card-${tone}`} key={label}>
          <div className="stat-copy">
            <h3>{label}</h3>
            <strong>{value}</strong>
          </div>
          <span className="stat-icon" aria-hidden="true">
            <i className={`bi ${icon}`}></i>
          </span>
        </article>
      ))}
    </section>
  );
}

export default DashboardStats;
