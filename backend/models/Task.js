const mongoose = require('mongoose');

const schema = mongoose.Schema;

const taskSchema = new schema({
    title: { type: String, required: true },
    description: { type: String },
    completed: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    dueDate: { type: Date },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    list: { type: mongoose.Schema.Types.ObjectId, ref: 'List' },
    board: { type: mongoose.Schema.Types.ObjectId, ref: 'Board' },
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }]

});

module.exports = mongoose.model('Task', taskSchema);