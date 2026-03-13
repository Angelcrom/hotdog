import React, { useEffect, useState } from "react";

function HotdogForecast() {
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const res = await fetch(
          "https://api.openweathermap.org/data/2.5/forecast?lat=46.8721&lon=-113.9940&units=imperial&appid=5f96a4add92e982c603ba85327405c14"
        );

        const data = await res.json();
        const daily = data.list.filter((item) =>
          item.dt_txt.includes("12:00:00")
        );

        setForecast(daily);
      } catch (err) {
        console.error(err);
      }
    };

    fetchForecast();
  }, []);

  const getHotdogRating = (weather) => {
    if (weather.includes("Clear")) return "perfect day for a hotdog";
    if (weather.includes("Cloud")) return "good day for a hotdog";
    if (weather.includes("Rain") || weather.includes("Snow"))
      return "ok day for a hotdog";

    return "tread carefully";
  };

    return (
    <div style={{ padding: "20px" }}>
        <h1 style={{ textAlign: "center", color: "#ddb11e" }}>🌭🌭🌭🌭🌭🌭🌭 5-DAYHOTDOG FORECAST 🌭🌭🌭🌭🌭🌭🌭</h1>
        <p style={{ textAlign: "center", marginBottom: "30px", color: "#cca645" }}>
            Know the best day for hot dogging this week
        </p>

        <div
        style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap",
            marginTop: "20px",
        }}
        >
        {forecast.map((day, index) => {
            const weather = day.weather[0].main;

            return (
            <div
                key={index}
                style={{
                border: "1px solid #ddd",
                padding: "20px",
                width: "150px",
                borderRadius: "10px",
                textAlign: "center",
                backgroundColor: "#fafafa",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
                }}
            >
                <h3>{new Date(day.dt_txt).toLocaleDateString(undefined, { weekday: "short" })}</h3>

                <p>{weather}</p>


                <p>{Math.round(day.main.temp_max)}°F</p>

                <h2 style={{ fontSize: "20px" }}>
                {getHotdogRating(weather)}
                </h2>
                
            </div>

            
            );
        })}
        
        </div>
          <img src="https://pngimg.com/d/hot_dog_PNG10228.png"
                alt="hotdog"
                style={{
                    width: "900px",
                    height: "200px",
                    marginTop: "50px",
                    display: "block",
                    marginLeft: "auto",
                    marginRight: "auto"
                }}
            />
    </div>
    );
}

export default HotdogForecast;