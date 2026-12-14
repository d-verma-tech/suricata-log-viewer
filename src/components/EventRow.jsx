import { useState } from "react";
import { formatTimestamp } from "../utils/formatTimestamp";
import { formatEndpoint } from "../utils/formatEndpoint";
import { formatEventSummary } from "../utils/formatEventSummary";
import { getSeverityInfo } from "../utils/getSeverityInfo";

const eventIcons = {
  alert: "bi-exclamation-triangle",
  anomaly: "bi-activity",
  dns: "bi-globe",
  flow: "bi-arrow-left-right",
  http: "bi-globe2",
  fileinfo: "bi-file-earmark",
  ssh: "bi-terminal",
};

function EventRow({ item }) {
  const [showDetails, setShowDetails] = useState(false);

  const event = item.data;
  const eventType = (event.event_type ?? "unknown").toLowerCase();
  const summary = formatEventSummary(event);
  const source = event.src_ip ? formatEndpoint(event.src_ip, event.src_port) : "—";
  const destination = event.dest_ip ? formatEndpoint(event.dest_ip, event.dest_port) : "—";

  const severity =
    eventType === "alert"
      ? getSeverityInfo(event.alert?.severity)
      : null;

  const metadata = [
    event.proto && { label: "Protocol", value: event.proto },
    event.in_iface && { label: "Interface", value: event.in_iface },
    event.flow_id != null && { label: "Flow", value: event.flow_id },
  ].filter(Boolean);

  return (
    <article className={`event-row event-row-${eventType}`}>
      <div className="event-row-icon" aria-hidden="true">
        <i className={`bi ${eventIcons[eventType] ?? "bi-activity"}`}></i>
      </div>

      <div className="event-row-content">
        <div className="event-row-topline">
          <div className="event-row-heading">
            <span className={`event-type event-type-${eventType}`}>
              {eventType.toUpperCase()}
            </span>
            {severity && (
              <span className={`severity-badge ${severity.className}`}>
                {severity.label}
              </span>
            )}
            <span className="event-summary" title={summary}>{summary}</span>
          </div>

          <time className="event-timestamp">
            {formatTimestamp(event.timestamp)}
          </time>
        </div>

        <div className="event-row-bottomline">
          {(event.src_ip || event.dest_ip) && (
            <div className="event-network">
              <span className="endpoint-label">SRC</span>
              <strong className="event-endpoint-value" title={source}>{source}</strong>
              <i className="bi bi-arrow-right network-arrow" aria-hidden="true"></i>
              <span className="endpoint-label">DST</span>
              <strong className="event-endpoint-value" title={destination}>{destination}</strong>
            </div>
          )}

          {metadata.length > 0 && (
            <div className="event-metadata">
              {metadata.map(({ label, value }) => (
                <div className="metadata-item" key={label}>
                  <span>{label}</span>
                  <strong title={String(value)}>{value}</strong>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            className="raw-event-button"
            onClick={() => setShowDetails((previous) => !previous)}
            aria-expanded={showDetails}
            aria-label={`${showDetails ? "Hide" : "View"} raw event for line ${item.lineNumber}`}
          >
            <i className={`bi ${showDetails ? "bi-chevron-up" : "bi-code"}`} aria-hidden="true"></i>
            {showDetails ? "Hide raw event" : "View raw event"}
          </button>
        </div>

        {showDetails && (
          <div className="event-json-container">
            <div className="event-json-header">
              <span>RAW EVENT DATA · LINE {item.lineNumber}</span>
              <span>JSON</span>
            </div>
            <pre className="event-json">{JSON.stringify(event, null, 2)}</pre>
          </div>
        )}
      </div>
    </article>
  );
}

export default EventRow;
