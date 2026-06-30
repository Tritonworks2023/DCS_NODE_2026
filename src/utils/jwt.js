const jwt = require("jsonwebtoken");
const userModel = require("../model/user_management.model");
const employeeModel = require("../model/employee_management.model");
const mongoose = require("mongoose");
const superAdminModel = require("../model/super_admin.model");

const generateToken = async (payload) => {
  try {
    const secretKey = "asdsadgjcommunityjdgasyfdhgsadhgasdhgsacdhas";

    const token = jwt.sign(payload, secretKey);

    return token;
  } catch (error) {
    console.log(error);
  }
};

const verifyToken = async (req, res, next) => {
  try {
    const secretKey = "asdsadgjcommunityjdgasyfdhgsadhgasdhgsacdhas";
    if (req.query.is_guest) {
      next();
    } else {
      if (!req.headers.authorization)
        throw new Error("Provide a valid JWT Token");

      const token = req.headers.authorization?.split(" ")[1];

      jwt.verify(token, secretKey, async (err, decoded) => {
        if (err) {
          return res
            .status(401)
            .json({ status: 401, message: "Invalid Token" });
        } else {
          let loggedUser = {
            userId: decoded.user_id,
            user_type: decoded.user_type,
            fb_token: decoded.fb_token,
          };

          const userExist = await userModel.findOne({
            _id: new mongoose.Types.ObjectId(loggedUser.userId),
          });

          const employeeExist = await employeeModel.findOne({
            _id: new mongoose.Types.ObjectId(loggedUser.userId),
          });

          console.log(
            "superAdminExist Token===================",
            loggedUser.userId
          );

          const superAdminExist = await superAdminModel.findOne({
            _id: new mongoose.Types.ObjectId(loggedUser.userId),
          });
          console.log("superAdminExist=====================", superAdminExist);
          if (!userExist && !employeeExist && !superAdminExist) {
            return res.json({ status: 401, message: "UnAuthorized User" });
          }
          loggedUser["role"] = superAdminExist ? superAdminExist.role : "";
          req.loggedUser = loggedUser;
          next();
        }
      });
    }
  } catch (error) {
    return res.json({ status: 401, message: error.message });
  }
};

module.exports = { generateToken, verifyToken };
