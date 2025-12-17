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
    const db = client.db("HospitalDB");
    collection = db.collection("hospitals");
    console.log("DB Connected!");
}
connectDB();

// 1. POST: Add Hospital Details
app.post("/add-hospital", async (req, res) => {
    const { hospitalId, name, location, totalBeds, occupiedBeds } = req.body;
    
    // IMPORTANT: specific numbers must be stored as Numbers, not Strings
    const data = { 
        hospitalId, 
        name, 
        location, 
        totalBeds: Number(totalBeds), 
        occupiedBeds: Number(occupiedBeds) 
    };
    
    await collection.insertOne(data);
    res.json({ message: "Hospital Added" });
});

// 2. GET: Find Hospitals with Low Availability (< 10 beds)
app.get("/check-availability", async (req, res) => {
    // Fetch ALL hospitals first
    const allHospitals = await collection.find().toArray();
    
    // Filter logic using JavaScript (Easier for exams than MongoDB queries)
    const criticalHospitals = allHospitals.filter(h => 
        (h.totalBeds - h.occupiedBeds) < 10
    );
    
    res.json(criticalHospitals);
});

// 3. POST: Admit Patient (Increment Occupied Beds)
app.post("/admit-patient", async (req, res) => {
    const { hospitalId } = req.body;

    // Use $inc to increase value by 1
    await collection.updateOne(
        { hospitalId: hospitalId },
        { "$inc": { occupiedBeds: 1 } }
    );
    
    res.json({ message: "Patient Admitted (Bed Count Increased)" });
});

app.listen(3000, () => { console.log("Server running on 3000"); });