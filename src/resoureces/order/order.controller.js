
const orderModel = require('./order.model');



const getAllOrders = async (request , response) => {
    try {
        const orders = await orderModel.find({})
        
         return response.status(200).json({data: orders})
    } catch(error){
        console.log(error);
        return response.status(500).end();
    }

}

const getOneOrder = async (request , response) => {
    try {
        const orderId =request.params.id;
        const order =await orderModel.findOne({ _id: orderId})
        
        if(!order){
            return response.status(400).json({message: "order is not found"})
        }

        return response.status(201).json({ data: order})
        
    } catch(error){
        console.log(error);
        return response.status(500).end();
    }

}

const createOrder = async (request , response) => {
    try {
        const content = request.body
        const order = await orderModel.create({...content})
        return response.status(200).json({data: order})
    } catch(error){
        console.log(error);
        return response.status(500).end();
    }

}

// const createOrder = async (req, res) => {
//     try {
//         const { product, price, date } = req.body;

//         if (!product || !price || !date) {
//             return res.status(400).json({ message: "All fields are required" });
//         }

//         const order = await OrderModel.create({ product, price, date });
//         return res.status(201).json(order);
//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({ message: "Server error" });
//     }
// };


const updateOrder = async (request , response) => {
    try {
        const orderid = request.params.id;
        const content = request.body;

        const order =await orderModel.findOneAndUpdate(
            { _id: orderid },
            content,
            { new: true}
        )
        if (!order){
            return response.status(400).json({message: "order is not found"})
        }
        return response.status(200).json({data:order})

    } catch(error) {
        console.log(error);
        return response.status(500).end();
    }

}
const deleteOrder = async (request , response) => {
    try {
        const orderid = request.params.id;
        const order = await orderModel.findOneAndDelete({ _id: orderid});
        if(!order){
            return response.status(400).json({message: "order is not found"})
        }
            return response.status(201).json({data: order})
       
    } catch(error){
        console.log(error);
        return response.status(500).end();
    }

}
const orderControllers = {
    getAllOrders,
    getOneOrder,
    createOrder,
    updateOrder,
    deleteOrder
}

module.exports=orderControllers;