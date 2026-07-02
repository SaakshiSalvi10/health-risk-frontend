import React, { useState } from "react";
import "./App.css";
import { Analytics } from "@vercel/analytics/react";

function App() {
  const [formData, setFormData] = useState({
    age: "",
    bmi: "",
    sleep_hours: "",
    activity_minutes: "",
    stress_level: "",
    screen_time: ""
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(
        "https://health-risk-backend-qltt.onrender.com/assess",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            age: Number(formData.age),
            bmi: Number(formData.bmi),
            sleep_hours: Number(formData.sleep_hours),
            activity_minutes: Number(formData.activity_minutes),
            stress_level: Number(formData.stress_level),
            screen_time: Number(formData.screen_time)
          })
        }
      );

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert("Backend not responding");
    } finally {
      setLoading(false);
    }
  };

  const getRiskClass = () => {
    if (!result) return "";
    if (result.risk_level === "Low") return "low";
    if (result.risk_level === "Medium") return "medium";
    return "high";
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>🧠 AI Health Risk Assessment</h1>
        <p className="subtitle">
          Analyze your lifestyle habits and assess health risk
        </p>

        <form onSubmit={handleSubmit}>
          <input name="age" placeholder="👤 Age" onChange={handleChange} required />
          <input name="bmi" placeholder="⚖️ BMI" onChange={handleChange} required />
          <input
            name="sleep_hours"
            placeholder="😴 Sleep Hours"
            onChange={handleChange}
            required
          />
          <input
            name="activity_minutes"
            placeholder="🏃 Daily Activity Minutes"
            onChange={handleChange}
            required
          />
          <input
            name="stress_level"
            placeholder="😟 Stress Level (1–10)"
            onChange={handleChange}
            required
          />
          <input
            name="screen_time"
            placeholder="📱 Screen Time (hours)"
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Analyzing..." : "Check Health Risk"}
          </button>
        </form>

        {result && (
          <div className={`result ${getRiskClass()}`}>
            <h2>Result</h2>
            <p>
              <strong>Risk Level:</strong> {result.risk_level}
            </p>
            <p>
              <strong>Recommendation:</strong> {result.recommendation}
            </p>
          </div>
        )}
      </div>
      <Analytics />
    </div>
  );
}

export default App;
