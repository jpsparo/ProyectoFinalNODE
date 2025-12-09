import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';


dotenv.config();


// For demo purposes: a hardcoded user list. In production, use a Users collection with hashed passwords.
const USERS = [
{ id: '1', username: 'admin', password: 'admin123', role: 'admin' },
{ id: '2', username: 'user', password: 'user123', role: 'user' }
];


const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';


export const login = (req, res, next) => {
try {
const { username, password } = req.body;
if (!username || !password) return res.status(400).json({ message: 'username and password required' });


const user = USERS.find(u => u.username === username && u.password === password);
if (!user) return res.status(401).json({ message: 'invalid credentials' });


const payload = { sub: user.id, username: user.username, role: user.role };
const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });


res.json({ token: `Bearer ${token}` });
} catch (error) {
next(error);
}
};