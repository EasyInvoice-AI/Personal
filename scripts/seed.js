const mongoose = require('mongoose');

// --- Configuration ---
// Hardcoded based on .env.local because require('dotenv') might not be set up for this standalone script
const MONGODB_URI = "mongodb+srv://yimran1_db_user:15v6x2bKjeC4aFc8@cluster0.h5oybqy.mongodb.net/?appName=Cluster0";

// --- Schema Definition (Copied from src/models/Project.js for standalone use) ---
const ProjectSchema = new mongoose.Schema({
    title: String,
    category: {
        type: String,
        enum: ['drone', 'landscape', 'travel'],
    },
    imageUrl: String,
    description: String,
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Project = mongoose.model('Project', ProjectSchema);

// --- Data to Seed ---
// Mapping your original files to categories
const seedData = [
    // Drone
    { title: "Coastal Perspectives", category: "drone", imageUrl: "/assets/images/d1.jpeg", description: "Aerial view of the coastline." },
    { title: "Island Life", category: "drone", imageUrl: "/assets/images/d2.jpeg", description: "Top down view of island structures." },
    { title: "Ocean Gradient", category: "drone", imageUrl: "/assets/images/d3.jpg", description: "The deep blue sea meeting the shore." },
    { title: "Resort Aerial", category: "drone", imageUrl: "/assets/images/d4.jpg", description: "Beautiful resort from above." },

    // Landscape
    { title: "Mountain Peak", category: "landscape", imageUrl: "/assets/images/l1.jpg", description: "Snow capped mountains." },
    { title: "Valley Mist", category: "landscape", imageUrl: "/assets/images/l2.jpg", description: "Misty valley in the morning." },
    { title: "Golden Hour", category: "landscape", imageUrl: "/assets/images/l3.jpg", description: "Sunset over the hills." },
    { title: "Forest Path", category: "landscape", imageUrl: "/assets/images/L4.jpg", description: "A path through the woods." },

    // Travel
    { title: "City Streets", category: "travel", imageUrl: "/assets/images/t1.jpeg", description: "Urban exploration." },
    { title: "Historic Arch", category: "travel", imageUrl: "/assets/images/t2.jpeg", description: "Ancient architecture." },
    { title: "Night Market", category: "travel", imageUrl: "/assets/images/t3.jpeg", description: "Vibrant local life." },
    { title: "Temple View", category: "travel", imageUrl: "/assets/images/t4.jpeg", description: "Spiritual serenity." },
    { title: "Desert Safari", category: "travel", imageUrl: "/assets/images/t5.jpeg", description: "Adventures in the sand." },
];

async function seed() {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose.connect(MONGODB_URI);
        console.log("Connected.");

        console.log("Clearing old projects...");
        await Project.deleteMany({});

        console.log("Inserting seed data...");
        await Project.insertMany(seedData);

        console.log("Success! Database populated with " + seedData.length + " projects.");
        process.exit(0);
    } catch (err) {
        console.error("Error seeding database:", err);
        process.exit(1);
    }
}

seed();
