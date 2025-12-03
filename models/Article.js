var mongoose = require('mongoose');
let articleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type :String,
        required: true
    },
    imageUrl: { 
        type: String, 
        required: false,
        unique: true
     }, 
    category: {
        type: Array
     }, 
    id : {
        type: String,
        required: true
     },
    pubDate: { 
        type: Date, 
        required: true
     },
    author : {
        type: String,
        required: false
    },
    content: {
        type: String,
        required: true
    }});

module.exports = mongoose.model('Article', articleSchema);
