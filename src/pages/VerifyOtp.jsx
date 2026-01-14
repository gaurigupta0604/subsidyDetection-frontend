import { useState } from "react";
import { verifyOtp } from "../services/auth";

function VerifyOtp({ aadhaar, onSuccess }) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleVerify = async () => {
    try {
      const res = await verifyOtp(aadhaar, otp);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      onSuccess(res.data.role);
    } catch (err) {
      setError("Invalid OTP");
    }
  };

  return (
    <div className="card">
      <h3>Verify OTP</h3>
      <input
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />
      <button onClick={handleVerify}>Verify</button>
      {error && <p>{error}</p>}
    </div>
  );
}

export default VerifyOtp;
