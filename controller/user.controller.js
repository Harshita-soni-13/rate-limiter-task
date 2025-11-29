import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from '../db.js';
import { createUser, getUserByUsername } from '../model/user.model.js';

export const registerUser = async (req, res) => {
    const { username, password } = req.body;

    bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) {
            return res.status(500).json({ message: 'Error hashing password' });
        }
        createUser(username, hashedPassword, (err, results) => {
            if (err) {
                return res.status(500).json({ message: 'Error creating user' });
            }

            res.status(201).json({ message: 'User registered successfully' });
        });
    });
};

export const loginUser = (req, res) => {
    const { username, password } = req.body;

getUserByUsername(username, (err, data) => {
        if (err || data.length === 0) 
            return res.status(401).json({ message: 'User Not Found' });

        bcrypt.compare(password, data[0].password, (err, isMatch) => {
            if (err || !isMatch) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            const token = jwt.sign({ id: data[0].id, username: data[0].username }, process.env.JWT_SECRET);
            res.status(200).json({ message: 'Login successful', token });
        });
    });
};