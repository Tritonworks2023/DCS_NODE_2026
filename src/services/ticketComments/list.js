const model = require("../../model/index");
const mongoose = require("mongoose");

const listTicketComments = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    ticket_no,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.ticketCommentModel.aggregate([
    {
      $match: community_id
        ? {
            community_id: new mongoose.Types.ObjectId(community_id),
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $match: ticket_no
        ? {
            ticket_no: ticket_no,
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $match: searchKey
        ? {
            $or: [{}],
          }
        : {},
    },
    {
      $sort: sort,
    },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listTicketComments };
