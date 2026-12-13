
import { useState } from "react";
import { formatTimestamp } from "../utils/formatTimestamp";
import { formatEndpoint } from "../utils/formatEndpoint";
import { formatEventSummary } from "../utils/formatEventSummary";
import { getSeverityInfo } from "../utils/getSeverityInfo";

function EventRow({ item }) {
  const [showDetails, setShowDetails] = useState(false);

  const event = item.data;
  const eventType = event.event_type ?? "unknown";

  const source = formatEndpoint(event.src_ip, event.src_port);
  const destination = formatEndpoint(event.dest_ip, event.dest_port);

  const severity =
    eventType === "alert"
      ? getSeverityInfo(event.alert?.severity)
      : null;

  const metadata = [
    event.proto && { label: "Protocol", value: event.proto },
    event.in_iface && { label: "Interface", value: event.in_iface },
    event.flow_id != null && {
      label: "Flow ID",
      value: event.flow_id,
    },
  ].filter(Boolean);

  return (
    <article className="event-row">
      {/* Header */}
      <div className="event-row-header">
        <div className="event-labels">
          <span className={`event-type event-type-${eventType}`}>
            {eventType.toUpperCase()}
          </span>

          {severity && (
            <span className={`severity-badge ${severity.className}`}>
              {severity.label}
            </span>
          )}
        </div>

        <span className="event-timestamp">
          <i className="bi bi-clock me-1"></i>
          {formatTimestamp(event.timestamp)}
        </span>
      </div>

      {/* Main event description */}
      <div className="event-summary">
        {formatEventSummary(event)}
      </div>

      {/* Network flow */}
      {(event.src_ip || event.dest_ip) && (
        <div className="event-network">
          <div className="network-endpoint">
            <span className="endpoint-label">SOURCE</span>
            <strong>{source}</strong>
          </div>

          <div className="network-arrow">
            <i className="bi bi-arrow-right"></i>
          </div>

          <div className="network-endpoint">
            <span className="endpoint-label">DESTINATION</span>
            <strong>{destination}</strong>
          </div>
        </div>
      )}

      {/* Metadata */}
      {metadata.length > 0 && (
        <div className="event-metadata">
          {metadata.map(({ label, value }) => (
            <div className="metadata-item" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      )}

      {/* Raw JSON toggle */}
      <div className="event-row-footer">
        <button
          type="button"
          className="raw-event-button"
          onClick={() => setShowDetails((previous) => !previous)}
          aria-expanded={showDetails}
          aria-label={`${showDetails ? "Hide" : "View"} raw event for line ${item.lineNumber}`}
        >
          <i
            className={`bi ${
              showDetails ? "bi-chevron-up" : "bi-code-slash"
            } me-1`}
          ></i>
          {showDetails ? "Hide raw event" : "View raw event"}
        </button>
      </div>

      {/* Keep existing raw JSON viewer */}
      {showDetails && (
        <div className="event-json-container">
          <div className="event-json-header">
            <span>RAW EVENT DATA</span>
            <span>JSON</span>
          </div>

          <pre className="event-json">
            {JSON.stringify(event, null, 2)}
          </pre>
        </div>
      )}
    </article>
  );
}

export default EventRow;
