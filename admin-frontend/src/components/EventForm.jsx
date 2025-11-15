import { useState } from "react";

export default function EventForm({ onCreate }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    venue: "",
    price: "",
    hostPhone: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title) {
      alert("Title is required");
      return;
    }
    onCreate({
      ...form,
      price: Number(form.price || 0)
    });
    setForm({
      title: "",
      description: "",
      date: "",
      venue: "",
      price: "",
      hostPhone: ""
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid #ddd",
        padding: "1rem",
        borderRadius: "8px",
        marginBottom: "1rem"
      }}
    >
      <h2>Create Event</h2>

      <div>
        <label>Title*</label>
        <br />
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Description</label>
        <br />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Date</label>
        <br />
        <input
          type="datetime-local"
          name="date"
          value={form.date}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Venue</label>
        <br />
        <input
          name="venue"
          value={form.venue}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Price (₹)</label>
        <br />
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Host Phone (WhatsApp)</label>
        <br />
        <input
          name="hostPhone"
          value={form.hostPhone}
          onChange={handleChange}
        />
      </div>

      <button type="submit" style={{ marginTop: "0.5rem" }}>
        Save Event
      </button>
    </form>
  );
}
