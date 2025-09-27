export default function Dashboard() {
    return (
      <div>
        <h2>Dashboard</h2>
        <div className="row mt-4">
          <div className="col-md-3">
            <div className="card p-3 text-center shadow">
              <h5>Total Products</h5>
              <p className="fs-3">120</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 text-center shadow">
              <h5>Total Categories</h5>
              <p className="fs-3">15</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 text-center shadow">
              <h5>Users</h5>
              <p className="fs-3">350</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 text-center shadow">
              <h5>Orders</h5>
              <p className="fs-3">75</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  