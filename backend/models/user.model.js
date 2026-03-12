import mongoose from 'mongoose';
import { timeStamp } from 'node:console';
const userSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true,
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
    name: {
        type: String,
        required: true,
    },
    lastLogin: {
        type: Date,
        default: Date.now,
    },
    isEmailVerified: {
        type: Boolean,
        default: false,
    },
    resetPasswordToken: {
        type: String,
        default: null,
    },
    resetPasswordExpiresAt: {
        type: Date,
        default: null,
    },
    VerificationToken: {    
        type: String,
        default: null,
    },
    VerificationTokenExpiresAt: {
        type: Date,
        default: null,
    },
    role: {
        type: String,
        default: 'user',
        enum: ['admin', 'student'],
    },
});
const User = mongoose.model('User', userSchema);
export default User;