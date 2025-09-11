const { default: mongoose, connect } = require('mongoose');


require('dotenv').config()

const DATABASE_URL = process.env.DATABASE_URL; 


(
async () => { 
    try {
        await mongoose.connect(DATABASE_URL)
        console.log ("base de datos conectada")
    }   catch (error){
        console.log(error)
    }
})
();






