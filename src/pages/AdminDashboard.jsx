import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard({ onLogout }) {
  const [claims, setClaims] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/admin/claims/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => setClaims(res.data))
      .catch(() => onLogout());
  }, []);

  return (
    <div className="page">
      <nav>
        <h2>Admin Dashboard</h2>
        <button onClick={onLogout}>Logout</button>
      </nav>

      <table>
        <thead>
          <tr>
            <th>Claim ID</th>
            <th>Name</th>
            <th>Amount</th>
            <th>Risk</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {claims.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>₹{c.amount}</td>
              <td>{c.risk}</td>
              <td>{c.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
