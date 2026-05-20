import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [time, setTime] = useState(new Date());
  const [is24h, setIs24h] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const pad  = n => String(n).padStart(2, "0");
  let hours  = time.getHours();
  const mins = pad(time.getMinutes());
  const secs = pad(time.getSeconds());
  const ampm = hours >= 12 ? "PM" : "AM";
  if (!is24h) hours = hours % 12 || 12;

  const secDeg  = time.getSeconds() * 6;
  const minDeg  = time.getMinutes() * 6 + time.getSeconds() * 0.1;
  const hourDeg = (time.getHours() % 12) * 30 + time.getMinutes() * 0.5;

  const days   = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateStr = `${days[time.getDay()]}, ${time.getDate()} ${months[time.getMonth()]} ${time.getFullYear()}`;

  return (
    <div className="app">
      <div className="clock-container">
        <h1>🕐 Digital Clock</h1>

        <div className="analog-clock">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="hour-marker" style={{ transform:`rotate(${i*30}deg)` }}>
              <div className="marker-dot"></div>
            </div>
          ))}
          <div className="hand hour-hand"   style={{ transform:`rotate(${hourDeg}deg)` }}></div>
          <div className="hand minute-hand" style={{ transform:`rotate(${minDeg}deg)` }}></div>
          <div className="hand second-hand" style={{ transform:`rotate(${secDeg}deg)` }}></div>
          <div className="center-dot"></div>
        </div>

        <div className="digital-display">
          <span className="time-segment">{pad(hours)}</span>
          <span className="colon">:</span>
          <span className="time-segment">{mins}</span>
          <span className="colon">:</span>
          <span className="time-segment secs">{secs}</span>
          {!is24h && <span className="ampm">{ampm}</span>}
        </div>

        <div className="date-display">{dateStr}</div>
        <button className="toggle-btn" onClick={() => setIs24h(!is24h)}>
          Switch to {is24h ? "12-Hour" : "24-Hour"}
        </button>
      </div>
    </div>
  );
}