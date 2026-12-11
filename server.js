const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

const dataFile = path.join(__dirname, "messages.json");

app.post("/contact", (req, res) => {
    const { name, email, phone, gender, subject, message } = req.body;

    let messages = [];

    if (fs.existsSync(dataFile)) {
        messages = JSON.parse(fs.readFileSync(dataFile, "utf8"));
    }

    messages.push({
        name, email, phone, gender, subject, message,
        date: new Date().toLocaleString()
    });

    fs.writeFileSync(dataFile, JSON.stringify(messages, null, 2));

    res.send("Your message was submitted successfully!");
});

app.listen(PORT, () => {
    console.log(`Portfolio running at http://localhost:${PORT}`);
});