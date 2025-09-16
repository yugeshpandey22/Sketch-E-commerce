const mongoose = require('mongoose');

const ownerSchema = new mongoose.Schema({
    fullname: {
        type: String,
        minLength: 3,
        trim: true,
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
    products: {
        type: Array,
        default: [],
    },
    gstin: {
        type: String,
    },
    image: {   // ✅ picture ki jagah image rakho
        data: Buffer,
        contentType: String
    }
});

module.exports = mongoose.model("Owner", ownerSchema);
