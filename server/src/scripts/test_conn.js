import mongoose from "mongoose";
import dns from "node:dns";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

try {
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
    console.log("DNS servers set to Google/Cloudflare.");
} catch (dnsErr) {
    console.warn("Could not set custom DNS servers:", dnsErr.message);
}

async function test() {
    const rawUri = process.env.MONGO_URI || "";
    const DB_NAME = "event_management";
    const [baseUri, queryParams] = rawUri.split("?");
    const cleanBaseUri = baseUri.endsWith("/") ? baseUri.slice(0, -1) : baseUri;
    const connectionUri = queryParams 
        ? `${cleanBaseUri}/${DB_NAME}?${queryParams}` 
        : `${cleanBaseUri}/${DB_NAME}`;

    console.log("Connecting to:", connectionUri);
    
    try {
        const conn = await mongoose.connect(connectionUri);
        console.log("Connected successfully! DB host:", conn.connection.host);
        await mongoose.disconnect();
        console.log("Disconnected successfully.");
    } catch (err) {
        console.error("Connection failed:", err);
    }
}

test();
