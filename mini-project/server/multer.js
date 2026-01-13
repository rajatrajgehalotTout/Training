import multer from "multer";
import { storage } from "./cloudinary.js";

// Create multer instance with Cloudinary storage
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: (req, file, cb) => {
    // Accept images only
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(file.originalname.toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"));
    }
  },
});

// Middleware to handle single file upload
export const uploadSingle = (fieldName) => {
  return (req, res, next) => {
    const uploadMiddleware = upload.single(fieldName);

    uploadMiddleware(req, res, (err) => {
      if (err) {
        console.error("Multer Error:", err);

        // Handle different error types
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            success: false,
            message: "File size too large. Maximum size is 5MB",
          });
        }

        if (err.message === "Only image files are allowed!") {
          return res.status(400).json({
            success: false,
            message: "Only image files (jpg, jpeg, png, gif, webp) are allowed",
          });
        }

        return res.status(500).json({
          success: false,
          message: "File upload failed",
          error: err.message,
        });
      }
      next();
    });
  };
};
