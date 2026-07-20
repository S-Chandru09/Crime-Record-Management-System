function Dashboard() {
  return (
    <div>

      <div className="page-header">

        <h1>Dashboard</h1>

        <p>Crime Record Management System</p>

      </div>

      <div className="cards">

        <div className="card">

          <h3>Total Cases</h3>

          <h1>5</h1>

        </div>

        <div className="card">

          <h3>Police Stations</h3>

          <h1>3</h1>

        </div>

        <div className="card">

          <h3>Officers</h3>

          <h1>5</h1>

        </div>

        <div className="card">

          <h3>Victims</h3>

          <h1>5</h1>

        </div>

        <div className="card">

          <h3>Criminals</h3>

          <h1>5</h1>

        </div>

      </div>

      <div className="dashboard-table">

        <h2>Recent Cases</h2>

        <table>

          <thead>

            <tr>

              <th>Case No</th>

              <th>Crime</th>

              <th>Station</th>

              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td>CR1001</td>

              <td>Theft</td>

              <td>MG Road</td>

              <td>
                <span className="open">
                  Open
                </span>
              </td>

            </tr>

            <tr>

              <td>CR1002</td>

              <td>Murder</td>

              <td>Whitefield</td>

              <td>
                <span className="closed">
                  Closed
                </span>
              </td>

            </tr>

            <tr>

              <td>CR1003</td>

              <td>Fraud</td>

              <td>Electronic City</td>

              <td>
                <span className="open">
                  Open
                </span>
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Dashboard;