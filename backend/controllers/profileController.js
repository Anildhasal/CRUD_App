const Profile = require("../models/Profile");

// Create Profile
const createProfile = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;

    if (!name || !email || !phone || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const existingProfile = await Profile.findOne({ email });
    if (existingProfile) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const newProfile = await Profile.create({
      name,
      email,
      phone,
      address
    });

    res.status(201).json({
      message: "Profile created successfully",
      data: newProfile
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Profiles
const getProfiles = async (req, res) => {
  try {
    const profiles = await Profile.find().sort({ createdAt: -1 });
    res.status(200).json(profiles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Profile
const getProfileById = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Profile
const updateProfile = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;

    if (!name || !email || !phone || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const emailExists = await Profile.findOne({
      email,
      _id: { $ne: req.params.id }
    });

    if (emailExists) {
      return res.status(400).json({ message: "Email already used by another profile" });
    }

    profile.name = name;
    profile.email = email;
    profile.phone = phone;
    profile.address = address;

    const updatedProfile = await profile.save();

    res.status(200).json({
      message: "Profile updated successfully",
      data: updatedProfile
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Profile
const deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    await profile.deleteOne();

    res.status(200).json({ message: "Profile deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProfile,
  getProfiles,
  getProfileById,
  updateProfile,
  deleteProfile
};