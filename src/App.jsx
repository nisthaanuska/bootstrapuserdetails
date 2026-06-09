import "./App.css";
import "bootstrap-icons/font/bootstrap-icons.css";
const users = [
  {
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    role: "Admin",
    status: "Active",
    joined: "May 12, 2024",
  },
  {
    name: "Michael Brown",
    email: "michael.b@email.com",
    role: "Editor",
    status: "Active",
    joined: "May 10, 2024",
  },
  {
    name: "Emily Davis",
    email: "emily.d@email.com",
    role: "Viewer",
    status: "Active",
    joined: "May 8, 2024",
  },
  {
    name: "David Wilson",
    email: "david.w@email.com",
    role: "Editor",
    status: "Inactive",
    joined: "May 5, 2024",
  },
  {
    name: "Jessica Lee",
    email: "jessica.l@email.com",
    role: "Viewer",
    status: "Active",
    joined: "May 2, 2024",
  },
  {
    name: " Daniel Martinez",
    email: "daniel.m@email.com",
    role: "Editor",
    status: "Active",
    joined: "April 30, 2024",
  },
  {
    name: "Sophia Taylor",
    email: "sophia.t@email.com",
    role: "Viewer",
    status: "Inactive",
    joined: "April 28, 2024",
  },
  {
    name: "James Anderson",
    email: "james.a@email.com",
    role: "Admin",
    status: "Active",
    joined: "April 25, 2024",
  },
];

function App() {
  return (
    <div className="container py-4">
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">

          <h1 className="fw-bold ">Users</h1>
          <p className="text-dark">
            Manage and view all registered users in your platform.
          </p>

          <div className="d-flex justify-content-between align-items-center my-4 flex-wrap gap-3">
            <div className="d-flex align-items-center border rounded bg-white px-3"
              style={{ maxWidth: "300px" }}
            >
            <i className="bi bi-search text-secondary me-2"></i>

            <input type="text"className="form-control border-0 shadow-none"
              placeholder="Search users..."
            />
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-secondary">
                <i className="bi bi-funnel me-2"></i>
                Filter
              </button>

              <button className="btn gradient-btn">
                <i className="bi bi-plus-lg me-2"></i>
                Add User
              </button>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-bordered border-light table-hover align-middle">
              <thead>
                <tr className="table-active">
                  <th>
                    <input type="checkbox" />
                  </th>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => (
                  <tr key={index}>
                    <td>
                      <input type="checkbox" />
                    </td>

                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={`https://i.pravatar.cc/40?img=${index + 1}`}
                          alt=""
                          className="rounded-circle"
                        />
                        {user.name}
                      </div>
                    </td>

                    <td>{user.email}</td>

                    <td>
                      <span
                        className={`badge ${
                          user.role === "Admin"
                            ? "text-bg-primary"
                            : user.role === "Editor"
                            ? "text-bg-info"
                            : "text-bg-warning"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`badge ${
                          user.status === "Active"
                            ? "text-bg-success"
                            : "text-bg-danger"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td>{user.joined}</td>

                    <td className="text-center action-column">
                      <i className="bi bi-three-dots-vertical action-icon"></i>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-3">
            <p className="text-secondary mb-0">
              Showing 1 to 8 of 24 users
            </p>

            <div className="d-flex gap-2">
              <button className="btn btn-light border">
                <i className="bi bi-chevron-left"></i>
              </button>

              <button className="btn page-active">1</button>
              <button className="btn btn-light border">2</button>
              <button className="btn btn-light border">3</button>

              <button className="btn btn-light border">
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
