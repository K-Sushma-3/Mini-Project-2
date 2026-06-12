const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON and serve static files
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// In-memory array collection for quotes
let quotesCollection = [
    { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
    { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" }
];

// GET: Random quote from collection
app.get('/api/quotes/random', (req, res) => {
    if (quotesCollection.length === 0) {
        return res.status(404).json({ message: "No quotes available." });
    }
    const randomIndex = Math.floor(Math.random() * quotesCollection.length);
    res.json(quotesCollection[randomIndex]);
});

// POST: Add user quotes to collection
app.post('/api/quotes', (req, res) => {
    const { text, author } = req.body;
    if (!text || !author) {
        return res.status(400).json({ message: "Both Quote Text and Author are required." });
    }
    const newQuote = { text, author };
    quotesCollection.push(newQuote);
    res.status(201).json({ message: "Quote added successfully!", quote: newQuote });
});

// Fallback to serve your specific HTML file name
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'project.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});