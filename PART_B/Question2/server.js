const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());            // Handle JSON data
app.use(express.static(__dirname)); // Serve index.html

// Database Configuration
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
let collection;

// Connect to MongoDB
async function connectDB() {
    await client.connect();
    const db = client.db("CollegeDB");
    collection = db.collection("students");
    console.log("DB Connected!");
}
connectDB();

// 1. POST: Register Student
app.post("/register", async (req, res) => {
    const { name, usn, sem, fee } = req.body;
    
    // Store fee as a Number to make checking easier later
    const student = { 
        name, 
        usn, 
        sem, 
        fee: Number(fee) // key step: convert string to number
    };
    
    await collection.insertOne(student);
    res.json({ message: "Student Added" });
});

// 2. DELETE: Remove Unpaid Students
// Deletes where fee is 0 or null
app.delete("/delete-unpaid", async (req, res) => {
    
    const result = await collection.deleteMany({
        $or: [ { fee: 0 }, { fee: null } ]
    });
    
    res.json({ message: `Deleted ${result.deletedCount} unpaid students` });
});

app.listen(3000, () => { console.log("Server running on 3000"); });