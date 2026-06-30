const axios = require("axios");

const doorListService = async (query) => {
  const {
    skip = 0,
    limit = 10,
    searchKey,
  } = query;

  // NuveQ uses cursor-based pagination
  // Convert skip → cursor (best effort)
  const after = Number(skip) || 1;

  const url = "https://api-v2.nuveq.cloud/api/controllers";

  try {
    const response = await axios.get(url, {
      params: {
        after,
        first: Number(limit),
      },
      headers: {
        "Content-Type": "application/json",
      },
    });

    let list = response.data.data || [];

    // 🔍 Apply searchKey (like Mongo regex)
    if (searchKey) {
      const regex = new RegExp(searchKey, "i");
      list = list.filter(
        (item) =>
          regex.test(item.name) ||
          regex.test(item.description) ||
          regex.test(item.mac)
      );
    }

    // ✅ Return SAME format as aggregation
    return [
      {
        pagination: [
          {
            totalCount: response.data.total || list.length,
          },
        ],
        data: list,
      },
    ];
  } catch (error) {
    console.error(
      "Door List API Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

module.exports = { doorListService };
