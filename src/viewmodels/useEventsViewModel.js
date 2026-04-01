import { useEffect, useState } from "react";
import { getEvents } from "../services/eventService";

export default function useEventsViewModel() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const data = await getEvents();
    setEvents(data);
  };

  return { events };
}