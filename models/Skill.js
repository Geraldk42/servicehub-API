const mongoose = require('mongoose');
// Define the Skill schema
const skillSchema = new mongoose.Schema(
    {
        title:{
            type: String,
            required: true,
            trim: true
        },
        description:{
            type: String,
            required: true,
        },
        category: {
            type: String,
            required: true
        },
        level: {
            type: String,
            enum: ['Beginner', 'Intermediate', 'Advanced'],
            required: true
        },
        sessionDuration: {
            type: Number, // minutes
            required: true
        },
        exchangeFor: {
            type: String, // what skill they want in return
            required: true
        },
        availability: {
            type: String
        },
        provider: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
      }

    },
    {timestamps: true}
);

module.exports = mongoose.model('Skill', skillSchema);