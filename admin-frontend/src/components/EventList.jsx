export default function EventList({ events, onDelete }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "1rem",
        borderRadius: "8px"
      }}
    >
      <h2>Events</h2>
      {!events.length && <p>No events created yet.</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {events.map((e) => (
          <li
            key={e.id}
            style={{
              padding: "0.5rem",
              marginBottom: "0.5rem",
              borderBottom: "1px solid #eee"
            }}
          >
            <strong>
              #{e.id} {e.title}
            </strong>
            <div>Date: {e.date || "TBA"}</div>
            <div>Venue: {e.venue || "-"}</div>
            <div>Price: ₹{e.price || 0}</div>
            <div>Attendees: {e.attendees ? e.attendees.length : 0}</div>
            <button
              onClick={() => onDelete(e.id)}
              style={{ marginTop: "0.25rem" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
