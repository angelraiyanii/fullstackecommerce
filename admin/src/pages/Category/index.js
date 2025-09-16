import React, { useState, useEffect } from "react";
import Pagination from "@mui/material/Pagination";
import Button from "@mui/material/Button";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Chip from "@mui/material/Chip";
import { emphasize, styled } from "@mui/material/styles";
import HomeIcon from "@mui/icons-material/Home";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { Link } from "react-router-dom";
import { MdDelete, MdEdit, MdSearch } from "react-icons/md";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";

const StyledBreadcrumb = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  height: theme.spacing(3),
  fontWeight: theme.typography.fontWeightRegular,
  "&:hover, &:focus": {
    backgroundColor: theme.palette.grey[300],
  },
  "&:active": {
    boxShadow: theme.shadows[1],
    backgroundColor: emphasize(theme.palette.grey[300], 0.12),
  },
}));

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;
  const [open, setOpen] = useState(false);
  const [editCategory, setEditCategory] = useState({ _id: "", name: "", color: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCategories, setFilteredCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    // Filter categories whenever searchTerm or categories change
    filterCategories();
  }, [searchTerm, categories]);

  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/categories");
      const data = await res.json();
      const categoryData = Array.isArray(data) ? data : [];
      setCategories(categoryData);
      setFilteredCategories(categoryData);
    } catch (error) {
      console.error("Error fetching categories:", error);
      setCategories([]);
      setFilteredCategories([]);
    }
  };

  const filterCategories = () => {
    if (!searchTerm.trim()) {
      setFilteredCategories(categories);
      setPage(1); // Reset to first page when clearing search
    } else {
      const filtered = categories.filter(category => 
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCategories(filtered);
      setPage(1); // Reset to first page when searching
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDelete = async (_id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    try {
      await fetch(`http://localhost:5000/api/categories/${_id}`, { method: "DELETE" });
      setCategories((prev) => prev.filter((c) => c._id !== _id));
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  const handleEditClick = (category) => {
    console.log("Editing category:", category); // Debugging log
    setEditCategory(category);
    setOpen(true);
  };

  const handleUpdate = async () => {
    try {
      console.log("Updating category:", editCategory);
  
      const formData = new FormData();
      formData.append("name", editCategory.name);
      formData.append("color", editCategory.color);
  
      if (editCategory.imageFile) {
        formData.append("image", editCategory.imageFile);
      }
  
      const response = await fetch(`http://localhost:5000/api/categories/${editCategory._id}`, {
        method: "PUT",
        body: formData,
      });
  
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to update category: ${errorText}`);
      }
  
      console.log("Category updated successfully");
      fetchCategories(); // Refresh category list
      setOpen(false); // Close the dialog
    } catch (error) {
      console.error("Error updating category:", error);
    }
  };

  const paginatedData = filteredCategories.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="right-content w-100">
      <br/>
      <br/>
      <br/>
      <div className="d-flex justify-content-between align-items-center">
        <h2>Category List</h2>
        <Link to="/category/add">
          <Button variant="contained" color="primary">Add Category</Button>
        </Link>
      </div>

      <div className="search-bar my-3">
        <TextField
          fullWidth
          label="Search by category name"
          variant="outlined"
          value={searchTerm}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </div>

      <div className="table-responsive mt-3">
        <table className="table table-bordered v-align">
          <thead className="thead-dark">
            <tr>
              <th>UID</th>
              <th>NAME</th>
              <th>IMAGE</th>
              <th>COLOR</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((category) => (
                <tr key={category._id}>
                  <td>{category._id}</td>
                  <td>{category.name}</td>
                  <td>
                    {category.images?.length > 0 ? (
                      <img
                        src={`http://localhost:5000/${category.images[0].replace(/\\/g, "/")}`}
                        alt={category.name}
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                          borderRadius: "5px",
                        }}
                      />
                    ) : (
                      <span>No Image</span>
                    )}
                  </td>
                  <td>
                    <span style={{ backgroundColor: category.color, padding: "5px 10px", borderRadius: "4px" }}>
                      {category.color}
                    </span>
                  </td>
                  <td>
                    <Link to={`/category/view/${category._id}`}>
                      <Button variant="contained" color="info">View</Button>
                    </Link>
                    &nbsp;
                    <Button variant="contained" color="success" onClick={() => handleEditClick(category)}>
                      <MdEdit />Edit
                    </Button>
                    <Button variant="contained" color="error" onClick={() => handleDelete(category._id)} style={{ marginLeft: "5px" }}>
                      <MdDelete /> Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  {searchTerm ? "No categories found matching your search" : "No categories available"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {filteredCategories.length > 0 && (
          <div className="d-flex justify-content-center mt-3">
            <Pagination 
              count={Math.ceil(filteredCategories.length / itemsPerPage)} 
              page={page} 
              onChange={(e, value) => setPage(value)} 
              color="primary" 
            />
          </div>
        )}
      </div>

      {/* Edit Category Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Edit Category</DialogTitle>
        <DialogContent>
          <TextField fullWidth margin="dense" label="Category Name" value={editCategory.name} onChange={(e) => setEditCategory({ ...editCategory, name: e.target.value })} />
          <TextField fullWidth margin="dense" label="Color" value={editCategory.color} onChange={(e) => setEditCategory({ ...editCategory, color: e.target.value })} />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setEditCategory({ ...editCategory, imageFile: e.target.files[0] })}
            style={{ marginTop: "10px" }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} color="secondary">Cancel</Button>
          <Button onClick={handleUpdate} color="primary">Update</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default CategoryList;