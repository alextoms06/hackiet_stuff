import Dashboard from "../components/dashboard";
import About from "../components/about";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const COUNTRIES = [
  "India","USA","UK","Germany","France","Japan","China","UAE",
  "Canada","Australia","Singapore","Brazil","Italy","Spain",
  "Netherlands","Sweden","Norway","Finland","South Korea","Indonesia"
];

const Home = () => {
  const [animate, setAnimate] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const [rttiLogs, setRttiLogs] = useState([]);
  const [mobile, setMobile] = useState("9876543210");
  const [country, setCountry] = useState("India");

  const navigate = useNavigate();

  useEffect(() => {
    setAnimate(true);
    const raw = localStorage.getItem("rttiLogs");
    setRttiLogs(raw ? JSON.parse(raw) : []);
  }, []);

  const handleLaunch = () => setShowPopup(true);
  const handleUnderstand = () => {
    setShowPopup(false);
    navigate("/story");
  };

  const getTimeString = () => {
    if (country === "India") {
      return new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
      });
    }
    return new Date().toLocaleString();
  };

  const addRTTI = (status) => {
    const entry = {
      name: "Ramesh K",
      mobile,
      country,
      status,
      time: getTimeString(),
    };

    const updatedRTTI = [...rttiLogs, entry];
    setRttiLogs(updatedRTTI);
    localStorage.setItem("rttiLogs", JSON.stringify(updatedRTTI));

    const dashboard = JSON.parse(localStorage.getItem("dashboardLogs")) || [];
    dashboard.push({
      verdict: "rtti-event",
      safetyStatus: status,
      timestamp: Date.now(),
    });
    localStorage.setItem("dashboardLogs", JSON.stringify(dashboard));
  };

  return (
    <div className={`home ${animate ? "fade-in" : ""}`}>

      {/* ================= REGION SELECTOR (TOP CENTER) ================= */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "16px 0",
        }}
      >
        <label
          style={{
            fontSize: "0.85rem",
            marginBottom: "6px",
            color: "#6e6e73",
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Helvetica, Arial, sans-serif",
          }}
        >
          Region
        </label>

        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          style={{
            appearance: "none",
            WebkitAppearance: "none",
            MozAppearance: "none",
            padding: "10px 16px",
            borderRadius: "14px",
            border: "1px solid #d2d2d7",
            background: "#fff",
            fontSize: "0.95rem",
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Helvetica, Arial, sans-serif",
            cursor: "pointer",
            minWidth: "220px",
            textAlign: "center",
          }}
        >
          {COUNTRIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <p
          className="muted"
          style={{ marginTop: "8px", fontSize: "0.85rem" }}
        >
          Local Time: {getTimeString()}
        </p>
      </div>

      {/* HERO */}
      <section className="hero">
        <h1 className="hero-title">FrauduloAI</h1>
        <p className="hero-subtitle">
          Revolutionizing fraud detection, one story at a time.
          <br />
          Launch detector to get started.
        </p>

        <div className="hero-actions">
          <button className="primary-btn" onClick={handleLaunch}>
            Launch Detector
          </button>
          <a href="#rtti" className="secondary-btn">RTTI</a>
          <a href="#dashboard" className="secondary-btn">Dashboard</a>
          <a href="#about" className="secondary-btn">About</a>
        </div>
      </section>

      {/* ================= RTTI ================= */}
      <section id="rtti" className="section">
        <h2 className="section-title">RTTI</h2>

        <div style={{ marginBottom: "12px" }}>
          <input
            type="text"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Mobile Number"
            style={{
              padding: "10px 14px",
              borderRadius: "12px",
              border: "1px solid #d2d2d7",
              width: "100%",
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Helvetica, Arial, sans-serif",
            }}
          />
        </div>

        <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
          <button className="primary-btn" onClick={() => addRTTI("SAFE")}>
            SAFE
          </button>
          <button className="secondary-btn" onClick={() => addRTTI("DANGER")}>
            DANGER
          </button>
        </div>

        <div className="card">
          {rttiLogs.length === 0 ? (
            <p className="muted">No RTTI events recorded</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {rttiLogs.slice().reverse().map((l, i) => (
                <li key={i} style={{ marginBottom: "8px" }}>
                  <b>{l.name}</b> ({l.mobile}) — {l.time} —{" "}
                  <span
                    style={{
                      fontWeight: 600,
                      color: l.status === "SAFE" ? "#1a7f37" : "#b42318",
                    }}
                  >
                    {l.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* DASHBOARD */}
      <section id="dashboard" className="section">
        <h2 className="section-title">DASHBOARD</h2>
        <Dashboard />
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2 className="section-title">ABOUT FRAUDULOAI</h2>
        <About />
      </section>

      {/* POPUP */}
      {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "28px",
              padding: "40px",
              maxWidth: "800px",
              width: "90%",
              boxShadow: "0 16px 40px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <h2 style={{ fontSize: "2rem" }}>Precautionary Warning</h2>
            <p>
              Insurance fraud is a criminal offense under Indian law and may
              result in imprisonment and fines.
            </p>
            <button className="primary-btn" onClick={handleUnderstand}>
              I Understand
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Home;
