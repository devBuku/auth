import User from "../models/user.model.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";

async function register(req, res) {
    const { username, email, password } = req.body;

    const isUserAlreadyRegistered = await User.findOne({
        $or: [{ username }, { email }],
    });
    if (isUserAlreadyRegistered) {
        return res
            .status(409)
            .json({ message: `Username or Email already exists` });
    }
    const hashedPassword = crypto
        .createHash("sha256")
        .update(password)
        .digest("hex");

    const newUser = await User.create({
        username: username,
        email: email,
        password: hashedPassword,
    });
}

export { register };
