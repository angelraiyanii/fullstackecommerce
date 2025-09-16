import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import apple from  "../../assets/images/apple.jpg";
import cap from  "../../assets/images/cap.jpg";
import cola from "../../assets/images/cola.jpg";
import donut from "../../assets/images/donut.jpg";


const orders = [
  {
    id: 1,
    image: apple, // Correct way
    name: "apples",
    status: "Delivered",
    price: "$120",
  },
  {
    id: 2,
    image: cap, // Correct way
    name: "capsicum",
    status: "Shipped",
    price: "$150",
  },
  {
    id: 3,
    image: cola, // Correct way
    name: "coca cola",
    status: "Processing",
    price: "$60",
  },
  {
    id: 4,
    image: donut, // Correct way
    name: "Donut",
    status: "Processing",
    price: "$60",
  },
];

const MyOrders = () => {
  const navigate = useNavigate();

  return (
    <div className="my-orders-page">
      <h2>My Orders</h2>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Product Name</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <img src={order.image} alt={order.name} className="order-image" />
                </TableCell>
                <TableCell>{order.name}</TableCell>
                <TableCell>{order.status}</TableCell>
                <TableCell>{order.price}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => navigate(`/review/${order.id}`)}
                  >
                    Review
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Link to="/myaccount">
      <Button>Go to Account</Button>
      </Link>
    </div>
  );
};

export default MyOrders;
