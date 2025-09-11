const {mongoose, Schema} = require ('mongoose')



const FigtherSchema = Schema ({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    nationality:{
        type: String,
        required: true 
    },
    category: {
        type: String,
        required: true
    },
    championships: {
        type: Number,
        required: true 
    },
    wins: {
        type: Number,
        required: true
    },
    losses: {
        type: Number,
        required: true
    },
    nocauts: {
        type: Number,
        required: true
    },
    weight: {
        type: Number,
        required: true
    },


}) 


const FigtherModel = mongoose.model ("Fighter", FigtherSchema)

module.exports= FigtherModel;
