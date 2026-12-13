
import EventRow from "./EventRow";

function EventList({
  onFileUpload,
  onResetFilters,
  isLoading,
  errorMessage,
  hasUploadedFile,
  totalEventCount,
  events,
}) {
  if (events.length === 0 && !hasUploadedFile) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-upload fs-2 text-secondary"></i>
        <h6 className="mb-3">Upload an eve.jsonl file to begin</h6>
        <label className="btn btn-primary btn-sm upload-button">
          {isLoading ? "Loading..." : "Upload JSONL"}

          <input
            type="file"
            accept=".jsonl"
            onChange={onFileUpload}
            disabled={isLoading}
            hidden
          />
        </label>

        {errorMessage && (
          <div className="error-message" role="alert">
            {errorMessage}
          </div>
        )}
      </div>
    );
  }

  if (events.length === 0 && totalEventCount === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-search fs-2 text-secondary"></i>
        <h6 className="mt-3">No events were found in this file</h6>
        <p className="text-secondary small mb-0">
          Check the parsing errors below, or upload another log file.
        </p>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-search fs-2 text-secondary"></i>
        <h6 className="mt-3">No events match your filters</h6>
        <p className="text-secondary small mb-3">
          Try changing your filters or reset them to see all events.
        </p>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={onResetFilters}
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="event-list">
      {events.map((item) => (
        <EventRow
          key={item.lineNumber}
          item={item}
        />
      ))}
    </div>
  );
}

export default EventList;
