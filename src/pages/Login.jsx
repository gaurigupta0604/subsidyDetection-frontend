import { useState } from "react";
import api from "../api/axios";
import "./Login.css";

function Login({ onOtpSent, onRegisterClick }) {
  const [aadhaar, setAadhaar] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setMessage("");

    if (aadhaar.length !== 12) {
      setMessage("Aadhaar number must be exactly 12 digits");
      return;
    }

    if (mobile.length !== 10) {
      setMessage("Mobile number must be exactly 10 digits");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/login", {
        aadhaar,
        mobile,
      });

      setMessage(res.data.message || "OTP sent successfully");

      // tell App.jsx to move to OTP page
      onOtpSent(aadhaar);

    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Secure subsidy access</p>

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

        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Sending OTP..." : "Send OTP"}
        </button>

        {message && <p className="message">{message}</p>}

        {/* Register link */}
        <p style={{ marginTop: "16px", fontSize: "14px" }}>
          New user?{" "}
          <span
            style={{ color: "#1a73e8", cursor: "pointer" }}
            onClick={onRegisterClick}
          >
            Register here
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;
