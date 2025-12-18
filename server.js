const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// In-memory "Database"
let notes = [
    { id: 1, content: "Welcome! This is your first test note.", timestamp: new Date().toISOString() },
    { id: 2, content: "Remember to connect the frontend to the backend.", timestamp: new Date().toISOString() }
];
let nextId = 3;

// READ: Get all notes
app.get('/api/notes', (req, res) => {
    res.json(notes);
});

// CREATE: Add a new note
app.post('/api/notes', (req, res) => {
    const { content } = req.body;
    if (!content) return res.status(400).json({ error: 'Content is required' });

    const newNote = {
        id: nextId++,
        content: content,
        timestamp: new Date().toISOString()
    };
    notes.push(newNote);
    res.status(201).json(newNote);
});

// UPDATE: Change an existing note
app.put('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    const { content } = req.body;
    const note = notes.find(n => n.id === parseInt(id));

    if (note) {
        note.content = content;
        note.timestamp = new Date().toISOString();
        res.json(note);
    } else {
        res.status(404).json({ error: "Note not found" });
    }
});

// DELETE: Remove a note
app.delete('/api/notes/:id', (req, res) => {
    const { id } = req.params;
    notes = notes.filter(note => note.id !== parseInt(id));
    res.status(200).json({ message: 'Note deleted successfully' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});