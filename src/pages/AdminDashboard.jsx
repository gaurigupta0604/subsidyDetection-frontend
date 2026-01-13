import { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [claims, setClaims] = useState([
    {
      id: "123456",
      name: "Rahul Sharma",
      aadhaar: "XXXX-1234",
      amount: "12000",
      risk: "Low",
      status: "Pending",
    },
    {
      id: "789012",
      name: "Anjali Verma",
      aadhaar: "XXXX-5678",
      amount: "25000",
      risk: "High",
      status: "Pending",
    },
    {
      id: "345678",
      name: "Amit Singh",
      aadhaar: "XXXX-9012",
      amount: "18000",
      risk: "Medium",
      status: "Approved",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setClaims((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: newStatus } : c
      )
    );
  };

  return (
    <div className="admin-container">
      <h2 className="admin-title">Admin Dashboard</h2>
      <p className="admin-subtitle">Review & manage subsidy claims</p>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Claim ID</th>
            <th>Name</th>
            <th>Aadhaar</th>
            <th>Amount</th>
            <th>Risk</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {claims.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.aadhaar}</td>
              <td>₹{c.amount}</td>

              <td>
                <span className={`risk ${c.risk.toLowerCase()}`}>
                  {c.risk}
                </span>
              </td>

              <td>
                <span className={`status ${c.status.toLowerCase()}`}>
                  {c.status}
                </span>
              </td>

              <td>
                {c.status === "Pending" ? (
                  <>
                    <button
                      className="approve-btn"
                      onClick={() => updateStatus(c.id, "Approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="reject-btn"
                      onClick={() => updateStatus(c.id, "Rejected")}
                    >
                      Reject
                    </button>
                  </>
                ) : (
                  <span className="done">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
