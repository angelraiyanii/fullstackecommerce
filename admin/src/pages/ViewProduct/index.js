import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Divider from "@mui/material/Divider";
import Rating from "@mui/material/Rating";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import { MdEdit, MdArrowBack, MdDelete, MdShoppingCart } from "react-icons/md";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

const ProductView = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/products/${id}`);
      
      if (!res.ok) {
        throw new Error(`Failed to fetch product: ${res.status}`);
      }
      
      const data = await res.json();
      setProduct(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching product:", error);
      setError(error.message);
      setLoading(false);
      showSnackbar(`Error: ${error.message}`, "error");
    }
  };

  const showSnackbar = (message, severity = "success") => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }
      
      showSnackbar("Product deleted successfully");
      // Navigate to products list page after successful deletion
      setTimeout(() => {
        window.location.href = "/products";
      }, 1500);
    } catch (error) {
      console.error("Error deleting product:", error);
      showSnackbar(`Failed to delete product: ${error.message}`, "error");
    } finally {
      setDeleteDialogOpen(false);
    }
  };

  if (loading) {
    return (
      <div className="right-content w-100 d-flex justify-content-center align-items-center" style={{ minHeight: "70vh" }}>
        <CircularProgress />
        <Typography variant="h6" className="ms-3">Loading product details...</Typography>
      </div>
    );
  }

  if (error) {
    return (
      <div className="right-content w-100 d-flex justify-content-center align-items-center" style={{ minHeight: "70vh" }}>
        <Paper elevation={3} className="p-4">
          <Typography variant="h5" color="error" gutterBottom>Error loading product</Typography>
          <Typography>{error}</Typography>
          <Link to="/products">
            <Button variant="contained" color="primary" className="mt-3">
              <MdArrowBack /> Back to Products
            </Button>
          </Link>
        </Paper>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="right-content w-100 d-flex justify-content-center align-items-center" style={{ minHeight: "70vh" }}>
        <Paper elevation={3} className="p-4">
          <Typography variant="h5" gutterBottom>Product not found</Typography>
          <Link to="/products">
            <Button variant="contained" color="primary" className="mt-3">
              <MdArrowBack /> Back to Products
            </Button>
          </Link>
        </Paper>
      </div>
    );
  }

  return (
    <div className="right-content w-100">
      <br/><br/><br/>
      
      <div className="mb-4">
        <Breadcrumbs aria-label="breadcrumb">
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            Dashboard
          </Link>
          <Link to="/products" style={{ textDecoration: "none", color: "inherit" }}>
            Products
          </Link>
          <Typography color="textPrimary">{product.productName}</Typography>
        </Breadcrumbs>
      </div>
      
      <Paper elevation={3} className="p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <Typography variant="h4" component="h1">
            Product Details
          </Typography>
          <div>
            <Link to="/products">
              <Button variant="outlined" startIcon={<MdArrowBack />} className="me-2">
                Back
              </Button>
            </Link>
            &nbsp;

            <Link to={`/product/edit/${product._id}`}>
              <Button variant="contained" color="success" startIcon={<MdEdit />} className="me-2">
                Edit
              </Button>
            </Link>
            &nbsp;
            <Button 
              variant="contained" 
              color="error" 
              startIcon={<MdDelete />}
              onClick={() => setDeleteDialogOpen(true)}
            >
              Delete
            </Button>
          </div>
        </div>
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <Card elevation={2}>
              {product.productImages && product.productImages.length > 0 ? (
                <CardMedia
                  component="img"
                  height="400"
                  image={`http://localhost:5000/uploads/${product.productImages[selectedImage]}`}
                  alt={product.productName}
                  style={{ objectFit: "contain", backgroundColor: "#f9f9f9" }}
                />
              ) : (
                <div style={{ height: "300px", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#f5f5f5" }}>
                  <Typography variant="body1" color="textSecondary">No Image Available</Typography>
                </div>
              )}
              
              {/* Thumbnail images if there are more than one */}
              {product.productImages && product.productImages.length > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 2, p: 1 }}>
                  {product.productImages.map((img, index) => (
                    <Box 
                      key={index}
                      sx={{ 
                        width: 60, 
                        height: 60, 
                        border: index === selectedImage ? '2px solid #1976d2' : '1px solid #ddd',
                        overflow: 'hidden',
                        cursor: 'pointer'
                      }}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img 
                        src={`http://localhost:5000/uploads/${img}`} 
                        alt={`Thumbnail ${index}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Box>
                  ))}
                </Box>
              )}
            </Card>
          </Grid>
          
          <Grid item xs={12} md={7}>
            <Card elevation={2}>
              <CardContent>
                <Typography variant="h5" component="h2" gutterBottom>
                  {product.productName}
                </Typography>
                
                <Box display="flex" alignItems="center" mb={2}>
                  <Rating
                    value={parseFloat(product.rating) || 0}
                    precision={0.5}
                    readOnly
                  />
                  <Typography variant="body2" color="textSecondary" ml={1}>
                    ({product.rating}/5)
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <Chip label={product.category} color="primary" size="small" />
                  <Chip label={product.brand} color="info" size="small" />
                  {product.isFeatured && <Chip label="Featured" color="secondary" size="small" />}
                  {product.productStock <= 5 && <Chip label="Low Stock" color="error" size="small" />}
                </Box>
                
                <Typography variant="h6" gutterBottom>
                  {product.discountPrice < product.regularPrice ? (
                    <>
                      <span style={{ textDecoration: 'line-through', color: '#999', marginRight: '10px' }}>
                        ${product.regularPrice}
                      </span>
                      <span style={{ color: '#e53935' }}>${product.discountPrice}</span>
                      <span style={{ fontSize: '0.8rem', color: '#4caf50', marginLeft: '10px' }}>
                        {Math.round((1 - product.discountPrice / product.regularPrice) * 100)}% OFF
                      </span>
                    </>
                  ) : (
                    <span>${product.regularPrice}</span>
                  )}
                </Typography>
                
                <Divider sx={{ my: 2 }} />
                
               
                
                <Typography variant="subtitle1" gutterBottom>
                  <strong>Stock:</strong> {product.productStock} units available
                </Typography>
                
                <Divider sx={{ my: 2 }} />
                
              
                
               
                
                <Divider sx={{ my: 2 }} />
                
                <Box mt={3}>
                  <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                    Product ID: {product._id}
                  </Typography>
                  <Typography variant="subtitle2" color="textSecondary">
                    Last Updated: {new Date(product.updatedAt || Date.now()).toLocaleString()}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete "{product.productName}"? This action cannot be undone.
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

export default ProductView;