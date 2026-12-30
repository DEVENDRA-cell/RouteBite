import mongoose from "mongoose"
const connectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("DB CONNECTED");
    }
    catch(err){
        console.log(`DB CONNECTION ERROR :${err}`);
    }
}
export default connectDb;