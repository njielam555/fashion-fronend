const userModel = require('./user.model');

const getAllUsers = async (request , response) => {
    try {
        const users = await userModel.find({})
         return response.status(200).json({data: users})
    } catch(error){
        console.log(error);
        return response.status(500).end();
    }

}

const getOneUser = async (request , response) => {
    try {
        const userId =request.params.id;
        const user =await userModel.findOne({ _id: userId})
        
        if(!user){
            return response.status(400).json({message: "user is not found"})
        }

        return response.status(201).json({ data: user})
        
    } catch(error){
        console.log(error);
        return response.status(500).end();
    }

}

const createUser = async (request , response) => {
    try {
        const content = request.body
        const user = await userModel.create({...content})
        return response.status(200).json({data: user})
    } catch(error){
        console.log(error);
        return response.status(500).end();
    }

}

const updateUser = async (request , response) => {
    try {
        const userid = request.params.id;
        const content = request.body;

        const user =await userModel.findOneAndUpdate(
            { _id: userid },
            content,
            { new: true}
        )
        if (!user){
            return response.status(400).json({message: "user is not found"})
        }
        return response.status(200).json({data: user})

    } catch(error) {
        console.log(error);
        return response.status(500).end();
    }

}
const deleteUser = async (request , response) => {
    try {
        const userid = request.params.id;
        const user = await userModel.findOneAndDelete({ _id: userid});
        if(!user){
            return response.status(400).json({message: "user is not found"})
        }
            return response.status(201).json({data: user})
       
    } catch(error){
        console.log(error);
        return response.status(500).end();
    }

}
const userControllers = {
    getAllUsers,
    getOneUser,
    createUser,
    updateUser,
    deleteUser
}

module.exports = userControllers;