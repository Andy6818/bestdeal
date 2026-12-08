const express = require("express");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

const client = new MongoClient(process.env.MONGODB_URI);

let db;

// Products stored on the server.
// The server calculates prices instead of trusting browser prices.
const products = [
    { id: 1, name: "Laptop", price: 800 },
    { id: 2, name: "iPhone", price: 1000 },
    { id: 3, name: "Headphones", price: 100 }
];

// Connect to MongoDB Atlas
async function startServer() {

    await client.connect();

    db = client.db("ShoppingPlatform");

    console.log("Connected to MongoDB Atlas!");

    app.listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
}

// Send products to website
app.get("/api/products", (req, res) => {

    res.json(products);

});

// Submit shopping cart and customer form
app.post("/api/orders", async (req, res) => {

    try {

        const { name, email, address, items } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof address !== "string" ||
            !Array.isArray(items) ||
            items.length === 0 ||
            !name.trim() ||
            !email.trim() ||
            !address.trim()
        ) {
            return res.status(400).json({
                message: "Please provide valid customer and order information."
            });
        }

        // Calculate order using server-side prices
        const orderItems = items.map(item => {

            const product = products.find(
                p => p.id === Number(item.productId)
            );

            const quantity = Number(item.quantity);

            if (
                !product ||
                !Number.isSafeInteger(quantity) ||
                quantity < 1 ||
                quantity > 100
            ) {
                throw new Error("Invalid product or quantity.");
            }

            return {
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                subtotal: product.price * quantity
            };

        });

        const total = orderItems.reduce(
            (sum, item) => sum + item.subtotal,
            0
        );

        const order = {

            customer: {
                name: name.trim(),
                email: email.trim(),
                address: address.trim()
            },

            items: orderItems,

            total: total,

            status: "Pending",

            createdAt: new Date()

        };

        // Save order to MongoDB Atlas
        const result = await db
            .collection("orders")
            .insertOne(order);

        res.status(201).json({

            message: "Order submitted successfully!",

            orderId: result.insertedId

        });

    } catch (error) {

        console.error(error);

        res.status(400).json({
            message: "Unable to submit order."
        });

    }

});

// Start application
startServer().catch(console.error);