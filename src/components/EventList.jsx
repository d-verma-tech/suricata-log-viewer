
import { useRef, useState } from "react";
import EventRow from "./EventRow";

function EventList({
  onFileUpload,
  onFileDrop,
  onResetFilters,
  isLoading,
  errorMessage,
  hasUploadedFile,
  totalEventCount,
  events,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  if (events.length === 0 && !hasUploadedFile) {
    return (
      <>
        <section
          className={`upload-dropzone${isDragging ? " is-dragging" : ""}`}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsDragging(false);
            }
          }}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            onFileDrop(event.dataTransfer.files?.[0]);
          }}
        >
          <div className="upload-icon" aria-hidden="true">
            <i className="bi bi-upload"></i>
          </div>
          <h3>Drop an eve.jsonl file to begin</h3>
          <p>or choose a file from your computer</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".jsonl"
            onChange={onFileUpload}
            disabled={isLoading}
            className="visually-hidden"
          />
          <button
            type="button"
            className="landing-upload-button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading}
          >
            <i className="bi bi-plus-lg" aria-hidden="true"></i>
            {isLoading ? "Loading..." : "Upload JSONL"}
          </button>
          <p className="upload-note">
            Accepts <code>.jsonl</code> files · Parsed on this device
          </p>
          {errorMessage && (
            <div className="error-message" role="alert">
              {errorMessage}
            </div>
          )}
        </section>

        <div className="landing-features">
          <div className="landing-feature">
            <span className="feature-icon" aria-hidden="true">
              <i className="bi bi-activity"></i>
            </span>
            <div>
              <strong>Monitor</strong>
              <p>See alerts and anomalies as they happened</p>
            </div>
          </div>
          <div className="landing-feature">
            <span className="feature-icon" aria-hidden="true">
              <i className="bi bi-funnel"></i>
            </span>
            <div>
              <strong>Filter</strong>
              <p>Narrow by type, severity, host or port</p>
            </div>
          </div>
          <div className="landing-feature">
            <span className="feature-icon" aria-hidden="true">
              <i className="bi bi-search"></i>
            </span>
            <div>
              <strong>Investigate</strong>
              <p>Open any event to inspect its raw JSON</p>
            </div>
          </div>
        </div>
      </>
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
