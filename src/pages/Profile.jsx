const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <h3>No user data found</h3>;
  }

  return (
    <div className="card shadow-sm" style={{ maxWidth: "450px" }}>
      <div className="card-header bg-primary text-white">
        My Profile
      </div>

      <div className="card-body">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>
    </div>
  );
};

export default Profile;
