import React from 'react';

function Settings() {
  return (
    <div className="container-fluid p-3">
      <h2>Settings</h2>
      <p>This is the Settings page.</p>
      <form>
        <div className="mb-3">
          <label className="form-label">Site Name</label>
          <input type="text" className="form-control" placeholder="Enter site name" />
        </div>
        <div className="mb-3">
          <label className="form-label">Admin Email</label>
          <input type="email" className="form-control" placeholder="Enter admin email" />
        </div>
        <button className="btn btn-primary">Save Changes</button>
      </form>
    </div>
  );
}

export default Settings;
