const mongoose = require("mongoose");


module.exports = {
  // Create a user profile
  create: async function (model,profileData) {
    return await model.create(profileData);
  },

  // Retrieve all user profiles
  findAll: async function (model) {
    return await model.find({});
  },

  // Find a specific user by ID
  findOne: async function (model, userId) {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      throw new Error("Invalid user ID format");
    }
    return await model.findById(userId);
  },

  // Update a user profile by ID
  update: async function (model,userId, updatedData) {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      throw new Error("Invalid user ID format");
    }
    return await model.findByIdAndUpdate(userId, updatedData, {
      new: true,
    });
  },

  // Delete a user profile by ID
  delete: async function (model,updatedQuery,userId) {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      throw new Error("Invalid user ID format");
    }
    // return await model.findByIdAndDelete(userId);
    const updatedProfile =  await model.findByIdAndUpdate(userId, updatedQuery, {new: true});
    
    if (!updatedProfile) {
      throw new Error("User profile not found");
    }
  
    return updatedProfile;
  },
};
