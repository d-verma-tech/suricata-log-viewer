
function EventToolbar({
  eventTypes,
  selectedType,
  onTypeChange,
  selectedSeverity,
  onSeverityChange,
  sortOrder,
  onSortChange,
  onReset,
  visibleEventCount,
  totalEventCount,
}) {
  return (
    <div className="event-toolbar">
      {/* Event type filter */}
      <div>
        <label className="form-label small" htmlFor="event-type-filter">
          Event type
        </label>
        <select
          id="event-type-filter"
          className="form-select form-select-sm"
          value={selectedType}
          onChange={(event) => onTypeChange(event.target.value)}
        >
          <option value="all">All Events</option>

          {eventTypes.map((type) => (
            <option key={type} value={type}>
              {type.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Severity filter */}
      <div>
        <label className="form-label small" htmlFor="severity-filter">
          Severity
        </label>
        <select
          id="severity-filter"
          className="form-select form-select-sm"
          value={selectedSeverity}
          onChange={(event) => onSeverityChange(event.target.value)}
        >
          <option value="all">All Severities</option>
          <option value="1">Critical</option>
          <option value="2">High</option>
          <option value="3">Medium</option>
          <option value="4">Low</option>
          <option value="unknown">Unknown Severity</option>
          <option value="other">Other Values</option>
        </select>
      </div>

      {/* Sorting */}
      <div>
        <label className="form-label small" htmlFor="sort-order">
          Sort order
        </label>
        <select
          id="sort-order"
          className="form-select form-select-sm"
          value={sortOrder}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Reset filters */}
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm reset-filters-button"
        onClick={onReset}
      >
        <i className="bi bi-arrow-counterclockwise me-1" aria-hidden="true"></i>
        Reset Filters
      </button>
      <span className="event-count">
        Showing {visibleEventCount} of {totalEventCount}
      </span>
    </div>
  );
}

export default EventToolbar;
