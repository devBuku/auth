import mongoose from "mongoose";
import config from "./config.js";

async function connectToDb() {
    await mongoose.connect(config.DEV_MONGODB_URI);
    console.log(`Connected to Db`);
}

export default connectToDb;
