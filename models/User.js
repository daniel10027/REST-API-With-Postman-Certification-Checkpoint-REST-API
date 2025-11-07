const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    // Full name of the user
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters'],
    },
    // Unique email with basic validation
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    // Optional phone number
    phone: {
        type: String,
        trim: true,
    },
    // Optional age
    age: {
        type: Number,
        min: [0, 'Age cannot be negative'],
    },
}, {
    timestamps: true, // createdAt, updatedAt
});

// Export the model
module.exports = mongoose.model('User', userSchema);