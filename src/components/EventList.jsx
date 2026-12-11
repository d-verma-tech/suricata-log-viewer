
import EventRow from "./EventRow";

function EventList({ events }) {
  if (events.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-search fs-2 text-secondary"></i>
        <h6 className="mt-3">No events found</h6>
        <p className="text-secondary small mb-0">
          Try changing your filters or upload another log file.
        </p>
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
