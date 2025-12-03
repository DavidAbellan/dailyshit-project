var mongoose = require('mongoose');
let categorySchema = new mongoose.Schema({
    name: {
            type: String, 
            required: true,
            unique: true
        },
    id: {
            type: String,
            required: true,
            unique: true
        }
    }); 
module.exports = mongoose.model('Category', categorySchema);