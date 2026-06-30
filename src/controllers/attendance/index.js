const express = require("express");
const router = express.Router();

const { createAttendance } = require("./create");
const { deleteAttendance } = require("./delete");
const { updateAttendance } = require("./update");
const { getAttendance } = require("./get");
const { attendanceList } = require("./list");
const { attendanceListAdmin } = require("./listAdmin");
const { getAttendanceRecords } = require("./syncAttnd");
const { attendanceMasterList } = require("./listMasterAttnd");
const { groupAttendanceByuser } = require("./group_attd_by_user");
const { verifyToken } = require("../../utils");

router.post("/create", verifyToken, createAttendance);
router.get("/list", verifyToken, attendanceList);
router.get("/listadmin", verifyToken, attendanceListAdmin);
router.get("/group_by_user", verifyToken, groupAttendanceByuser);
router.get("/masterlist", verifyToken, attendanceMasterList);
router.get("/sync", getAttendanceRecords);
router.delete("/:id", verifyToken, deleteAttendance);
router.put("/update/:id", verifyToken, updateAttendance);
router.get("/:id", verifyToken, getAttendance);

module.exports = router;
