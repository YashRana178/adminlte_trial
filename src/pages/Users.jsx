const Users = () => {
  return (
    <>
      <h1>Users</h1>

      <div className="card mt-3">
        <div className="card-body">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>abc </td>
                <td>xyz@example.com</td>
              </tr>
              <tr>
                <td>2</td>
                <td>abc2</td>
                <td>xyz2@example.com</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Users;
