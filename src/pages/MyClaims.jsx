import "./Dashboard.css";

function MyClaims() {
  return (
    <div className="claims-page">
      <h3>My Claims</h3>

      <div className="table-card">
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
  );
}

export default MyClaims;
