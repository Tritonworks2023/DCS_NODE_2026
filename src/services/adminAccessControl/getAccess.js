const model = require("../../model/index");

const getAccess = async (query) => {
  console.log(query, "============= query");
  let matchQuery = { is_active: true };
  if (query.role_id && !query.designation_id) {
    matchQuery.role_id = query.role_id;
    matchQuery.community_id = query.community_id;
  } else if (query.designation_id && query.role_id) {
    matchQuery = {
      role_id: query.role_id,
      designation_id: query.designation_id,
      community_id: query.community_id,
    };
  }
  // else if (query.designation_id && query.role_id && query.user_id) {
  //   matchQuery = {
  //     role_id: query.role_id,
  //     designation_id: query.designation_id,
  //     user_id: query.user_id,
  //   };
  // }
  console.log(matchQuery, "============= matchquery");
  const data = await model.adminAccessControlModel
    .findOne(matchQuery)
    .sort({ _id: -1 });
  console.log("accesss control ==============>>>>>", data);
  return data;
};
module.exports = { getAccess };
