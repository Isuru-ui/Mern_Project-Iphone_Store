

import express from 'express';
import detenv from 'dotenv';
import {connectDB} from './config/db.js';
import Product from "./models/product.model.js";
import path from "path";

import productRoutes from './routes/routes.route.js';

detenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve();

app.use(express.json());

app.use("/api/products", productRoutes);



if (process.env.NODE_ENV === "production") {
    
    
    app.use(express.static(path.join(__dirname, "/Frontend/dist")));

    app.get(/.*/, (req, res) => {
        res.sendFile(path.resolve(__dirname, "Frontend", "dist", "index.html"));
    });
}


app.listen(PORT, () => {
    connectDB();
    console.log("Server start at http://localhost:"+PORT);
});
 


