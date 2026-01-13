import { useState } from "react";
import api from "../api/axios";

function ApplySubsidy() {
  const [schemeName, setSchemeName] = useState("");
  const [income, setIncome] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleApply = async () => {
    setMessage("");

    if (!schemeName.trim()) {
      setMessage("Scheme name is required");
      return;
    }

    if (!income || Number(income) <= 0) {
      setMessage("Valid income is required");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await api.post(
        "/application/apply",
        {
          scheme_name: schemeName,
          income,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Application submitted successfully 🎉");
      setSchemeName("");
      setIncome("");

    } catch (err) {
      setMessage(err.response?.data?.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "400px" }}>
      <h2>Apply for Subsidy</h2>
      <p>Submit your subsidy application</p>

      <input
        type="text"
        placeholder="Scheme Name"
        value={schemeName}
        onChange={(e) => setSchemeName(e.target.value)}
        style={inputStyle}
      />

      <input
        type="number"
        placeholder="Annual Income"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
        style={inputStyle}
      />

      <button onClick={handleApply} disabled={loading} style={buttonStyle}>
        {loading ? "Submitting..." : "Submit Application"}
      </button>

      {message && <p style={{ marginTop: "12px" }}>{message}</p>}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "#1a73e8",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default ApplySubsidy;
