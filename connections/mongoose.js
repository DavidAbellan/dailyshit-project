const mongoose = require('mongoose');
mongoose.Promise = global.Promise;
mongoose.connect('mongodb://localhost:27017/dailyshit_db', { useNewUrlParser: true, useUnifiedTopology: true, serverSelectionTimeoutMS: 35000})
    .then(() => {
        console.log('Conectado a MongoDB!!');
    })
    .catch((err) => {
        console.error('Error conectando a MongoDB:', err);
    }); 
module.exports = mongoose;