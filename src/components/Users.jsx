import { useEffect, useState } from "react";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);

  const USERS_PER_PAGE = 5;

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const start = (page - 1) * USERS_PER_PAGE;
  const visibleUsers = users.slice(start, start + USERS_PER_PAGE);

  return (
    <>
      <h2 className="mb-4">Users</h2>

      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
              </tr>
            </thead>
            <tbody>
              {visibleUsers.map((u, i) => (
                <tr key={u.id}>
                  <td>{start + i + 1}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.company.name}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="d-flex justify-content-between">
            <button
              className="btn btn-secondary"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>

            <span>Page {page}</span>

            <button
              className="btn btn-secondary"
              disabled={start + USERS_PER_PAGE >= users.length}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Users;
