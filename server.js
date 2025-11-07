// ------------------------------------------------------
// Express REST API with MongoDB (Mongoose)
// Routes:
//  GET    /api/users         -> return all users
//  POST   /api/users         -> add a new user
//  PUT    /api/users/:id     -> edit a user by ID
//  DELETE /api/users/:id     -> remove a user by ID
// ------------------------------------------------------

require('dotenv').config({ path: './config/.env' });
const express = require('express');
const mongoose = require('mongoose');

// Create Express app
const app = express();

// Parse JSON bodies
app.use(express.json());

// Load env vars
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

// Connect to MongoDB
mongoose
    .connect(MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    });

// Import User model
const User = require('./models/User');

// Health check route
app.get('/', (req, res) => {
    res.send('REST API is running. Try /api/users');
});

// ============ CRUD ROUTES ============

// GET: Return all users
app.get('/api/users', async(req, res) => {
    try {
        const users = await User.find().lean();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch users', details: err.message });
    }
});

// POST: Add a new user
app.post('/api/users', async(req, res) => {
    try {
        // Expecting JSON body: { name, email, phone?, age? }
        const user = await User.create(req.body);
        res.status(201).json(user); // 201 Created
    } catch (err) {
        // 400 Bad Request when validation fails
        res.status(400).json({ error: 'Failed to create user', details: err.message });
    }
});

// PUT: Edit a user by ID (replace fields sent)
app.put('/api/users/:id', async(req, res) => {
    try {
        const updated = await User.findByIdAndUpdate(req.params.id, req.body, {
            new: true, // return updated document
            runValidators: true // validate updates
        });
        if (!updated) return res.status(404).json({ error: 'User not found' });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: 'Failed to update user', details: err.message });
    }
});

// DELETE: Remove a user by ID
app.delete('/api/users/:id', async(req, res) => {
    try {
        const deleted = await User.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'User not found' });
        res.json({ message: 'User deleted', id: deleted._id });
    } catch (err) {
        res.status(400).json({ error: 'Failed to delete user', details: err.message });
    }
});

// Start server
app.listen(PORT, () => {
    console.log("Server listening on http://127.0.0.1" + `:${PORT}`);
});