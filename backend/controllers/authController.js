const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// Mock Database (Replace with actual SQL/Mongo logic later)
let users = [];

exports.signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Check if user exists
        if (users.find(u => u.email === email)) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = { id: Date.now(), name, email, password: hashedPassword, role };
        users.push(newUser);

        const token = jwt.sign({ id: newUser.id, role: newUser.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });

        res.status(201).json({ token, user: { id: newUser.id, name, email, role } });
    } catch (err) {
        res.status(500).json({ message: 'Server Uplink Failure' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = users.find(u => u.email === email);

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: 'Invalid Credentials' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });

        res.json({ token, user: { id: user.id, name: user.name, email, role: user.role } });
    } catch (err) {
        res.status(500).json({ message: 'Authentication Error' });
    }
};
