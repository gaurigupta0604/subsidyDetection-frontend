function Landing({ onUserLogin, onAdminLogin }) {
  return (
    <div style={{ padding: "60px", textAlign: "center" }}>
      <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
        Subsidy Fraud Detection System
      </h1>

      <p style={{ color: "#555", maxWidth: "600px", margin: "0 auto 30px" }}>
        Ensuring fair, transparent and secure subsidy distribution
        using intelligent fraud detection mechanisms.
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <button style={btnPrimary} onClick={onUserLogin}>
          Apply for Subsidy
        </button>
        <button style={btnSecondary} onClick={onAdminLogin}>
          Admin Login
        </button>
      </div>

      <div style={{ marginTop: "50px", display: "flex", justifyContent: "center", gap: "40px" }}>
        <Stat label="Applications Processed" value="12,430+" />
        <Stat label="Frauds Detected" value="1,320+" />
        <Stat label="Accuracy" value="96%" />
      </div>
    </div>
  );
}

const Stat = ({ label, value }) => (
  <div>
    <h3 style={{ fontSize: "24px" }}>{value}</h3>
    <p style={{ color: "#666" }}>{label}</p>
  </div>
);

const btnPrimary = {
  padding: "14px 28px",
  background: "#1a73e8",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
};

const btnSecondary = {
  padding: "14px 28px",
  background: "white",
  color: "#1a73e8",
  border: "2px solid #1a73e8",
  borderRadius: "8px",
  fontSize: "16px",
};

export default Landing;
