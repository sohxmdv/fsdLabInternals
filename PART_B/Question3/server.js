const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());            // Handle JSON data
app.use(express.static(__dirname)); // Serve index.html

// Database Configuration
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
let collection;

async function connectDB() {
    await client.connect();
    const db = client.db("InternshipDB");
    collection = db.collection("internships");
    console.log("DB Connected!");
}
connectDB();

// 1. POST: Add Internship Data
app.post("/add-internship", async (req, res) => {
    const { studentId, name, company, duration, status } = req.body;
    
    const data = { studentId, name, company, duration, status };
    
    await collection.insertOne(data);
    res.json({ message: "Internship Added" });
});

// 2. GET: Find "Infosys" Interns
app.get("/infosys-interns", async (req, res) => {
    // Query for exactly "Infosys"
    const list = await collection.find({ company: "Infosys" }).toArray();
    res.json(list);
});

// 3. PUT: Update Status to "Completed"
app.put("/update-status", async (req, res) => {
    const { studentId } = req.body;

    // Find student by ID and set status to "Completed"
    await collection.updateOne(
        { studentId: studentId },
        { "$set": { status: "Completed" } }
    );
    
    res.json({ message: "Status marked as Completed" });
});

app.listen(3000, () => { console.log("Server running on 3000"); });