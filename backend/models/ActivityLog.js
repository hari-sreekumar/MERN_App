const mongoose = require('mongoose');

const schema = mongoose.Schema;

const activityLogSchema = new schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    action: { type: String, required: true },
    task: { type: mongoose.Schema.Types.ObjectId, ref: 'Task' },
    board: { type: mongoose.Schema.Types.ObjectId, ref: 'Board' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ActivityLog', activityLogSchema);