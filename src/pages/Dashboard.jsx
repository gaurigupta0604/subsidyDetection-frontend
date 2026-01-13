import { useState } from "react";
import "./Dashboard.css";
import MyClaims from "./MyClaims";

function Dashboard({ onLogout }) {
  const [view, setView] = useState("dashboard");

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

            {/* SUMMARY CARDS */}
            <div className="summary-cards">
              <div className="card">
                <p>Total Claims</p>
                <h2>6</h2>
              </div>

              <div className="card">
                <p>Approved</p>
                <h2 className="green">3</h2>
              </div>

              <div className="card">
                <p>Pending</p>
                <h2 className="yellow">2</h2>
              </div>

              <div className="card">
                <p>Rejected</p>
                <h2 className="red">1</h2>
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
                  <tr>
                    <td>123456</td>
                    <td>20 Jun 2024</td>
                    <td>
                      <span className="badge approved">Approved</span>
                    </td>
                  </tr>

                  <tr>
                    <td>789012</td>
                    <td>15 Jun 2024</td>
                    <td>
                      <span className="badge pending">Pending</span>
                    </td>
                  </tr>

                  <tr>
                    <td>345678</td>
                    <td>10 Jun 2024</td>
                    <td>
                      <span className="badge rejected">Rejected</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* RIGHT */}
          <div className="right-section">
            <div className="form-card">
              <h4>Submit Subsidy Claim</h4>

              <input placeholder="Aadhaar Number" />
              <input placeholder="Full Name" />
              <input placeholder="Address" />
              <input placeholder="Claim Amount" />

              <button>Submit Claim</button>
            </div>
          </div>
        </div>
      )}

      {/* MY CLAIMS VIEW */}
      {view === "claims" && <MyClaims />}

    </div>
  );
}

export default Dashboard;
