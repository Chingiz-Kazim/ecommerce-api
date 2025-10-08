import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export function verifyToken(req, res, next){
    const authHeader = req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({ message: "No authorization token" });
    }

    const token = authHeader.split(' ')[1];

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(error){
        res.status(401).json({ message: "Invalid token" });
    }
};

export function verifyAdmin(req, res, next){
    if(req.user.role !== 'admin'){
        return res.status(403).json({ message: "Access denied: admin only" });
    }
    next();
};