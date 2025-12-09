import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';


dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET;


export const authenticateJWT = (req, res, next) => {
try {
const authHeader = req.headers['authorization'] || req.headers['Authorization'];
if (!authHeader) return res.status(401).json({ message: 'Authorization header missing' });


// Expected format: "Bearer <token>"
const parts = authHeader.split(' ');
if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ message: 'Invalid auth format' });


const token = parts[1];


jwt.verify(token, JWT_SECRET, (err, payload) => {
if (err) return res.status(401).json({ message: 'Invalid or expired token' });
req.user = payload;
next();
});
} catch (error) {
next(error);
}
};