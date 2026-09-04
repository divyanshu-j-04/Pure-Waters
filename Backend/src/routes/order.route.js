const router = require("express").Router();
const { handleCreateOrder, handleGetAllOrders, handleGetUserOrders, handleUpdateStatus } = require("../controllers/order.controller");

const { isAuthenticated, isAdmin } = require("../middlewares/auth.middleware");

router.post("/create-order", isAuthenticated, handleCreateOrder);
router.get("/get-all-orders", isAdmin, handleGetAllOrders);
router.get("/get-user-orders", isAuthenticated, handleGetUserOrders);
router.put("/update-status/:orderId", isAdmin, handleUpdateStatus);

module.exports = router;
