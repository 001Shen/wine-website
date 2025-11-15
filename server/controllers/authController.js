import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import supabase from "../utils/supabaseClient.js";

dotenv.config();

export const loginAdmin = async (req, res) => {
  const { username, password } = req.body;

  try {
    // Query admin from database
    const { data: admin, error } = await supabase
      .from("admin")
      .select("*")
      .eq("username", username)
      .single();

    if (error) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    if (!admin) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    // Return success response
    res.status(200).json({
      message: "Login successful",
      token,
      user: { id: admin.id, username: admin.username },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};