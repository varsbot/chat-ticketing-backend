import { useEffect, useState } from "react";
import EventForm from "./components/EventForm.jsx";
import EventList from "./components/EventList.jsx";
import { fetchEvents, createEvent, deleteEvent } from "./services/api.js";

export default function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchEvents();
      setEvents(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (data) => {
    try {
      await createEvent(data);
      await load();
    } catch (err) {
      console.error(err);
      alert("Failed to create event");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this event?")) return;
    try {
      await deleteEvent(id);
      await load();
    } catch (err) {
      console.error(err);
      alert("Failed to delete event");
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "1rem" }}>
      <h1>Chat Ticketing Admin Panel</h1>
      <p>Manage events that users can join via WhatsApp chat. QR tickets are generated automatically when users join.</p>
      <EventForm onCreate={handleCreate} />
      {loading ? <p>Loading...</p> : <EventList events={events} onDelete={handleDelete} />}
    </div>
  );
}
