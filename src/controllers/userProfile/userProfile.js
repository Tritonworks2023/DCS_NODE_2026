const mongoose = require('mongoose')
const model = require("../../model/index");
const queries = require('../../db/Query/dbQuery');

module.exports = {
  createUserProfile: async function (req, res) {
    try {
      console.log("Incoming request body:", req.body);

      const profileData = {
        username: req.body.username,
        address: req.body.address,
        phone_number: req.body.phone_number,
        phone_number1: req.body.phone_number1,
        appartment_id: req.body.appartment_id,
        profileImage: req.body.profileImage,
        flat_location: req.body.flat_location,
      };

      const createdProfile = await queries.create(model.userProfileModel,profileData);
      res.status(201).json({
        message: "Profile created successfully",
        data: createdProfile,
      });
    } catch (error) {
      console.error("Error in createUserProfile:", error.message);
      res.status(500).json({ error: error.message });
    }
  },

  listUserProfiles: async function (req, res) {
    try {
      const userProfiles = await queries.findAll(model.userProfileModel);
      res.status(200).json({
        message: "Listed profiles successfully",
        data: userProfiles,
      });
    } catch (error) {
      console.error("Error in listUserProfiles:", error.message);
      res.status(500).json({ error: error.message });
    }
  },

  getSpecificUser: async function (req, res) {
    try {
      console.log("Finding user profile with ID:", req.body.userId);

      const userProfile = await queries.findOne(model.userProfileModel,req.body.userId);

      res.status(200).json({
        message: "User profile retrieved successfully",
        data: userProfile,
      });
    } catch (error) {
      console.error("Error in getSpecificUser:", error.message);
      res.status(500).json({ error: error.message });
    }
  },

  updateUserProfile: async function (req, res) {
    try {
      console.log("Updating user profile with ID:", req.params.id);

      const updatedProfile = await queries.update(model.userProfileModel,req.params.id, req.body);

      res.status(200).json({
        message: "User profile updated successfully",
        data: updatedProfile,
      });
    } catch (error) {
      console.error("Error in updateUserProfile:", error.message);
      res.status(500).json({ error: error.message });
    }
  },

  deleteUserProfile: async function (req, res) {
    try {
      console.log("Deleting user profile with ID:", req.params.id);
 
      const updateQuery = { profileStatus: "Deleted" }

      const deletedProfile = await queries.delete(model.userProfileModel,updateQuery,req.params.id);

      res.status(200).json({
        message: "User profile deleted successfully",
        data: deletedProfile,
      });
    } catch (error) {
      console.error("Error in deleteUserProfile:", error.message);
      res.status(500).json({ error: error.message });
    }
  },
};
