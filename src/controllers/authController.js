import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { registerUser, findUserByEmail } from '../models/user.js';

dotenv.config();

export const register = async (req, res) => {
    try{
        const { name, email, password, role } = req.body;

        const existingUser = await findUserByEmail(email);
        if(existingUser){
            return res.status(400).json({message: "A user with this email already exists."});
        }

        const newUser = await registerUser({name, email, password, role});
        res.status(201).json(newUser);
    } catch(error){
        res.status(500).json({ message: "Error while registering user", error: error.message });
    }
};

export const login = async (req, res) => {
    try{
        const {email, password} = req.body;
        const user = await findUserByEmail(email);

        if(!user){
            return res.status(400).json({ message: "Invalid email" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            {id: user.id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        );

        res.json({ token, role: user.role });
    } catch(error){
        res.status(500).json({ message: "Error logging in", error: error.message });
    }
};