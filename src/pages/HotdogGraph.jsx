
import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";

function HotdogGraph() {
  const [events, setEvents] = useState([]);
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "events"), (snapshot) => {
      const eventsList = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setEvents(eventsList);
    });

    return () => unsubscribe();
  }, []);


  const people = ["Angel", "Inga", "Jules", "Mia"];
  const data = people.map((person) => {
    const personEvents = events.filter((e) => e.person === person);
    const totalHotdogs = personEvents.reduce((sum, e) => sum + (e.hotdogsAte || 0), 0);
    return { name: person, hotdogs: totalHotdogs };
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Hotdogs Per Person</h1>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="hotdogs" fill="#ff7300" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default HotdogGraph;