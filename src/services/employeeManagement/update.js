const model = require("../../model/index");

const updateEmployee = async (id, payload) => {
  const data = await model.employeeManagementModel.findOneAndUpdate(
    { _id: id},
    { ...payload }
  );
  return data;
};
const updateEmpMobile = async (id, payload) => {
  try {
    const data = await model.employeeManagementModel.findOneAndUpdate(
      { _id: id },
      { ...payload },
      { new: true } // Return the updated document
    );

    if (!data) {
      throw new Error("Document not found or update failed.");
    }

    console.log("Updated Document:", data);
    return data;
  } catch (error) {
    console.error("Error updating document:", error.message);
    throw error;
  }
};
module.exports = { updateEmployee, updateEmpMobile };
