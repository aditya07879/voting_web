const mongoose = require('mongoose');

const mongoURI = 'mongodb://127.0.0.1:27017/voting_app';


mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log(' MongoDB connected successfully'))
.catch(err => console.error(' MongoDB connection error:', err));

module.exports = mongoose;