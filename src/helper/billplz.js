const { default: axios } = require("axios");
const collectionModel = require("../model/billplz_collection.model");
const { default: billplz_billsModel } = require("../model/billplz_bills.model");
const invoiceModel = require("../model/invoice.model");
const visitorParkingBookingBooking = require("../model/visitor_parking_booking.model");
const submittedChecklistModel = require("../model/submitCheckList.model");
const { billplzCollection } = require("../utils/enum");
const { errorMsg } = require("../utils");
const mongoose = require("mongoose");

const BILLPLZ_SECRET_KEY = "38ccdfce-af80-498a-8b60-9b24ac190aee";
const BILLPLZ_BASE_URL = "https://www.billplz.com/api/v3";

// create collection

const createCollectId = async (payload) => {
  try {
    const response = await axios.post(
      `${BILLPLZ_BASE_URL}/collections`,
      new URLSearchParams({ title: payload.title }).toString(),
      {
        headers: {
          Authorization:
            "Basic " + Buffer.from(`${BILLPLZ_SECRET_KEY}:`).toString("base64"),
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    const data = await collectionModel.create({
      community_id: payload.community_id,
      collection_id: res.data.id,
      collection_name: payload.title,
    });
    return data;
  } catch (error) {
    console.log(error);
    return error;
  }
};

// ✅ Get all collections
const getCollections = async (req, res) => {
  try {
    const response = await axios.get(`${BILLPLZ_BASE_URL}/collections`, {
      headers: {
        Authorization:
          "Basic " + Buffer.from(`${BILLPLZ_SECRET_KEY}:`).toString("base64"),
      },
    });

    console.log("✅ Collections fetched:", response.data);
    return response.data;
  } catch (err) {
    console.error(
      "❌ Error fetching collections:",
      err.response?.data || err.message
    );
    return err;
  }
};

// ✅ Create Bill API
const createBill = async (requestBody) => {
  try {
    let collection_id;
    switch (requestBody.related_module) {
      case billplzCollection.OVER_NIGHT_PARKING:
        collection_id = "bxklyesc";
        break;
      case billplzCollection.MAINTENANCE:
        collection_id = "6no4ohbu";
        break;
      case billplzCollection.RENOVATION:
        collection_id = "koafcoe6";
        break;
      case billplzCollection.FACILITY_BOOKING:
        collection_id = "05yhqyge";
        break;
      case billplzCollection.MOVE_IN_MOVE_OUT:
        collection_id = "yzzzeiq3";
        break;
    }
    console.log(requestBody, "=============== bill plz create bill =====");
    const { name, email, amount, description, due_at, mobile, _id } =
      requestBody;

    if (!collection_id)
      throw new Error(errorMsg.NO_COLLECTION_ID_FOUND_BILLPLZ);

    const payload = new URLSearchParams({
      collection_id: collection_id,
      email,
      mobile,
      name,
      due_at,
      amount: (Number(amount) * 100).toString(), // Billplz expects amount in cents
      description: description || "Overnight Parking",
      callback_url: "https://hiveconnect.my/api/payment/callback/url", // Backend route to handle payment update
      redirect_url: "https://yourfrontend.com/payment/status", // Where user goes after payment
    }).toString();

    const response = await axios.post(`${BILLPLZ_BASE_URL}/bills`, payload, {
      headers: {
        Authorization:
          "Basic " + Buffer.from(`${BILLPLZ_SECRET_KEY}:`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    console.log("✅ Bill Created:", response.data);

    const savedData = await billplz_billsModel.create({
      related_module: requestBody.related_module,
      community_id: requestBody.community_id,
      collection_id: collection_id,
      ...response.data,
    });

    if (requestBody.related_module === billplzCollection.MAINTENANCE) {
      await invoiceModel.updateOne(
        {
          _id: new mongoose.Types.ObjectId(_id),
        },
        { $set: { billplz_id: response.data.id } }
      );
    } else if (
      requestBody.related_module === billplzCollection.OVER_NIGHT_PARKING
    ) {
      await visitorParkingBookingBooking.updateOne(
        {
          _id: new mongoose.Types.ObjectId(_id),
        },
        { $set: { billplz_id: response.data.id } }
      );
    } else if (
      requestBody.related_module === billplzCollection.RENOVATION ||
      requestBody.related_module === billplzCollection.MOVE_IN_MOVE_OUT ||
      requestBody.related_module === billplzCollection.FACILITY_BOOKING
    ) {
      await submittedChecklistModel.updateOne(
        {
          _id: new mongoose.Types.ObjectId(_id),
        },
        { $set: { billplz_bill_id: response.data.id } }
      );
    }

    return savedData;
  } catch (err) {
    console.error("❌ Error creating bill:", err.response?.data || err);
    // return err.response;
  }
};

module.exports = { createCollectId, getCollections, createBill };
