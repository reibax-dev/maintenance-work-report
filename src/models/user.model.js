import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 120,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        maxlength: 255,
        unique: true,
    },
    password_hash: {
        type: String,
        required: true,
        select: false,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user",
        required: true,
    },
    is_active: {
        type: Boolean,
        default: true,
        required: true,
    },
}, {
    timestamps: {
        createdAt: "created_at",
        updatedAt: false,
    },
    toJSON: {
        transform(_document, result) {
            delete result.password_hash;
            return result;
        },
    },
});

const User = mongoose.model("User", userSchema);

export default User;
