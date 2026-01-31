import { useEffect, useState } from "react";

const SerialRTIT = () => {
  const [incidents, setIncidents] = useState([]);

  const fetchIncidents = async () => {
    const res = await fetch("http://localhost:5000/api/incidents");
    setIncidents(await res.json());
  };

  useEffect(() => {
    fetchIncidents();
    const i = setInterval(fetchIncidents, 3000);
    return () => clearInterval(i);
  }, []);

  const send = async (status) => {
    await fetch("http://localhost:5000/api/incident", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        deviceId: "ESP32-DEMO-001",
        status
      })
    });
    fetchIncidents();
  };

  return (
    <div className="apple-card">
      <button onClick={() => send("SAFE")}>Simulate SAFE</button>
      <button onClick={() => send("DANGER")}>Simulate DANGER</button>

      {incidents.map(i => (
        <div key={i.id}>
          <strong>{i.name}</strong> — {i.status} ({i.time})
        </div>
      ))}
    </div>
  );
};

export default SerialRTIT;
