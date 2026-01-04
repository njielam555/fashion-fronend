// const clusterModel = require(`mongoose`)
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    
    name:{
        type: String,
        require: true,
        unique: true,
        trim: true,
    },
    email:{
        type:String,
        unique:true,
        trim:true
    },

    
   
    order: {

        type: mongoose.Schema.Types.ObjectId,
        ref: "order"
    }
},
 {Timestamps: true}
);
const userModel = mongoose.model("user" ,userSchema); 

module.exports= userModel;