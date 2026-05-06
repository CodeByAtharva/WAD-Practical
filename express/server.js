const express = require('express');
const app = express();

app.use(express.static('public')); // serve HTML from public folder
const path = require('path');

app.get('/students', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'student.html'));
});
app.get('/movies', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'movie.html'));
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});