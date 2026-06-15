import { uploadOnCloudinary } from '../utils/cloudinary.js';
import fs from 'fs';
import path from 'path';

async function test() {
  console.log("Cloudinary Config:");
  console.log("CLOUD_NAME:", process.env.CLOUDINARY_CLOUD_NAME);
  console.log("API_KEY:", process.env.CLOUDINARY_API_KEY);
  
  const imagePath = path.resolve('public/temp/Screenshot 2025-05-13 154101.jpg');
  console.log("Uploading image file:", imagePath);
  const result = await uploadOnCloudinary(imagePath);
  console.log("Result:", result);
}

test().catch(console.error);
