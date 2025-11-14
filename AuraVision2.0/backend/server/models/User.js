<<<<<<< Updated upstream
// server/models/User.js
=======
// backend/server/models/User.js
>>>>>>> Stashed changes

const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
<<<<<<< Updated upstream
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  userType: {
    type: String,
    enum: ['VISUALLY_IMPAIRED', 'GUIDE'],
    required: true,
  },
  deviceId: {
    type: String,
    default: '',
  },
  // --- UPDATED: Ella Settings-um Ivide Irukku ---
  settings: {
=======
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  userType: { type: String, enum: ['VISUALLY_IMPAIRED', 'GUIDE'], default: 'VISUALLY_IMPAIRED' },
  deviceId: { type: String, default: '' },
  
  // --- SETTINGS UPDATED ---
  settings: {
    // பழைய Settings
>>>>>>> Stashed changes
    darkMode: { type: Boolean, default: true },
    hapticFeedback: { type: Boolean, default: true },
    narrationSpeed: { type: Number, default: 50 },
    lowBatteryAlerts: { type: Boolean, default: true },
    connectionStatus: { type: Boolean, default: false },
    guideMessages: { type: Boolean, default: true },
<<<<<<< Updated upstream
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
=======
    
    // === NEW: Accessibility Options (புதுசா சேர்த்தது) ===
    voiceNarration: { type: Boolean, default: true },
    highContrast: { type: Boolean, default: false },
  },
  createdAt: { type: Date, default: Date.now },
>>>>>>> Stashed changes
});

module.exports = mongoose.model('User', UserSchema);