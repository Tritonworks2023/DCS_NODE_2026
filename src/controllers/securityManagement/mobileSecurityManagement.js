const { employeeManagementService } = require("../../services/index");
const utils = require("../../utils/index");

module.exports = {
  getSecurityDetails: async (req, res) => {
    try {
      const data = await employeeManagementService.getEmployeeDeatilsMobile(
        req.params.id
      );

      if (!data) {
        return res.status(404).json({
          Status: "Failure",
          Message: "Employee not found.",
          Data: null,
          Code: 404,
        });
      }

      return res.json({
        Status: "Success",
        Message: utils.successMsg.SECURITY_MANAGEMENT_FETCHED_SUCCESSFULLY,
        Data: data,
        Code: 200,
      });
    } catch (error) {
      console.error("Error fetching security details:", error.message);
      return res.status(500).json({
        Status: "Failure",
        Message: "Failed to fetch security details.",
        Data: null,
        Code: 500,
      });
    }
  },

 updateSecurityDeatils: async (req, res) => {
    try {
      console.log("Update request:", req.params.id, req.body);

      const data = await employeeManagementService.updateEmpMobile(
        req.params.id,
        req.body
      );

      if (!data) {
        return res.status(404).json({
          Status: "Failure",
          Message: "Employee not found or update failed.",
          Data: null,
          Code: 404,
        });
      }

      return res.json({
        Status: "Success",
        Message: utils.successMsg.SECURITY_MANAGEMENT_UPDATED_SUCCESSFULLY,
        Data: data,
        Code: 200,
      });
    } catch (error) {
      console.error("Error updating security details:", error.message);
      return res.status(500).json({
        Status: "Failure",
        Message: "Failed to update security details.",
        Data: null,
        Code: 500,
      });
    }
  },
};
