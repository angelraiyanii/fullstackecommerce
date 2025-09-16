import React, { useState, useEffect } from "react";
import { MdDelete, MdEdit, MdSearch, MdClear } from "react-icons/md";
import Pagination from "@mui/material/Pagination";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import { Link, useNavigate } from "react-router-dom";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const itemsPerPage = 5;
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    // Filter users based on search term
    const results = users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(results);
    setPage(1); // Reset to first page when search changes
  }, [searchTerm, users]);

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/users");
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      const data = await res.json();
      const userArray = Array.isArray(data) ? data : [];
      setUsers(userArray);
      setFilteredUsers(userArray);
      setError(null);
    } catch (error) {
      setError("Failed to fetch users. Please try again later.");
    }
  };

  const handleDelete = async () => {
    try {
      await fetch(`http://localhost:5000/api/auth/users/${userToDelete}`, {
        method: "DELETE",
      });
      setUsers(users.filter(user => user._id !== userToDelete));
      setFilteredUsers(filteredUsers.filter(user => user._id !== userToDelete));
      setDeleteDialogOpen(false);
      setSnackbarOpen(true);
    } catch (error) {
      setError("Failed to delete user. Please try again.");
    }
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const clearSearch = () => {
    setSearchTerm("");
  };

  const paginatedData = filteredUsers.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="right-content w-100">
      <br/>
      <br/>
      <h2>User List</h2>
      <Link to="/addUser">
      </Link>
      {error && <Alert severity="error" style={{ marginBottom: '15px' }}>{error}</Alert>}
      
      {/* Search Box */}
      <div className="search-container mb-3">
        <TextField
          fullWidth
          label="Search users"
          value={searchTerm}
          onChange={handleSearchChange}
          variant="outlined"
          placeholder="Search by name, email, phone, or role..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MdSearch />
              </InputAdornment>
            ),
            endAdornment: searchTerm && (
              <InputAdornment position="end">
                <IconButton onClick={clearSearch} size="small">
                  <MdClear />
                </IconButton>
              </InputAdornment>
            )
          }}
        />
      </div>
      
      <div className="table-responsive mt-3">
        {filteredUsers.length > 0 ? (
          <>
            <table className="table table-bordered v-align">
              <thead className="thead-dark">
                <tr>
                  <th>ID</th>
                  <th>Profile</th>
                  <th>Full Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((user) => (
                  <tr key={user._id}>
                    <td>{user._id}</td>
                    <td>
                      {user.profilePicture ? (
                        <img
                          src={`http://localhost:5000/${user.profilePicture.replace(/\\/g, "/")}`}
                          alt={user.name}
                          style={{ width: "50px", height: "50px", borderRadius: "50%" }}
                        />
                      ) : (
                        <span>No Image</span>
                      )}
                    </td>
                    <td>{user.name}</td>
                    <td>{user.phone}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>
                      <Button variant="contained" color="info" onClick={() => navigate(`/edit-user/${user._id}`)}>
                        <MdEdit /> Edit
                      </Button>
                      <br /><br />
                      <Button variant="contained" color="error" onClick={() => { setUserToDelete(user._id); setDeleteDialogOpen(true); }}>
                        <MdDelete /> Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pagination 
              count={Math.ceil(filteredUsers.length / itemsPerPage)} 
              page={page} 
              onChange={(e, value) => setPage(value)} 
              color="primary" 
            />
          </>
        ) : (
          <p>{searchTerm ? "No users found matching your search." : "No users found."}</p>
        )}
      </div>
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Are you sure you want to delete this user?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error">Delete</Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
        <Alert onClose={() => setSnackbarOpen(false)} severity="success">User deleted successfully!</Alert>
      </Snackbar>
    </div>
  );
};

export default UserList;