const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const isAuth = require("../middleware/authMiddleware");

const router = express.Router();

// Pages
router.get("/login", (req, res) => res.sendFile("login.html", { root: "views" }));
router.get("/register", (req, res) => res.sendFile("register.html", { root: "views" }));
router.get("/dashboard", isAuth, (req, res) => res.sendFile("dashboard.html", { root: "views" }));
router.get("/profile", isAuth, (req, res) => res.sendFile("profile.html", { root: "views" }));
router.get("/settings", isAuth, (req, res) => res.sendFile("settings.html", { root: "views" }));
router.get("/logout-page", (req, res) => res.sendFile("logout.html", { root: "views" }));

// API Routes for user data
router.get("/api/user", isAuth, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId).select('-password');
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update user profile
router.put("/api/user", isAuth, async (req, res) => {
  try {
    const { name, phone, bio } = req.body;
    
    // Validation
    if (!name || name.length < 2) {
      return res.status(400).json({ error: "Name must be at least 2 characters long" });
    }
    
    if (bio && bio.length > 500) {
      return res.status(400).json({ error: "Bio must be less than 500 characters" });
    }
    
    const user = await User.findByIdAndUpdate(
      req.session.userId,
      { name, phone, bio, updatedAt: Date.now() },
      { new: true, select: '-password' }
    );
    
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    
    res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update user preferences
router.put("/api/user/preferences", isAuth, async (req, res) => {
  try {
    const { emailNotifications, securityAlerts, profileUpdates } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.session.userId,
      { 
        preferences: {
          emailNotifications: Boolean(emailNotifications),
          securityAlerts: Boolean(securityAlerts),
          profileUpdates: Boolean(profileUpdates)
        },
        updatedAt: Date.now() 
      },
      { new: true, select: '-password' }
    );
    
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    
    res.json({ message: "Preferences updated successfully", preferences: user.preferences });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update password
router.put("/api/user/password", isAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "Current password and new password are required" });
    }
    
    if (newPassword.length < 6) {
      return res.status(400).json({ error: "New password must be at least 6 characters long" });
    }
    
    const user = await User.findById(req.session.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    
    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Current password is incorrect" });
    }
    
    // Check if new password is different
    const isSame = await bcrypt.compare(newPassword, user.password);
    if (isSame) {
      return res.status(400).json({ error: "New password must be different from current password" });
    }
    
    // Hash new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 12);
    
    // Update password
    await User.findByIdAndUpdate(req.session.userId, {
      password: hashedNewPassword,
      updatedAt: Date.now()
    });
    
    res.json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    console.log("Registration attempt:", { name, email }); // Debug log
    
    // Validation
    if (!name || !email || !password) {
      console.log("Missing required fields");
      return res.redirect("/register?error=All fields are required");
    }
    
    if (name.length < 2) {
      console.log("Name too short");
      return res.redirect("/register?error=Name must be at least 2 characters long");
    }
    
    if (password.length < 6) {
      console.log("Password too short");
      return res.redirect("/register?error=Password must be at least 6 characters long");
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      console.log("User already exists");
      return res.redirect("/register?error=Email already registered");
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Create user
    const user = await User.create({ 
      name: name.trim(), 
      email: email.toLowerCase().trim(), 
      password: hashedPassword 
    });
    
    console.log("User registered successfully:", user.email);
    
    // Auto-login the user after registration
    req.session.userId = user._id;
    res.redirect("/dashboard");
  } catch (error) {
    console.error("Registration error:", error);
    res.redirect("/register?error=Registration failed");
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log("Login attempt:", { email }); // Debug log
    
    if (!email || !password) {
      console.log("Missing credentials");
      return res.redirect("/login?error=Email and password are required");
    }
    
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      console.log("User not found");
      return res.redirect("/login?error=Invalid email or password");
    }
    
    // Check if account is locked
    if (user.isLocked) {
      console.log("Account locked");
      return res.redirect("/login?error=Account temporarily locked due to too many failed login attempts");
    }
    
    // Check if account is active
    if (!user.isActive) {
      console.log("Account inactive");
      return res.redirect("/login?error=Account is deactivated");
    }
    
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      console.log("Invalid password");
      await user.incLoginAttempts();
      return res.redirect("/login?error=Invalid email or password");
    }
    
    // Successful login
    await user.resetLoginAttempts();
    req.session.userId = user._id;
    
    console.log("User logged in successfully:", user.email);
    res.redirect("/dashboard");
  } catch (error) {
    console.error("Login error:", error);
    res.redirect("/login?error=Login failed");
  }
});

// Logout
router.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("Logout error:", err);
    }
    res.redirect("/logout-page");
  });
});

// Account deactivation
router.post("/api/user/deactivate", isAuth, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.session.userId, {
      isActive: false,
      updatedAt: Date.now()
    });
    
    req.session.destroy((err) => {
      if (err) {
        console.error("Session destroy error:", err);
      }
      res.json({ message: "Account deactivated successfully" });
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to deactivate account" });
  }
});

// Account deletion
router.delete("/api/user", isAuth, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.session.userId);
    
    req.session.destroy((err) => {
      if (err) {
        console.error("Session destroy error:", err);
      }
      res.json({ message: "Account deleted successfully" });
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete account" });
  }
});

module.exports = router;
