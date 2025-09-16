import React, { useState } from "react";

const OrderList = () => {
  const [orders, setOrders] = useState([
    {
      id: 1,
      customerName: "John Doe",
      date: "2025-03-13",
      status: "Pending",
      total: "$150.00",
    },
    {
      id: 2,
      customerName: "Jane Smith",
      date: "2025-03-12",
      status: "Shipped",
      total: "$220.00",
    },
    {
      id: 3,
      customerName: "Robert Brown",
      date: "2025-03-11",
      status: "Delivered",
      total: "$340.00",
    },
  ]);

  const handleDelete = (id) => {
    setOrders(orders.filter((order) => order.id !== id));
  };

  return (
    <div className="order-container">
      <div className="header">
        <h2>Order List</h2>
      </div>
      <table>
        <thead>
          <tr>
            <th>UID</th>
            <th>Customer Name</th>
            <th>Date</th>
            <th>Status</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.length > 0 ? (
            orders.map((order, index) => (
              <tr key={order.id}>
                <td>{index + 1}</td>
                <td>{order.customerName}</td>
                <td>{order.date}</td>
                <td>
                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
                <td>{order.total}</td>
                <td>
                
                  <button className="delete-button" onClick={() => handleDelete(order.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="no-orders">
                No orders available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrderList;
