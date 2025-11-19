import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  CircularProgress,
} from "@mui/material";
import { Edit, Delete, Visibility } from "@mui/icons-material";
import MainCard from "ui-component/cards/MainCard";
import { debounce } from "lodash";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

const ProductTable = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [viewMode, setViewMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/api/products`);
      setProducts(res.data.products || []);
      setError(null);
    } catch (err) {
      setError("Failed to load products. Please check the API.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearchChange = useCallback(
    debounce((event) => {
      setSearchQuery(event.target.value);
    }, 300),
    []
  );

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product?.title?.toLowerCase()?.includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  const handleOpen = () => {
    setEditMode(false);
    setViewMode(false);
    setSelectedProduct(null);
    addFormik.resetForm();
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditMode(false);
    setViewMode(false);
    setSelectedProduct(null);
  };

  const handleEdit = (product) => {
    setEditMode(true);
    setViewMode(false);
    setSelectedProduct(product);
    addFormik.setValues(product);
    setOpen(true);
  };

  const handleView = (product) => {
    setViewMode(true);
    setEditMode(false);
    setSelectedProduct(product);
    addFormik.setValues(product);
    setOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`${API_BASE_URL}/api/products/${id}`);
        fetchProducts();
      } catch (error) {
        alert("Failed to delete product. Try again.");
      }
    }
  };

  const addFormik = useFormik({
    initialValues: {
      title: "",
      category: "",
      description: "",
      price: "",
      rating: "",
      thumbnail: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Required"),
      category: Yup.string().required("Required"),
      description: Yup.string().required("Required"),
      price: Yup.number().required("Required").min(1),
      rating: Yup.number().required("Required").min(0).max(5),
      thumbnail: Yup.string().url("Invalid URL").required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (editMode && selectedProduct) {
          await axios.put(`${API_BASE_URL}/api/products/${selectedProduct._id}`, values);
        } else {
          await axios.post(`${API_BASE_URL}/api/products`, values);
        }
        fetchProducts();
        handleClose();
        resetForm();
      } catch (error) {
        alert("Operation failed. Check console for details.");
      }
    },
  });

  return (
    <MainCard title="Product Table" sx={{ backgroundColor: "#000", padding: 2, color: "yellow" }}>
      <TextField
        label="Search products..."
        fullWidth
        onChange={handleSearchChange}
        sx={{ marginBottom: 3, backgroundColor: "white", borderRadius: 1 }}
      />
      <Button
        variant="contained"
        onClick={handleOpen}
        sx={{ backgroundColor: "#FFD700", color: "black", "&:hover": { backgroundColor: "#FFC107" }, marginBottom: 2 }}
      >
        Add Product
      </Button>
      {loading ? <CircularProgress sx={{ color: "yellow" }} /> : error ? <p>{error}</p> : (
        <TableContainer component={Paper} sx={{ backgroundColor: "black" }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#FFD700" }}>
              <TableRow>
                <TableCell sx={{ color: "black", fontWeight: "bold" }}>Thumbnail</TableCell>
                <TableCell sx={{ color: "black", fontWeight: "bold" }}>Title</TableCell>
                <TableCell sx={{ color: "black", fontWeight: "bold" }}>Category</TableCell>
                <TableCell sx={{ color: "black", fontWeight: "bold" }}>Price</TableCell>
                <TableCell sx={{ color: "black", fontWeight: "bold" }}>Rating</TableCell>
                <TableCell sx={{ color: "black", fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <TableRow key={product._id}>
                    <TableCell>
                      <img src={product.thumbnail} alt={product.title} style={{ width: 50, borderRadius: 5 }} />
                    </TableCell>
                    <TableCell sx={{ color: "yellow" }}>{product.title}</TableCell>
                    <TableCell sx={{ color: "yellow" }}>{product.category}</TableCell>
                    <TableCell sx={{ color: "yellow" }}>${product.price}</TableCell>
                    <TableCell sx={{ color: "yellow" }}>{product.rating}</TableCell>
                    <TableCell>
                      <IconButton onClick={() => handleView(product)}><Visibility sx={{ color: "#FFD700" }} /></IconButton>
                      <IconButton onClick={() => handleEdit(product)}><Edit sx={{ color: "#FFEA00" }} /></IconButton>
                      <IconButton onClick={() => handleDelete(product._id)}><Delete sx={{ color: "red" }} /></IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : <TableRow><TableCell colSpan={6} align="center" sx={{ color: "yellow" }}>No products found.</TableCell></TableRow>}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle sx={{ backgroundColor: "#FFD700", color: "black" }}>
          {viewMode ? "View Product" : editMode ? "Edit Product" : "Add Product"}
        </DialogTitle>
        <DialogContent>
          {Object.keys(addFormik.initialValues).map((field) => (
            <TextField key={field} fullWidth label={field} {...addFormik.getFieldProps(field)} disabled={viewMode} sx={{ marginBottom: 2 }} />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} sx={{ color: "black", backgroundColor: "#FFD700" }}>Close</Button>
          {!viewMode && <Button onClick={addFormik.handleSubmit} sx={{ backgroundColor: "#FFD700", color: "black" }}>{editMode ? "Update" : "Add"}</Button>}
        </DialogActions>
      </Dialog>
    </MainCard>
  );
};

export default ProductTable;
