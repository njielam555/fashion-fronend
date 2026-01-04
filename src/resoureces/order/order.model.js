const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
//     product:{
//         type: String,
//         require: true,
//         unique: true,
//         trim: true,
//     },

//     price:{
//        type: Number,
//         unique: true,
//         trim: true, 
//     },

    

//     user:
//         {
//             type: mongoose.Schema.Types.ObjectId,
//             ref: "user"
//         },
    
// },
// { timestamps: true }
 productName:{
        type: String,
        require: true,
        unique: true,
        trim: true,
    },
    price:{
        type:String,
        unique:true,
        trim:true
    },

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    }


},
 { timestamps: true });


const orderModel = mongoose.model("order", orderSchema )



module.exports= orderModel;