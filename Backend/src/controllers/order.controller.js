const orderModel = require("../models/order.model");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const handleCreateOrder = async (req, res) => {
  try {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    let id, email, role;
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      id = decoded.id;
      email = decoded.email;
      role = decoded.role;
    } catch (err) {
      return res
        .status(401)
        .json({ message: "Unauthorized", error: err.message });
    }
    const { products, totalPrice } = req.body;
    const customer = req.body.customerDetails || req.body;

    const isOrderExist = await orderModel.findOne({
      "customerDetails.userId": id,
      status: "pending",
    });
    if (isOrderExist) {
      return res
        .status(400)
        .json({
          message:
            "You have a pending order. Please let it be completed before placing a new order.",
        });
    }

    const newOrder = await orderModel.create({
      customerDetails: {
        userId: id,
        userEmail: email,
        fullName: customer.fullName,
        phone: customer.phone,
        address: customer.address,
        pincode: customer.pincode,
      },
      products,
      totalPrice,
    });
    return res
      .status(201)
      .json({
        status: "pending",
        message: "Order created successfully",
        order: newOrder,
      });
  } catch (err) {
    console.error("Error creating order:", err);
    return res
      .status(500)
      .json({
        status: "failed",
        message: "Failed to create order",
        error: err.message,
      });
  }
};

const handleGetAllOrders = async (req, res) => {
  try {
    const orders = await orderModel.find();
    if (orders) {
      return res
        .status(200)
        .json({
          status: "success",
          message: "Successfully fetched orders",
          ordersList: orders,
        });
    } else {
      return res
        .status(404)
        .json({ status: "failed", message: "No order was found" });
    }
  } catch (err) {
    console.error("Error fetching orders:", err);
    return res
      .status(500)
      .json({
        status: "failed",
        message: "Failed to fetch orders",
        error: err.message,
      });
  }
};

const handleGetUserOrders = async (req, res) => {
  const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const { id, email, role } = jwt.verify(token, process.env.JWT_SECRET);
    const orders = await orderModel.find({
      $or: [{ userId: id }, { "customerDetails.userId": id }],
    });
    if (orders) {
      res
        .status(200)
        .json({
          status: "success",
          message: "Successfully fetched orders",
          ordersList: orders,
        });
      return orders;
    } else {
      return res
        .status(404)
        .json({ status: "failed", message: "No order was found" });
    }
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Unauthorized", error: err.message });
  }
};

const handleUpdateStatus = async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;

  try {
    const order = await orderModel.findById(orderId);
    if (!order) {
      return res
        .status(404)
        .json({ status: "failed", message: "Order not found" });
    }
    order.status = status;
    await order.save();
    return res
      .status(200)
      .json({
        status: "success",
        message: "Order status updated successfully",
        order,
      });
  } catch (err) {
    return res
      .status(500)
      .json({
        status: "failed",
        message: "Failed to update order status",
        error: err.message,
      });
  }
};

module.exports = {
  handleCreateOrder,
  handleGetAllOrders,
  handleGetUserOrders,
  handleUpdateStatus,
};
