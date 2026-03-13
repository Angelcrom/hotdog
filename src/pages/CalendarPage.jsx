import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { db } from "../firebase";
import { collection, addDoc, onSnapshot } from "firebase/firestore";

function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [hotdogsAte, setHotdogsAte] = useState("");
  const [selectedPerson, setSelectedPerson] = useState("");
  const [description, setDescription] = useState("");

  const HOTDOG_ICON =
    "https://cdn11.bigcommerce.com/s-c9a80/images/stencil/original/products/18799/71070/Hot_Dog_Stinky_Sticker__29902.1709871365.jpg";


  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "events"), (snapshot) => {
      const eventsList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        iconUrl: HOTDOG_ICON,
      }));
      setEvents(eventsList);
    });
    return () => unsubscribe();
  }, []);

  const handleDateClick = (info) => {
    setSelectedDate(info.dateStr);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newEvent = {
      person: selectedPerson,
      date: selectedDate,
      hotdogsAte: parseInt(hotdogsAte, 10) || 0,
      description,
      iconUrl: HOTDOG_ICON,
    };

    try {
      const docRef = await addDoc(collection(db, "events"), newEvent);
      setEvents([...events, { id: docRef.id, ...newEvent }]);


      setHotdogsAte("");
      setDescription("");
      setSelectedPerson("");
      setShowModal(false);
    } catch (err) {
      console.error("Error adding event:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>🌭🌭🌭🌭🌭🌭 Hotdog Calendar 🌭🌭🌭🌭🌭🌭</h1>
      <h2 style={{ textAlign: "center" }}>Race to 100 hotdogs in 2026</h2>
      <p style={{ textAlign: "center", marginBottom: "30px" }}>
        Click on a date to log your dog
      </p>

      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        dateClick={handleDateClick}
        events={events}
        eventContent={(arg) => {
          const iconUrl = arg.event.extendedProps.iconUrl;
          return (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                height: "100%",
              }}
            >
              {iconUrl && (
                <img
                  src={iconUrl}
                  alt="hotdog"
                  style={{ width: "40px", height: "40px" }}
                />
              )}
            </div>
          );
        }}
      />


      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "8px",
              width: "300px",
            }}
          >
            <h2>Log Hotdogs</h2>
            <form onSubmit={handleSubmit}>
              <select
                value={selectedPerson}
                onChange={(e) => setSelectedPerson(e.target.value)}
                style={{ width: "100%", marginBottom: "10px" }}
                required
              >
                <option value="">Select a person</option>
                <option value="Angel">Angel</option>
                <option value="Inga">Inga</option>
                <option value="Jules">Jules</option>
                <option value="Mia">Mia</option>
              </select>

              <input
                type="number"
                placeholder="Number of Hotdogs"
                value={hotdogsAte}
                onChange={(e) => setHotdogsAte(e.target.value)}
                required
                style={{ width: "100%", marginBottom: "10px" }}
              />

              <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                style={{ width: "100%", marginBottom: "10px" }}
              />

              <p>Date: {selectedDate}</p>

              <button type="submit" style={{ marginRight: "10px" }}>
                Add Event
              </button>
              <button type="button" onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CalendarPage;