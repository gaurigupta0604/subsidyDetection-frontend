import { useState, useEffect } from "react";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import VerifyOtp from "./pages/VerifyOtp";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [step, setStep] = useState("landing");
  const [aadhaar, setAadhaar] = useState("");
  const [role, setRole] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedRole = localStorage.getItem("role");

    if (token && savedRole) {
      setRole(savedRole);
      setStep(savedRole === "admin" ? "admin" : "dashboard");
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setStep("login");
    setRole(null);
  };

  return (
    <>
      {step === "landing" && (
        <Landing
          onUserLogin={() => setStep("login")}
          onAdminLogin={() => setStep("login")}
        />
      )}

      {step === "login" && (
        <Login
          onOtpSent={(a) => {
            setAadhaar(a);
            setStep("otp");
          }}
        />
      )}

      {step === "otp" && (
        <VerifyOtp
          aadhaar={aadhaar}
          onSuccess={(role) => {
            setRole(role);
            setStep(role === "admin" ? "admin" : "dashboard");
          }}
        />
      )}

      {step === "dashboard" && (
        <Dashboard onLogout={handleLogout} />
      )}

      {step === "admin" && (
        <AdminDashboard onLogout={handleLogout} />
      )}
    </>
  );
}

export default App;
