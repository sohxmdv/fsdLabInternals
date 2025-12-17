const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());             // Handle JSON data
app.use(express.static(__dirname));  // Serve index.html

// Database Configuration
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
let collection;

// Connect to MongoDB
async function connectDB() {
    await client.connect();
    const db = client.db("ComplaintManagement");
    collection = db.collection("complaints");
    console.log("DB Connected!");
}
connectDB();

// 1. POST: Submit Complaint
app.post("/submit-complaint", async (req, res) => {
    const { complaintId, userName, issue } = req.body;
    
    // Create object with default 'Pending' status
    const data = { complaintId, userName, issue, status: "Pending" };
    
    await collection.insertOne(data);
    res.json({ message: "Complaint Saved" });
});

// 2. PUT: Update Status
app.put("/update-status", async (req, res) => {
    const { complaintId, newStatus } = req.body;

    // Update specific complaint
    await collection.updateOne(
        { complaintId: complaintId },
        { "$set": { status: newStatus } }
    );
    
    res.json({ message: "Status Updated" });
});

// 3. GET: Show Pending Complaints
app.get("/pending-complaints", async (req, res) => {
    // Find all with status 'Pending'
    const list = await collection.find({ status: "Pending" }).toArray();
    res.json(list);
});

// Start Server
app.listen(3000, () => { console.log("Server running on 3000"); });