const natural = require("natural");
const fs = require("fs");
const csv = require("csv-parser");

const classifier = new natural.BayesClassifier();

let realCount = 0;
let scamCount = 0;

console.log("Training started...");

fs.createReadStream("dataset.csv")
.pipe(csv({ mapHeaders: ({ header }) => header.trim().replace(/^\uFEFF/, '') }))
.on("data", (row) => {

    // DEBUG: print keys once
    if(realCount === 0 && scamCount === 0){
        console.log("Columns found:", Object.keys(row));
    }

    const text = (row["title"] || row.title || "") + " " + (row.description || "");

    // FORCE convert to string and trim
    const fraudValue = String(row.fraudulent).trim();

    if (fraudValue === "1" && scamCount < 1000) {
        classifier.addDocument(text.toLowerCase(), "scam");
        scamCount++;
    }

    if (fraudValue === "0" && realCount < 1000) {
        classifier.addDocument(text.toLowerCase(), "real");
        realCount++;
    }

})
.on("end", () => {

    console.log("Real samples:", realCount);
    console.log("Scam samples:", scamCount);

    classifier.train();

    classifier.save("model.json", () => {
        console.log("MODEL TRAINED SUCCESSFULLY");
    });

});