import { useState } from "react";
import api from "../api/axios";
import "./Login.css";

function Register({ onRegistered }) {
  const [fullName, setFullName] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setMessage("");

    if (!fullName.trim()) {
      setMessage("Full name is required");
      return;
    }

    if (aadhaar.length !== 12) {
      setMessage("Aadhaar must be exactly 12 digits");
      return;
    }

    if (mobile.length !== 10) {
      setMessage("Mobile number must be exactly 10 digits");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/register", {
        full_name: fullName,
        aadhaar,
        mobile,
      });

      setMessage(res.data.message || "Registration successful");

      // Move back to Login after successful registration
      setTimeout(() => {
        onRegistered();
      }, 1500);

    } catch (err) {
      setMessage(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Create Account</h2>
        <p className="subtitle">Register to access subsidies</p>

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Aadhaar Number"
          value={aadhaar}
          maxLength={12}
          onChange={(e) =>
            setAadhaar(e.target.value.replace(/\D/g, ""))
          }
        />

        <input
          type="text"
          placeholder="Mobile Number"
          value={mobile}
          maxLength={10}
          onChange={(e) =>
            setMobile(e.target.value.replace(/\D/g, ""))
          }
        />

        <button onClick={handleRegister} disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default Register;
