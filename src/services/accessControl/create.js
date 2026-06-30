const model = require("../../model/index");

const createAccess = async (payload) => {
  // check if access alreay exist for the community id and role_id

  const existingAccessForCommunity = await model.accessControlModel.findOne({
    community_id: payload.community_id,
    role_id: payload.role_id,
    is_active: true,
  });
  if (
    existingAccessForCommunity &&
    !payload.user_id &&
    !payload.designation_id
  ) {
    throw new Error(
      "Access control already exists for the given community and role."
    );
  }

  // check if access already exists for the community , role and designation
  const existingAccessFordesignation = await model.accessControlModel.findOne({
    community_id: payload.community_id,
    designation_id: payload.designation_id,
    role_id: payload.role_id,
    is_active: true,
  });

  if (existingAccessFordesignation && !payload.user_id) {
    throw new Error(
      "Access control already exists for the given community and designation."
    );
  }

  // check if access already exists for the community and user_id
  const existingAccess = await model.accessControlModel.findOne({
    community_id: payload.community_id,
    user_id: payload.user_id,
    designation_id: payload.designation_id,
    role_id: payload.role_id,
    is_active: true,
  });

  if (existingAccess) {
    throw new Error(
      "Access control already exists for the given community and user."
    );
  }
  const data = await model.accessControlModel.create({ ...payload });
  return data;
};
module.exports = { createAccess };
