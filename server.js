const express = require("express");
const cors = require("cors");
const natural = require("natural");

const app = express();

app.use(cors());
app.use(express.json());

let classifier;

// Load trained model
natural.BayesClassifier.load("model.json", null, (err, loadedClassifier) => {
    if (err) {
        console.error("❌ Error loading model:", err);
        return;
    }
    classifier = loadedClassifier;
    console.log("✅ AI Model Loaded Successfully");
});

// Analyze API
app.post("/api/analyze", (req, res) => {
    if (!classifier) {
        return res.status(503).json({ error: "Model not loaded yet" });
    }

    const { text, email, companyName } = req.body;

    if (!text) {
        return res.status(400).json({ error: "Text is required for analysis." });
    }

    const prediction = classifier.classify(text);
    const details = classifier.getClassifications(text);
    
    let confidence = 0;
    details.forEach(item => {
        if (item.label === prediction) {
            confidence = item.value * 100;
        }
    });

    // We can merge backend model prediction with heuristics if needed,
    // but for now, we'll return the raw model results for the frontend to consume
    res.json({
        prediction: prediction,
        confidence: confidence.toFixed(2),
        modelDetails: details
    });
});

// Email Domain API (Basic simulation for now)
app.post("/api/check-email", (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ error: "Email is required" });
    }

    const domain = email.split('@')[1]?.toLowerCase();
    
    // Hardcoded demo logic for the email API
    if (["gmail.com", "yahoo.com"].includes(domain)) {
        return res.json({ status: "warn", detail: "Free email provider used for corporate communication" });
    }
    
    res.json({ status: "safe", detail: "Domain appears to be legitimate" });
});

// Company Check API (Basic simulation)
app.post("/api/check-company", (req, res) => {
    const { companyName } = req.body;
    if (!companyName) {
        return res.status(400).json({ error: "Company name is required" });
    }
    
    // Simulated check
    res.json({
        exists: Math.random() > 0.3, 
        detail: "Simulated check result for company: " + companyName
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});