const { Router } = require("express");
const router = Router();

const { userLogin } = require("./login");
const { signUp } = require("./signup");
const { employeeLogin } = require("./employeelogin");
const { logout } = require("./logout");
const { sendotp } = require("./sendOtp");
const { superAdminLogin } = require("./superadmin");
const { switchEmployeeLogin } = require("./switch");
const { switchEmployeeCommunity } = require("./switchcommunity");

router.post("/userlogin", userLogin);
router.post("/employeelogin", employeeLogin);
router.post("/logout", logout);
router.post("/usersignup", signUp);
router.post("/sendotp", sendotp);
router.post("/superadminlogin", superAdminLogin);
router.post("/switchemployeelogin", switchEmployeeLogin);
router.post("/switchemployeecommunity", switchEmployeeCommunity);

module.exports = router;
