const shiftmeeting = require("../../model/dcs/shiftmeeting.model");

// const listUser = async function (userInput) {
//   // const { searchKey, skip, limit, sortkey, sortOrder, siteId } = userInput;

//   // const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

//   // const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

//   let filter;

//   const endOfDay = new Date(userInput.date);
//   endOfDay.setHours(23, 59, 59, 999);

//   if (userInput.siteId && !userInput.date) {
//     filter = { site_id: userInput.siteId, isActive: true };
//   } else if (userInput.date && !userInput.siteId) {
//     filter = {
//       createdAt: {
//         $gte: new Date(userInput.date),
//         $lte: endOfDay,
//       },
//       isActive: true,
//     };
//   } else if (userInput.siteId && userInput.date) {
//     filter = {
//       site_id: userInput.siteId,
//       createdAt: {
//         $gte: new Date(userInput.date),
//         $lte: endOfDay,
//       },
//     };
//   } else {
//     filter = { isActive: true };
//   }

//   const data = await shiftmeeting.find(filter).populate("submittedBy");
//   return data;
// };


// ⭐ Convert a given YYYY-MM-DD (IST date) into matching UTC start + end range
function istToUtcRange(dateStr) {
  // Create IST datetime by adding +05:30 offset directly
  const startIST = new Date(dateStr + "T00:00:00+05:30");
  const endIST = new Date(dateStr + "T23:59:59.999+05:30");

  // Convert IST → UTC by using ISO (automatic timezone shift)
  const startUTC = new Date(startIST.toISOString());
  const endUTC = new Date(endIST.toISOString());

  return { startUTC, endUTC };
}

const listUser = async function (userInput) {
  let filter = { isActive: true };

  // If DATE is given → use IST date range for filtering
  if (userInput.date) {
    const { startUTC, endUTC } = istToUtcRange(userInput.date);
    filter.createdAt = { $gte: startUTC, $lte: endUTC };
  }

  // If SITE ID is present → add to filter
  if (userInput.siteId) {
    filter.site_id = userInput.siteId;
  }

  // Fetch data
  const data = await shiftmeeting
    .find(filter)
    .populate("submittedBy");

  return data;
};


module.exports = { listUser };
