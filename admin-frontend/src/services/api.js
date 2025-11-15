import axios from "axios";

const BASE_URL = "http://localhost:4000/api";

export const api = axios.create({
  baseURL: BASE_URL
});

export async function fetchEvents() {
  const res = await api.get("/events");
  return res.data;
}

export async function createEvent(data) {
  const res = await api.post("/events", data);
  return res.data;
}

export async function deleteEvent(id) {
  const res = await api.delete(`/events/${id}`);
  return res.data;
}
