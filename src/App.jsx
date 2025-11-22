import React, { useState } from "react";
import Axios from "axios";
import "./App.css";
const key = "2c0be4f6f25c695e46d49b8d6422b741";
const App = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState();
  const fetchdata = async () => {
    try {
      const response = await Axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${key}`
      );
      setData(response.data);
    } catch (error) {
      alert("Please enter a valid city name or country name");
    }
  };
  return (
    <div>
      <h1 style={{ textAlign: "center" }}> weather app</h1>
      <div className="input-holder">
        <input
          type="text"
          className="input"
          value={city}
          placeholder="enter the city name or country name"
          onChange={(e) => setCity(e.target.value)}
        ></input>
        <button onClick={fetchdata} className="button">
          Click Me
        </button>
      </div>
      <div>
        {data && (
          <div className="container">
            <h1>
              {data.city.name},{data.city.country}
            </h1>
            <div className="weather-details">
              <div className="temp">
<h2>Temperature: {Math.round(data.list[0].main.temp)}°C</h2>
<div className="tempvalues">
<div className="temp-details">
Latitude: {data.city.coord.lat}  Longitude: {data.city.coord.lon}
  </div>
  </div>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
