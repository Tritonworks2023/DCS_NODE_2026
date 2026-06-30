const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;
const listimportantContact = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey = "name",
    sortOrder,
    community_id,
    user_id,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };
  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  // 1. Get user_type IDs for MANAGER and SERVICE PROVIDER
  const userTypes = await model.userTypeModel.find({
    user_type: { $in: ["MANAGER", "SERVICE PROVIDER"] },
  });
  const allowedStaffTypes = userTypes.map((ut) => ut._id);

  // 2. Get filtered employees
  const employeeFilter = {
    staff_type: { $in: allowedStaffTypes },
    is_active: true,
    ...(community_id && { community_id: new ObjectId(community_id) }),
    ...(searchKey && {
      $or: [
        { staff_name: { $regex: searchRegex } },
        { phone_number: { $regex: searchRegex } },
      ],
    }),
  };

  const employees = await model.employeeManagementModel.find(employeeFilter, {
    staff_name: 1,
    phone_number: 1,
    community_id: 1,
    country_code: 1,
  });

  const employeeData = employees.map((emp) => ({
    _id: emp._id,
    user_id: emp._id,
    name: emp.staff_name,
    phone_no: emp.phone_number,
    country_code: emp.country_code,
    community_id: emp.community_id,
  }));

  // 3. Get filtered important_contact records
  const contactFilter = {
    is_active: true,
    ...(community_id && { community_id: new ObjectId(community_id) }),
    ...(user_id && { user_id: new ObjectId(user_id) }),
    ...(searchKey && {
      $or: [
        { name: { $regex: searchRegex } },
        { phone_no: { $regex: searchRegex } },
      ],
    }),
  };

  const importantContacts = await model.importantcontact.find(contactFilter, {
    _id: 1,
    name: 1,
    phone_no: 1,
    country_code: 1,
    community_id: 1,
    user_id: 1,
  });

  const contactData = importantContacts.map((contact) => ({
    _id: contact._id,
    user_id: contact.user_id,
    name: contact.name,
    phone_no: contact.phone_no,
    country_code: contact.country_code,
    community_id: contact.community_id,
  }));

  // 4. Combine both employee and contact data
  const combinedList = [...employeeData, ...contactData];

  // 5. Sort the combined list
  combinedList.sort((a, b) => {
    const aValue = (a[sortkey] || "").toString().toLowerCase();
    const bValue = (b[sortkey] || "").toString().toLowerCase();
    if (aValue < bValue) return sort[sortkey] === -1 ? 1 : -1;
    if (aValue > bValue) return sort[sortkey] === -1 ? -1 : 1;
    return 0;
  });

  // 6. Pagination
  const totalCount = combinedList.length;
  const paginatedData = combinedList.slice(
    Number(skip || 0),
    Number(skip || 0) + Number(limit || 10)
  );

  // 7. Get security_no from assign_gates
  let securityNo = "";
  if (community_id) {
    const assignGates = await model.assignGateModel.find({
      community_id: new ObjectId(community_id),
    });

    const securityIds = assignGates.map((ag) => ag.security_id).filter(Boolean);

    const securityEmployees = await model.employeeManagementModel.find(
      {
        _id: { $in: securityIds },
        is_active: true,
      },
      { phone_number: 1 }
    );

    const securityNumbers = securityEmployees.map((emp) => emp.phone_number);
    securityNo = securityNumbers.join(", "); // Convert to single string
  }

  // 8. Final structured response
  return {
    Status: "Success",
    Message: "Important Contact Fetched Successfully",
    Data: [
      {
        pagination: [{ totalCount }],
        important_contacts: paginatedData,
        main_security_no: securityNo, 
      },
    ],
    Code: 200,
  };
};

module.exports = { listimportantContact };
