import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import { app } from "../app.js";
import dns from "node:dns";

// Set DNS servers to resolve MongoDB SRV records reliably (especially on Windows/Node.js)
try {
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
} catch (dnsErr) {
    console.warn("Could not set custom DNS servers, using system defaults:", dnsErr.message);
}

const connectDB=async()=>{
    try {
        // Parse MONGO_URI robustly to ensure database name is placed before query parameters
        const rawUri = process.env.MONGO_URI || "";
        const [baseUri, queryParams] = rawUri.split("?");
        const cleanBaseUri = baseUri.endsWith("/") ? baseUri.slice(0, -1) : baseUri;
        const connectionUri = queryParams 
            ? `${cleanBaseUri}/${DB_NAME}?${queryParams}` 
            : `${cleanBaseUri}/${DB_NAME}`;

        console.log(`Connecting to MongoDB Atlas...`);
        const connectionInstance=await mongoose.connect(connectionUri);
        console.log(`\n MongoDb connected !! DB HOST: ${connectionInstance.connection.host}`)
        app.on("error",(error)=>{
            console.log('ERRR :',error)
            throw error;
        })
    } catch (error) {
       console.log('MONGODB CONNECTION FAILED: ',error);
       process.exit(1)
    }
}

export default connectDB;