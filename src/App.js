import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import CalendarPage from "./pages/CalendarPage";
import HotdogGraph from "./pages/HotdogGraph";
import BlogPage from "./pages/BlogPage";
import HotdogForecast from "./pages/HotdogForecast";

function App() {
  const [events, setEvents] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <BrowserRouter>
    <body style={{ margin: 0, fontFamily: "MyFont", backgroundColor: "#fff9e1", color: "#d98d00" }}>

      <nav
        style={{
          padding: "30px",
          backgroundColor: "#a62b2b",
          display: "block",
          gap: "0px",

        }}

      >
      <div style={{ fontSize: "50px", color: "#fff", fontWeight: "bold" }}>
        HOTDOG LOG
      </div>


        <div style={{ position: "relative" }}>
          <button
            onClick={() => setMenuOpen(!menuOpen)} // toggle menu on click
            style={{
              backgroundColor: "#dfbb38",
              border: "none",
              padding: "20px 30px",
              cursor: "pointer",

              position: "absolute",
              right: "0px",
              bottom: "0px",


              

              
            }}
          >
            Menu ▼
          </button>

          {menuOpen && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                right: 0,
                backgroundColor: "#dfbb38",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                minWidth: "150px",
                zIndex: 1000,

              }}
            >
              <Link
                to="/hotdog-graph"
                style={{ display: "block", padding: "8px 12px", textDecoration: "none", color: "black" }}
                onClick={() => setMenuOpen(false)}
              >
                Hotdog Graph
              </Link>

              <Link
                to="/blog"
                style={{ display: "block", padding: "8px 12px", textDecoration: "none", color: "black" }}
                onClick={() => setMenuOpen(false)}
              >
                Blog
              </Link>

              <Link
                to="/hotdog-forecast"
                style={{ display: "block", padding: "8px 12px", textDecoration: "none", color: "black" }}
                onClick={() => setMenuOpen(false)}
              >
                Hotdog Forecast
              </Link>

              <Link
                to="/"
                style={{ display: "block", padding: "8px 12px", textDecoration: "none", color: "black" }}
                onClick={() => setMenuOpen(false)}
              >
                Calendar
              </Link>
            </div>
          )}
        </div>
      </nav>


      <Routes>
        <Route path="/" element={<CalendarPage events={events} setEvents={setEvents} />} />
        <Route path="/hotdog-graph" element={<HotdogGraph events={events} />} />
        <Route path="/blog" element={<BlogPage events={events} />} />
        <Route path="/hotdog-forecast" element={<HotdogForecast />} />

      </Routes>
      </body>
    </BrowserRouter>
  );
}

export default App;