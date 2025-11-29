const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    nama_user: {
        type: String,
        required: true
    },

    username: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true,
        enum: ['admin', 'user']
    }
});

module.exports = mongoose.model("User", userSchema);