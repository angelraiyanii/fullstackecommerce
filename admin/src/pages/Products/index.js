import React, { useState, useEffect } from "react";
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
import SearchIcon from "@mui/icons-material/Search";
import { Link } from "react-router-dom";
import { MdDelete, MdEdit } from "react-icons/md";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    // Filter products whenever searchTerm or products list changes
    handleSearch();
  }, [searchTerm, products]);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      const productData = Array.isArray(data) ? data : [];
      setProducts(productData);
      setFilteredProducts(productData);
    } catch (error) {
      console.error("Error fetching products:", error);
      showSnackbar("Failed to fetch products", "error");
    }
  };

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredProducts(products);
      setPage(1); // Reset to first page when clearing search
    } else {
      const filtered = products.filter(product => 
        product.productName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProducts(filtered);
      setPage(1); // Reset to first page when searching
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const showSnackbar = (message, severity = "success") => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleEdit = (product) => {
    setSelectedProduct({ ...product, newImage: null });
    setEditDialogOpen(true);
  };

  const handleInputChange = (e) => {
    setSelectedProduct({ ...selectedProduct, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedProduct({ ...selectedProduct, newImage: file });
    }
  };

  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      
      // Append only necessary fields
      Object.keys(selectedProduct).forEach((key) => {
        if (key !== "newImage" && key !== "productImages") {
          formData.append(key, selectedProduct[key]);
        }
      });

      // Append new image if selected
      if (selectedProduct.newImage) {
        formData.append("productImage", selectedProduct.newImage);
      }

      const response = await fetch(`http://localhost:5000/api/products/${selectedProduct._id}`, {
        method: "PUT",
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }

      fetchProducts();
      setEditDialogOpen(false);
      showSnackbar("Product updated successfully");
    } catch (error) {
      console.error("Error updating product:", error);
      showSnackbar(`Error updating product: ${error.message}`, "error");
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/products/${productToDelete}`, {
        method: "DELETE",
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }
      
      fetchProducts();
      setDeleteDialogOpen(false);
      showSnackbar("Product deleted successfully");
    } catch (error) {
      console.error("Error deleting product:", error);
      showSnackbar(`Failed to delete product: ${error.message}`, "error");
    }
  };

  const paginatedData = filteredProducts.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="right-content w-100">
      <br/><br/><br/>
      
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Product List</h2>
        <Link to="/product/Upload">
          <Button variant="contained" color="primary">Add Products</Button>
        </Link>
      </div>
      
      <div className="search-bar mb-3">
        <TextField
          fullWidth
          label="Search products by name"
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
              <th>PRODUCT NAME</th>
              <th>DESCRIPTION</th>
              <th>IMAGE</th>
              <th>REGULAR PRICE</th>
              <th>DISCOUNT PRICE</th>
              <th>STOCK</th>
              <th>BRAND</th>
              <th>CATEGORY</th>
              <th>RATING</th>
              <th>FEATURED</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((product) => (
                <tr key={product._id}>
                  <td>{product.uid}</td>
                  <td>{product.productName}</td>
                  <td>{product.productDesc}</td>
                  <td>
                    {product.productImages?.length > 0 ? (
                      <img 
                        src={`http://localhost:5000/uploads/${product.productImages[0]}`} 
                        alt={product.productName} 
                        style={{ width: "50px", height: "50px", objectFit: "cover" }} 
                      />
                    ) : (
                      <span>No Image</span>
                    )}
                  </td>
                  <td>${product.regularPrice}</td>
                  <td>${product.discountPrice}</td>
                  <td>{product.productStock}</td>
                  <td>{product.brand}</td>
                  <td>{product.category}</td>
                  <td>{product.rating}</td>
                  <td>{product.isFeatured ? "Yes" : "No"}</td>
                  <td>
                    <Link to={`/product/view/${product._id}`}>
                      <Button variant="contained" color="info">View</Button>
                    </Link>
                    <br/><br/>
                    <Button variant="contained" color="success" onClick={() => handleEdit(product)}>
                      <MdEdit /> Edit
                    </Button>
                    <br/><br/>
                    <Button 
                      variant="contained" 
                      color="error" 
                      onClick={() => { 
                        setProductToDelete(product._id); 
                        setDeleteDialogOpen(true); 
                      }}
                    >
                      <MdDelete /> Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="12" className="text-center">
                  {searchTerm ? "No products found matching your search" : "No products available"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
        
        {filteredProducts.length > 0 && (
          <div className="d-flex justify-content-center mt-3">
            <Pagination 
              count={Math.ceil(filteredProducts.length / itemsPerPage)} 
              page={page} 
              onChange={(e, value) => setPage(value)} 
              color="primary" 
            />
          </div>
        )}
      </div>

      {/* Edit Product Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Edit Product</DialogTitle>
        <DialogContent>
          {selectedProduct && (
            <>
              <TextField 
                name="productName" 
                label="Product Name" 
                fullWidth 
                value={selectedProduct.productName || ''} 
                onChange={handleInputChange} 
                margin="dense" 
              />
              <TextField 
                name="productDesc" 
                label="Description" 
                fullWidth 
                multiline
                rows={3}
                value={selectedProduct.productDesc || ''} 
                onChange={handleInputChange} 
                margin="dense" 
              />
              <div className="row">
                <div className="col-md-6">
                  <TextField 
                    name="regularPrice" 
                    label="Regular Price" 
                    fullWidth 
                    type="number"
                    value={selectedProduct.regularPrice || ''} 
                    onChange={handleInputChange} 
                    margin="dense" 
                  />
                </div>
                <div className="col-md-6">
                  <TextField 
                    name="discountPrice" 
                    label="Discount Price" 
                    fullWidth 
                    type="number"
                    value={selectedProduct.discountPrice || ''} 
                    onChange={handleInputChange} 
                    margin="dense" 
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <TextField 
                    name="productStock" 
                    label="Stock" 
                    fullWidth 
                    type="number"
                    value={selectedProduct.productStock || ''} 
                    onChange={handleInputChange} 
                    margin="dense" 
                  />
                </div>
                <div className="col-md-6">
                  <TextField 
                    name="brand" 
                    label="Brand" 
                    fullWidth 
                    value={selectedProduct.brand || ''} 
                    onChange={handleInputChange} 
                    margin="dense" 
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <TextField 
                    name="category" 
                    label="Category" 
                    fullWidth 
                    value={selectedProduct.category || ''} 
                    onChange={handleInputChange} 
                    margin="dense" 
                  />
                </div>
                <div className="col-md-6">
                  <TextField 
                    name="rating" 
                    label="Rating" 
                    fullWidth 
                    type="number"
                    inputProps={{ min: 0, max: 5, step: 0.1 }}
                    value={selectedProduct.rating || ''} 
                    onChange={handleInputChange} 
                    margin="dense" 
                  />
                </div>
              </div>
              
              <div className="form-check mt-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="isFeatured"
                  name="isFeatured"
                  checked={selectedProduct.isFeatured || false}
                  onChange={(e) => setSelectedProduct({
                    ...selectedProduct,
                    isFeatured: e.target.checked
                  })}
                />
                <label className="form-check-label" htmlFor="isFeatured">
                  Featured Product
                </label>
              </div>
              
              <div className="mt-3">
                <label className="form-label">Product Image</label>
                {selectedProduct.productImages?.length > 0 && (
                  <div className="mb-2">
                    <img 
                      src={`http://localhost:5000/uploads/${selectedProduct.productImages[0]}`} 
                      alt="Current product image" 
                      style={{ width: "100px", height: "100px", objectFit: "cover" }} 
                    />
                    <p className="text-muted small">Current image</p>
                  </div>
                )}
                <input
                  type="file"
                  className="form-control"
                  onChange={handleFileChange}
                />
              </div>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleUpdate} color="primary">Update</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this product? This action cannot be undone.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error">Delete</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar 
        open={snackbarOpen} 
        autoHideDuration={6000} 
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={() => setSnackbarOpen(false)} 
          severity={snackbarSeverity} 
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Products;