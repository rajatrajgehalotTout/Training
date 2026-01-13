import express from "express";
import Users from "../models/users.js";
import { uploadSingle } from "../multer.js";
import bcrypt from "bcrypt";

const router = express.Router();

const createUser = async (req, res) => {
  try {
    console.log("Signup request received:", req.body);
    console.log("File received:", req.file);

    const { firstName, lastName, email, passwordHash, phone, role } = req.body;

    // Check if file was uploaded
    let avatarUrl = null;
    let avatarPublicId = null;

    if (req.file) {
      try {
        // Option 1: Using multer-storage-cloudinary (if configured correctly)
        avatarUrl = req.file.path;
        avatarPublicId = req.file.filename;

        // Option 2: Using direct Cloudinary upload (more reliable)
        //const uploadResult = await uploadToCloudinary(req.file.buffer);
        //avatarUrl = uploadResult.secure_url;
        //avatarPublicId = uploadResult.public_id;

        console.log("Cloudinary upload successful:", {
          avatarUrl,
          avatarPublicId,
        });
      } catch (uploadError) {
        console.error("Image upload failed:", uploadError);
        return res.status(500).json({
          success: false,
          message: "Failed to upload image",
          error: uploadError.message,
        });
      }
    }

    // TODO: Hash password
    const hashedPassword = await bcrypt.hash(passwordHash, 10);

    // Create user object
    const userData = {
      firstName,
      lastName,
      email,
      passwordHash: hashedPassword,
      phone: phone || null,
      role: role || "user",
      avatar: avatarUrl,
      avatarPublicId: avatarPublicId,
    };

    const newUser = await Users.create(userData);

    console.log("Creating user with data:", {
      ...userData,
      passwordHash: "***",
    });

    // TODO: Save to database
    // const user = await User.create(userData);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: {
        user: {
          firstName,
          lastName,
          email,
          phone,
          role,
          avatar: avatarUrl,
        },
      },
    });
  } catch (error) {
    console.error("Signup error:", error);

    // Clean up uploaded file if user creation fails
    if (avatarPublicId) {
      try {
        await deleteFromCloudinary(avatarPublicId);
      } catch (cleanupError) {
        console.error("Failed to cleanup uploaded image:", cleanupError);
      }
    }

    res.status(500).json({
      success: false,
      message: "Error creating user",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Users.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: {
          email,
          role: user.role,
        },
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: "Error logging in",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

router.route("/signup").post(uploadSingle("avatar"), createUser);
router.route("/login").post(loginUser);

export default router;
