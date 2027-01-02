import mongoose from "mongoose";

const cache = globalThis as unknown as {mongooseConn?:Promise<typeof mongoose>};
export async function connectDB() {
    const uri = process.env.MONGODB_URI;
    if(!uri) throw new Error("MONGODB_URI is missing in .env.local");

    cache.mongooseConn ??= mongoose.connect(uri);
    try {
        return await cache.mongooseConn;
    } catch (error) {
        cache.mongooseConn = undefined; // allow a retry on next request
        console.log("MongoDB connection error:",error);
        throw error;
    }
}