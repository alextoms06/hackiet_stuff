// src/utils/sensorSimulator.js

// Simulate buzzer duration in seconds
export const simulateSensor = () => {
  return Math.floor(Math.random() * 45) + 1; // 1–45 seconds
};

// Decide SAFE or DANGER
export const getIncidentStatus = (seconds) => {
  return seconds < 30 ? "SAFE" : "DANGER";
};

// Generate WhatsApp-style message (mocked)
export const generateWhatsAppMessage = ({
  name,
  contact,
  status,
  buzzerTime
}) => {
  if (status === "SAFE") {
    return `
Status: SAFE

Person: ${name}
Contact: ${contact}
Response Time: ${buzzerTime}s

User acknowledged alert within safe time.
No escalation required.
`;
  }

  return `
🚨 STATUS: DANGER 🚨

Person: ${name}
Contact: ${contact}
Response Time: ${buzzerTime}s

No response detected within 30 seconds.
Immediate attention required.
`;
};
