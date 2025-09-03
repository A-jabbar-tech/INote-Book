//  connecting to mongoo DB using moongoose
const mongoose = require('mongoose');
const mongoURI = "mongodb://localhost:27017/inotebook" 

const connecttoMongo = async()=>{
    try{
        await mongoose.connect(mongoURI);
        console.log("connected to mongoose successfully")
    }
    catch(error){
        console.error("Error connecting to Mongo:", error);
        process.exit(1)
    }
}

module.exports = connecttoMongo