import { useState } from "react";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOtp from "./pages/VerifyOtp";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  // landing → login → register → otp → dashboard
  const [step, setStep] = useState("landing");
  const [aadhaar, setAadhaar] = useState("");

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <header style={styles.header}>
        <h1 style={styles.title}>Subsidy Fraud Detection System</h1>
        <p style={styles.subtitle}>
          Secure and transparent subsidy verification platform
        </p>
      </header>

      {/* MAIN CONTENT */}
      <main style={styles.main}>

        {step === "landing" && (
          <Landing
            onUserLogin={() => setStep("login")}
            onAdminLogin={() => setStep("admin")}
          />
        )}

        {step === "login" && (
          <Login
            onOtpSent={(a) => {
              setAadhaar(a);
              setStep("otp");
            }}
            onRegisterClick={() => setStep("register")}
          />
        )}

        {step === "register" && (
          <Register onRegistered={() => setStep("login")} />
        )}

        {step === "otp" && (
          <VerifyOtp
            aadhaar={aadhaar}
            onSuccess={() => setStep("dashboard")}
          />
        )}

        {step === "dashboard" && (
          <Dashboard onLogout={() => setStep("login")} />
        )}

        {step === "admin" && <AdminDashboard />}

      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fa",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  header: {
    width: "100%",
    padding: "24px 0",
    textAlign: "center",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e5e7eb",
  },
  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: "700",
    color: "#1f2937",
  },
  subtitle: {
    marginTop: "6px",
    fontSize: "14px",
    color: "#6b7280",
  },
  main: {
    width: "100%",
    minHeight: "calc(100vh - 120px)",
    padding: "40px",
    backgroundColor: "#f5f7fa",
  },
};

export default App;
