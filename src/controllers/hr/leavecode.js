const listCode = async (req, res, next) => {
  try {
    const data = [
      {
        community_id: "68cd9480f3a0c6b017d0c898",
        code: "AL",
      },
      {
        community_id: "68cd9480f3a0c6b017d0c898",
        code: "EL",
      },
      {
        community_id: "68cd9480f3a0c6b017d0c898",
        code: "MC",
      },
      {
        community_id: "68cd9480f3a0c6b017d0c898",
        code: "UL",
      },
      {
        community_id: "68cd9480f3a0c6b017d0c898",
        code: "CL",
      },
      {
        community_id: "68cd9480f3a0c6b017d0c898",
        code: "URL",
      },
      {
        community_id: "68cd9480f3a0c6b017d0c898",
        code: "ML",
      },
      {
        community_id: "68cd9480f3a0c6b017d0c898",
        code: "OD",
      },
      {
        community_id: "68cd9480f3a0c6b017d0c898",
        code: "OS",
      },
    ];

    return res.json({
      Status: "Success",
      Message: "Hr LeaveCode Listed Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listCode };
