import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import * as UserModel from "../models/user.model.js";

const { JWT_ACCESS_SECRET, JWT_REFRESH_SECRET, ACCESS_TOKEN_EXPIRES_IN, REFRESH_TOKEN_EXPIRES_IN, SALT_ROUNDS } = process.env;

export const signup = async (req, res, next) => {
  try {
    const { email, username, password, role, firstName, lastName } = req.body;

    const existingUser = await UserModel.getUserByEmail(email);
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, Number(SALT_ROUNDS) || 10);
    const newUser = {
      id: uuidv4(),
      email,
      username,
      password: hashedPassword,
      role,
      first_name: firstName,
      last_name: lastName,
      status: "inactive"
    };

    await UserModel.createUser(newUser);

    return res.status(201).json({ message: "User created", userId: newUser.id, otpSent: true });
  } catch (err) {
    next(err);
  }
};

export const signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.getUserByEmail(email);
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const accessToken = jwt.sign({ id: user.id, role: user.role }, JWT_ACCESS_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRES_IN });
    const refreshToken = jwt.sign({ id: user.id }, JWT_REFRESH_SECRET, { expiresIn: REFRESH_TOKEN_EXPIRES_IN });

    return res.json({ accessToken, refreshToken });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await UserModel.getUserById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const { password, ...userData } = user;
    res.json(userData);
  } catch (err) {
    next(err);
  }
};
