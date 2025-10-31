const jwt = require('jsonwebtoken');


const SECRET_KEY = "myLocalSecretKey123";

const jwtAuthMiddleware = (req, res, next) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.redirect('/user/login');
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        console.error(err);
        res.clearCookie('token');
        res.redirect('/user/login');
    }
};


const generateToken = (userData) => {
    return jwt.sign(userData, SECRET_KEY, { expiresIn: '1h' });
};

module.exports = { jwtAuthMiddleware, generateToken };
