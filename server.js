const express = require('express');
const app = express();
const db = require('./db');
const bodyParser = require('body-parser');
const path = require('path');
const cookieParser = require('cookie-parser');

const userRoutes = require('./routes/userRoutes');
const candidateRoutes = require('./routes/candidateRoutes');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());


app.use(express.static(path.join(__dirname, 'public')));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use('/user', userRoutes);
app.use('/candidate', candidateRoutes);


app.get('/', (req, res) => {
    res.redirect('/user/login');
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
