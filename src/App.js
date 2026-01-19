import React, { useState } from "react";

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

    try {
      const response = await fetch(
        "https://health-risk-backend.onrender.com/assess",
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
      alert("Backend connection failed");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>AI Health Risk Assessment</h1>

      <form onSubmit={handleSubmit}>
        <input name="age" placeholder="Age" onChange={handleChange} required /><br /><br />
        <input name="bmi" placeholder="BMI" onChange={handleChange} required /><br /><br />
        <input name="sleep_hours" placeholder="Sleep Hours" onChange={handleChange} required /><br /><br />
        <input name="activity_minutes" placeholder="Daily Activity Minutes" onChange={handleChange} required /><br /><br />
        <input name="stress_level" placeholder="Stress Level (1-10)" onChange={handleChange} required /><br /><br />
        <input name="screen_time" placeholder="Screen Time (hours)" onChange={handleChange} required /><br /><br />

        <button type="submit">Check Health Risk</button>
      </form>

      {loading && <p>Analyzing...</p>}

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h2>Result</h2>
          <p><b>Risk Level:</b> {result.risk_level}</p>
          <p><b>Recommendation:</b> {result.recommendation}</p>
        </div>
      )}
    </div>
  );
}

export default App;
