
function DashboardStats({ events, errors }) {
  // Total number of successfully parsed events
  const totalEvents = events.length;

  // Count alert events
  const alertCount = events.filter(
    (item) => item.data.event_type === "alert"
  ).length;

  // Count severity 1 alerts
  const criticalCount = events.filter(
    (item) =>
      item.data.event_type === "alert" &&
      Number(item.data.alert?.severity) === 1
  ).length;

  // Number of malformed JSONL lines
  const invalidLines = errors.length;

  return (
    <section className="row g-3 mb-2 mt-2">

      {/* Total Events */}
      <div className="col-6 col-lg-3">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <h6 className="text-secondary mb-2">
                Total Events
              </h6>
              <i className="bi bi-activity text-primary"></i>
            </div>

            <h3 className="fw-bold mb-0">
              {totalEvents}
            </h3>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="col-6 col-lg-3">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <h6 className="text-secondary mb-2">
                Alerts
              </h6>
              <i className="bi bi-shield-exclamation text-danger"></i>
            </div>

            <h3 className="fw-bold mb-0">
              {alertCount}
            </h3>
          </div>
        </div>
      </div>

      {/* Critical Alerts */}
      <div className="col-6 col-lg-3">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <h6 className="text-secondary mb-2">
                Critical Alerts
              </h6>
              <i className="bi bi-exclamation-triangle-fill text-danger"></i>
            </div>

            <h3 className="fw-bold text-danger mb-0">
              {criticalCount}
            </h3>
          </div>
        </div>
      </div>

      {/* Invalid Lines */}
      <div className="col-6 col-lg-3">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <h6 className="text-secondary mb-2">
                Invalid Lines
              </h6>
              <i className="bi bi-file-earmark-x text-warning"></i>
            </div>

            <h3 className="fw-bold mb-0">
              {invalidLines}
            </h3>
          </div>
        </div>
      </div>

    </section>
  );
}

export default DashboardStats;
