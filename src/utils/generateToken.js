import jwt from 'jsonwebtoken'
const generateToken=({payload,secret,expiresIn})=>{
    return jwt.sign(payload,secret,{expiresIn})
};
export default generateToken;


















































/**export const editProfile = async (req, res) => {
  try {
    const userId = req.user.id; // From JWT middleware
    const { name, profile } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update name if provided
    if (name) user.name = name;

    // Update nested profile fields safely
    if (profile) {
      user.profile.address = profile.address ?? user.profile.address;
    }

    // // Update profile photo if uploaded
    // if (req.file) {
    //   // req.file.path contains uploaded file path
    //   user.profile.photo = req.file.path;
    // }

    await user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      user: {
        name: user.name,
        email: user.email,
        profile: user.profile,
      },
    });
  } catch (err) {
    console.error("Error editing profile:", err);
    res.status(500).json({ message: "Server error" });
  }
};


import express from "express";
import { editProfile } from "../controllers/userController.js";
import { upload } from "../middlewares/multer.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// 'profile' is the field name in your form-data for the photo
router.put("/edit-profile", protect, upload.single("profile"), editProfile);

export default router;



Serve Uploaded Images

To make uploaded images accessible:

app.use("/uploads", express.static("uploads"));

Then if user.profile.photo = "uploads/16723456789.png", you can access it via:

http://localhost:5000/uploads/16723456789.png

const updatedUser = await User.findByIdAndUpdate(
  userId,
  {
    name: name,
    "profile.address": profile?.address,
    "profile.photo": profile?.photo
  },
  { new: true, runValidators: true }
);



*/