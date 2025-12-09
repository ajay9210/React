import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Skill from "../models/Skill.js";
import isValidPassword from "../utils/passwordValidator.js";
import mongoose from "mongoose";

// POST /api/user/signup
export const signUp = async (req, res) => {
  try {
    const { username, password, country } = req.body;

    if (!username || !password || !country)
      return res
        .status(400)
        .json({ message: "Username and password required" });

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username))
      return res.status(400).json({ message: "Invalid email format" });

    if (!isValidPassword(password))
      return res.status(400).json({
        message:
          "Password must be 8–20 chars with at least 1 numeric/special char",
      });

    if (!country)
      return res.status(400).json({ message: "Country is required" });

    const existing = await User.findOne({ username });
    if (existing)
      return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashed, country });
    await user.save();

    res.json({ message: "User signed up successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/user/signin
export const signIn = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ username }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/user/basic/profile
export const fillBasicProfile = async (req, res) => {
  try {
    const { name, age, location } = req.body;
    const user = await User.findOne({ username: req.user.username });
    if (!user) return res.status(404).json({ message: "User not found" });

    user.basicInfo = { name, age, location };
    await user.save();

    res.json({ message: "Basic info updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/user/skills

export const addSkills = async (req, res) => {
  try {
    const { skills } = req.body;

    if (!Array.isArray(skills))
      return res.status(400).json({ message: "Skills must be an array" });

    if (skills.length < 3 || skills.length > 8)
      return res.status(400).json({
        message: "Minimum 3, maximum 8 skills allowed",
      });

    // ✅ Ensure all are valid ObjectIds
    const validIds = skills.filter((id) => mongoose.Types.ObjectId.isValid(id));

    if (validIds.length !== skills.length) {
      return res.status(400).json({
        message: "Invalid ObjectId found in skills array",
      });
    }

    // ✅ Check skills exist in DB
    const foundSkills = await Skill.find({ _id: { $in: validIds } });

    if (foundSkills.length !== skills.length) {
      return res.status(400).json({
        message: "Some skill IDs do not exist in database",
        found: foundSkills.length,
        expected: skills.length,
      });
    }

    // ✅ Save to user
    const user = await User.findOne({ username: req.user.username });

    user.skills = validIds;
    await user.save();

    res.json({ message: "Skills added successfully" });
  } catch (err) {
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

// GET /api/user/profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.user.username }).populate(
      "skills",
      "name"
    );
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      username: user.username,
      basicInfo: user.basicInfo,
      skills: user.skills,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// http://localhost:4000/api/user/profile/edit

export const updateProfile = async (req, res) => {
  try {
    const { name, age, location, skills } = req.body;

    const user = await User.findOne({ username: req.user.username });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Update basic info if values are provided
    if (name) user.basicInfo.name = name;
    if (age) user.basicInfo.age = age;
    if (location) user.basicInfo.location = location;

    // ✅ Update skills (optional)
    if (skills) {
      if (!Array.isArray(skills)) {
        return res.status(400).json({ message: "Skills must be an array" });
      }

      const validIds = skills.filter(id => mongoose.Types.ObjectId.isValid(id));

      if (validIds.length !== skills.length) {
        return res.status(400).json({
          message: "Invalid skill ObjectId in skills array"
        });
      }

      const foundSkills = await Skill.find({ _id: { $in: validIds } });

      if (foundSkills.length !== skills.length) {
        return res.status(400).json({
          message: "Some skill IDs do not exist in the database"
        });
      }

      user.skills = validIds;
    }

    await user.save();

    res.json({ message: "Profile updated successfully", user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
