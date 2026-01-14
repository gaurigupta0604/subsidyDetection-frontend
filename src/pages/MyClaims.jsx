import "./Dashboard.css";

function MyClaims({ claims }) {
  return (
    <div className="claims-page">
      <h3>My Claims</h3>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Claim ID</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {claims.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.created_at}</td>
                <td>₹{c.amount}</td>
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
  );
}

export default MyClaims;
