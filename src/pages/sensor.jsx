import { useNavigate } from "react-router-dom";
import {
  simulateSensor,
  getIncidentStatus,
  generateWhatsAppMessage
} from "../utils/sensorSimulator";

const Sensor = () => {
  const navigate = useNavigate();

  const handleSimulate = () => {
    const user = JSON.parse(localStorage.getItem("registeredUser"));
    if (!user) return alert("No registered user found");

    const buzzerTime = simulateSensor();
    const status = getIncidentStatus(buzzerTime);

    const message = generateWhatsAppMessage({
      name: user.name,
      contact: user.contact,
      status,
      buzzerTime
    });

    const incident = {
      name: user.name,
      contact: user.contact,
      status,
      buzzerTime,
      message,
      timestamp: Date.now()
    };

    const logs = JSON.parse(localStorage.getItem("incidentTrace")) || [];
    logs.unshift(incident);
    localStorage.setItem("incidentTrace", JSON.stringify(logs));

    navigate("/dashboard");
  };

  return (
    <div className="page apple-page">
      <h1 className="apple-title">Simulated Sensor Trigger</h1>

      <div className="apple-card">
        <p>
          This simulates buzzer activation and user response timing.
        </p>

        <button
          className="apple-btn primary"
          onClick={handleSimulate}
        >
          Trigger Sensor Event
        </button>
      </div>
    </div>
  );
};

export default Sensor;
