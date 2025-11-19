import { sendOtpEmail } from "../helper/emailService.js"
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import * as UserModel from "../models/userModel.js"


const {
  JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET,
  ACCESS_TOKEN_EXPIRES_IN,
  REFRESH_TOKEN_EXPIRES_IN,
  SALT_ROUNDS,
} = process.env;



export const signup = async (req, res, next) => {
  try {
    const { email, username, password, confirmPassword, role, firstName, lastName } = req.body;
    
    if (!email || !username || !password || !confirmPassword || !role) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }
    
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }
    
    const existingUser = await UserModel.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, Number(SALT_ROUNDS) || 10);
    
    const newUser = {
      id: uuidv4(),
      email,
      username,
      password: hashedPassword,
      role,
      first_name: firstName || null,
      last_name: lastName || null,
      status: 'inactive', 
    };

    await UserModel.createUser(newUser);

    // OTPni Gmail orqali yuborish
    await sendOtpEmail(newUser.email, newUser.otp);

    return res
      .status(201)
      .json({ message: 'User created successfully', userId: newUser.id, otpSent: true });
  } catch (err) {
    next(err);
  }
};


export const signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    
    const user = await UserModel.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      JWT_ACCESS_SECRET,
      { expiresIn: ACCESS_TOKEN_EXPIRES_IN },
    );
    
    const refreshToken = jwt.sign(
      { id: user.id },
      JWT_REFRESH_SECRET,
      { expiresIn: REFRESH_TOKEN_EXPIRES_IN },
    );

    return res.json({ accessToken, refreshToken });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await UserModel.getUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { password, ...userData } = user;
    res.json(userData);
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    res.json({ message: 'Logout successful' });
  } catch (err) {
    next(err);
  }
};

export const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token is required' });
    }
    
    try {
      const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
      
      const accessToken = jwt.sign(
        { id: decoded.id },
        JWT_ACCESS_SECRET,
        { expiresIn: ACCESS_TOKEN_EXPIRES_IN },
      );
      
      const newRefreshToken = jwt.sign(
        { id: decoded.id },
        JWT_REFRESH_SECRET,
        { expiresIn: REFRESH_TOKEN_EXPIRES_IN },
      );
      
      return res.json({ accessToken, refreshToken: newRefreshToken });
    } catch (err) {
      return res.status(403).json({ message: 'Invalid or expired refresh token' });
    }
  } catch (err) {
    next(err);
  }
};

export const verifyOtp = async (req, res, next) => {
  try {
    const { userId, otp } = req.body;
    
    if (!userId || !otp) {
      return res.status(400).json({ message: 'UserId and OTP are required' });
    }
    
    const user = await UserModel.getUserById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (Number(otp) !== user.otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }
    
    await UserModel.updateUser(userId, { status: 'active', otp: null });
    
    res.json({ message: 'OTP verified, account activated' });
  } catch (err) {
    next(err);
  }
};
