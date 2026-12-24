import mongoose, { Schema } from 'mongoose'
const AddressSchema = new Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true,
    },
    FullName:{
        type:String,
    }, 
    phone:{
        type: String,
    },
    Address: {
        type:String
    },
    City: {
        type: String
    },
    State:{
        type: String
    },
    PinCode:{
        type: String
    },
    PostalCode:{
        type: String
    }
})

const AddressModel = mongoose.model('Address', AddressSchema)

export default AddressModel;