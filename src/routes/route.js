const express = require("express");
const router = express.Router();

const {
    getAllOrders,
    getOneOrder,
    createOrder,
    updateOrder,
    deleteOrder
} = require("../resoureces/order/order.controller");



const {
    getAllUsers,
    getOneUser,
    createUser,
    updateUser,
    deleteUser
}  = require("../resoureces/user/user.controller");


//Region routers/endpoints
router.get("/orders", getAllOrders );
router.get("/orders/:id",getOneOrder);
router.post("/orders",createOrder);
router.put("/orders/:id",updateOrder);
router.delete("/orders/:id", deleteOrder)





router.get("/users", getAllUsers );
router.get("/users/:id",getOneUser);
router.post("/users",createUser);
router.put("/users/:id",updateUser);
router.delete("/users/:id", deleteUser)


module.exports = router;


