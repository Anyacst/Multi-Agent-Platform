import mongoose from "mongoose"

const connectDb =async ()=> { //async tells that the function perform asynchronous task and function returns a promise
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("db connected")
  } catch(error) {
    console.log("db error:", error);
  }
}

export default connectDb //At most one export we can have inside the file
                         //we can export the variable,function

