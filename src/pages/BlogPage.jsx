
import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";

function BlogPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "events"), (snapshot) => {
      const eventsList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setEvents(eventsList);
    });

    return () => unsubscribe(); 
  }, []);


  const sortedEvents = [...events].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Hotblog</h1>

      {sortedEvents.length === 0 && <p style={{ textAlign: "center" }}>No events yet</p>}

      {sortedEvents.map((event) => (
        <div
          key={event.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            marginBottom: "30px",
            overflow: "hidden",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >

          <div style={{ padding: "10px", fontWeight: "bold", fontSize: "16px" }}>
            {event.person}
          </div>


          <div style={{ padding: "10px", fontSize: "14px", color: "#333" }}>
            <p><strong>Hotdogs:</strong> {event.hotdogsAte}</p>
            <p>{event.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BlogPage;