const mongoose = require('mongoose');

const schema = mongoose.Schema;

const commentSchema = new schema({
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    task: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' }
});

module.exports = mongoose.model('Comment', commentSchema);