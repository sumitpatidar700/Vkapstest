
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;

module.exports = function (req, res, next) {


    const authH = req.headers.authorization;

    if (!authH) return res.status(401).json({ message: 'No token given' });

    const token = authH.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Invalid token format' });

    try {
        const payload = jwt.verify(token, JWT_SECRET);
        req.user = payload; 
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalided token' });
    }
};