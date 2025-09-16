import React, { useState, useEffect } from "react";
import { MdDelete, MdSearch, MdClear } from "react-icons/md";
import { IoMdMail } from "react-icons/io";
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

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredContacts, setFilteredContacts] = useState([]);
  const itemsPerPage = 5;
  const [replyDialogOpen, setReplyDialogOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  useEffect(() => {
    // Filter contacts based on search term
    const results = contacts.filter(contact => 
      contact.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.message?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredContacts(results);
    setPage(1); // Reset to first page when search changes
  }, [searchTerm, contacts]);

  const fetchContacts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/contact/messages");
      console.log("Response status:", res.status);
  
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
        setError("Failed to fetch contacts. Please try again later.");
      }
  
      const data = await res.json();
      console.log("Fetched contacts:", data);
      const contactsArray = Array.isArray(data) ? data : [];
      setContacts(contactsArray);
      setFilteredContacts(contactsArray);
      setError(null);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      setError("Failed to fetch contacts. Please try again later.");
    }
  };

  const handleReply = async () => {
    try {
      // Send the reply message to the backend for email sending
      const res = await fetch("http://localhost:5000/api/reply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: selectedContact.email, // Contact's email
          message: replyMessage, // The reply message entered by the user
        }),
      });
  
      if (!res.ok) {
        throw new Error("Failed to send reply");
      }
  
      setReplyDialogOpen(false);
      setSnackbarOpen(true);
      setReplyMessage(""); // Clear the reply message
    } catch (error) {
      console.error("Error sending reply:", error);
      setError("Failed to send reply. Please try again.");
    }
  };

  const handleDelete = async () => {
    try {
      await fetch(`http://localhost:5000/api/contact/messages/${contactToDelete}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      setContacts(contacts.filter(contact => contact._id !== contactToDelete));
      setFilteredContacts(filteredContacts.filter(contact => contact._id !== contactToDelete));
      setDeleteDialogOpen(false);
      setSnackbarOpen(true);
    } catch (error) {
      console.error("Error deleting contact:", error);
      setError("Failed to delete contact. Please try again.");
    }
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const clearSearch = () => {
    setSearchTerm("");
  };

  const paginatedData = filteredContacts.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="right-content w-100">
      <br/>
      <br/>
      <br/>
      <h2>Contact List</h2>
      
      {error && <Alert severity="error" style={{ marginBottom: '15px' }}>{error}</Alert>}
      
      {/* Search Box */}
      <div className="search-container mb-3">
        <TextField
          fullWidth
          label="Search contacts"
          value={searchTerm}
          onChange={handleSearchChange}
          variant="outlined"
          placeholder="Search by name, email, or message content..."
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
        {filteredContacts.length > 0 ? (
          <>
            <table className="table table-bordered v-align">
              <thead className="thead-dark">
                <tr>
                  <th>ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((contact) => (
                  <tr key={contact._id}>
                    <td>{contact._id}</td>
                    <td>{contact.name}</td>
                    <td>{contact.email}</td>
                    <td>{contact.message}</td>
                    <td>
                      <Button variant="contained" color="primary" onClick={() => { setSelectedContact(contact); setReplyDialogOpen(true); }}>
                        <IoMdMail /> Reply
                      </Button>
                      &nbsp;&nbsp;
                      <Button variant="contained" color="error" onClick={() => { setContactToDelete(contact._id); setDeleteDialogOpen(true); }}>
                        <MdDelete /> Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pagination 
              count={Math.ceil(filteredContacts.length / itemsPerPage)} 
              page={page} 
              onChange={(e, value) => setPage(value)} 
              color="primary" 
            />
          </>
        ) : (
          <p>{searchTerm ? "No contacts found matching your search." : "No contacts found."}</p>
        )}
      </div>

      <Dialog open={replyDialogOpen} onClose={() => setReplyDialogOpen(false)}>
        <DialogTitle>Reply to {selectedContact?.name}</DialogTitle>
        <DialogContent>
          <TextField label="Message" fullWidth multiline rows={4} value={replyMessage} onChange={(e) => setReplyMessage(e.target.value)} margin="dense" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReplyDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleReply} color="primary">Send</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Are you sure you want to delete this contact?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error">Delete</Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
        <Alert onClose={() => setSnackbarOpen(false)} severity="success">
          {contactToDelete ? "Contact deleted successfully!" : "Reply sent successfully!"}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Contacts;