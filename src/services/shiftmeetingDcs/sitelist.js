const clientsite = require("../../model/dcs/clientsite.model");

const sitelistsbyuserid = async  (
  userInput,
  query,
  loggedUser,
  resultCallback
) =>{
  const { searchKey, skip, limit, sortkey, sortOrder, Emp_id } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  if (
    loggedUser.Designation === "Operations Executive" ||
    loggedUser.Designation === "Operations Manager"
  ) {
    await model.clientsite
      .aggregate([
        {
          $match: {},
        },
        {
          $match: searchKey
            ? {
                $or: [{ title: searchRegex }],
              }
            : {},
        },
        {
          $project: {
            result: 0,
          },
        },
      ])

      .then((data) => {
        resultCallback(null, data);
      })
      .catch((error) => {
        resultCallback(error, null);
        console.log("ERROR:", error);
      });
  } else {
  await model.mapusers
    .aggregate([
      {
        $match: { Emp_id: Emp_id },
      },
      {
        $lookup: {
          from: "client_sites",
          localField: "Map_id",
          foreignField: "_id",
          as: "result",
        },
      },
      {
        $unwind: {
          path: "$result",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        // ✅ group by site _id to remove duplicates
        $group: {
          _id: "$result._id",
          result: { $first: "$result" },
        },
      },
      {
        $project: {
           result: 1,
          _id: 0,
         
        },
      },
      { $sort: sort },
      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [
            { $skip: Number(skip) || 0 },
            { $limit: Number(limit) || 10 },
          ],
        },
      },
    ])
    .then((data) => {
      const record = [];
      data[0].data.forEach((el) => {
        if (Object.keys(el).length > 0) {
          record.push(el.result);
        }
      });
      resultCallback(null, record);
    })
    .catch((error) => {
      resultCallback(error, null);
      console.log("ERROR:", error);
    });
}

};
module.exports = { sitelistsbyuserid };
