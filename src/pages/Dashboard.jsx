import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";
import MyClaims from "./MyClaims";

function Dashboard({ onLogout }) {
  const [view, setView] = useState("dashboard");
  const [claims, setClaims] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchClaims();
  }, []);

  const fetchClaims = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/user/claims/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setClaims(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const total = claims.length;
  const approved = claims.filter(c => c.status === "Approved").length;
  const pending = claims.filter(c => c.status === "Pending").length;
  const rejected = claims.filter(c => c.status === "Rejected").length;

  return (
    <div className="dashboard-page">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Subsidy Abuse Detection System</h2>

        <div className="nav-links">
          <span
            className={view === "dashboard" ? "active" : ""}
            onClick={() => setView("dashboard")}
          >
            Dashboard
          </span>

          <span
            className={view === "claims" ? "active" : ""}
            onClick={() => setView("claims")}
          >
            My Claims
          </span>

          <span className="logout" onClick={onLogout}>
            Logout
          </span>
        </div>
      </nav>

      {/* DASHBOARD VIEW */}
      {view === "dashboard" && (
        <div className="dashboard-content">

          {/* LEFT */}
          <div className="left-section">
            <h3>Dashboard</h3>

            {/* SUMMARY */}
            <div className="summary-cards">
              <div className="card">
                <p>Total Claims</p>
                <h2>{total}</h2>
              </div>
              <div className="card">
                <p>Approved</p>
                <h2 className="green">{approved}</h2>
              </div>
              <div className="card">
                <p>Pending</p>
                <h2 className="yellow">{pending}</h2>
              </div>
              <div className="card">
                <p>Rejected</p>
                <h2 className="red">{rejected}</h2>
              </div>
            </div>

            {/* RECENT CLAIMS */}
            <div className="table-card">
              <h4>Recent Claims</h4>

              <table>
                <thead>
                  <tr>
                    <th>Claim ID</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {claims.slice(0, 3).map(c => (
                    <tr key={c.id}>
                      <td>{c.id}</td>
                      <td>{c.created_at}</td>
                      <td>
                        <span className={`badge ${c.status.toLowerCase()}`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {claims.length === 0 && <p>No claims found</p>}
            </div>
          </div>

          {/* RIGHT */}
          <div className="right-section">
            <ClaimForm onSuccess={fetchClaims} />
          </div>
        </div>
      )}

      {/* MY CLAIMS VIEW */}
      {view === "claims" && <MyClaims claims={claims} />}
    </div>
  );
}

export default Dashboard;

/* ---------------- CLAIM FORM ---------------- */

function ClaimForm({ onSuccess }) {
  const [form, setForm] = useState({
    aadhaar: "",
    name: "",
    address: "",
    amount: "",
  });

  const token = localStorage.getItem("token");

  const submitClaim = async () => {
    try {
      await axios.post(
        "http://localhost:8000/api/user/claims/",
        form,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      onSuccess();
      setForm({ aadhaar: "", name: "", address: "", amount: "" });
    } catch (err) {
      alert("Failed to submit claim");
    }
  };

  return (
    <div className="form-card">
      <h4>Submit Subsidy Claim</h4>

      <input placeholder="Aadhaar Number" value={form.aadhaar}
        onChange={e => setForm({ ...form, aadhaar: e.target.value })} />

      <input placeholder="Full Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Address" value={form.address}
        onChange={e => setForm({ ...form, address: e.target.value })} />

      <input placeholder="Claim Amount" value={form.amount}
        onChange={e => setForm({ ...form, amount: e.target.value })} />

      <button onClick={submitClaim}>Submit Claim</button>
    </div>
  );
}
