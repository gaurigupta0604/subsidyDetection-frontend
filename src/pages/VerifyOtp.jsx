import { useState } from "react";
import api from "../api/axios";
import "./Login.css";

function VerifyOtp({ aadhaar, onSuccess }) {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const handleVerify = async () => {
    if (otp.length !== 6) {
      setMessage("OTP must be 6 digits");
      return;
    }

    try {
      const res = await api.post("/auth/verify-otp", {
        aadhaar,
        otp,
      });

      localStorage.setItem("token", res.data.token);

      setMessage("Login successful");
      onSuccess(); // 🔥 GO TO DASHBOARD

    } catch (err) {
      setMessage(err.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Verify OTP</h2>
        <p className="subtitle">Enter the OTP sent to your mobile</p>

        <input
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) =>
            setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
          }
        />

        <button onClick={handleVerify}>Verify OTP</button>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default VerifyOtp;
