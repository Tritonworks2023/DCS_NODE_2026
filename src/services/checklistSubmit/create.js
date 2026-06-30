const model = require("../../model/index");
const { errorMsg } = require("../../utils");
const moment = require("moment-timezone");

const createChecklistSubmit = async (payload, loggedUser) => {
  // const exist = await model.submitCheckListModel.findOne({
  //   field_name: payload.field_name,
  // });
  // if (exist) {
  //   throw new Error(errorMsg.DATA_ALREADY_EXISTS);
  // }
  // need to validate duplicate based on usecase

  // create sequence for movement number

  const lastRecord = await model.submitCheckListModel
    .findOne({
      checklist_code: payload.checklist_code,
    })
    .sort({ _id: -1 });

  let lastSeqNo = 0;

  // if (
  //   lastRecord &&
  //   lastRecord.service_seq_no &&
  //   lastRecord.service_seq_no.toString().length >= 10
  // ) {
  //   const lastId = lastRecord.MOVEMENTID.toString();
  //   const lastTimestamp = lastId.slice(0, 6);
  //   const lastNumber = parseInt(lastId.slice(6), 10);

  //   if (lastTimestamp === timestamp && !isNaN(lastNumber)) {
  //     lastSeqNo = lastNumber;
  //   }
  // }

  // // Increment and format
  // const incrementStr = (lastSeqNo + 1).toString().padStart(4, "0");
  // const uniqueCode = `${timestamp}${incrementStr}`;
  console.log(loggedUser, "======== logged user");

  const getRole = await model.userTypeModel.findOne({
    _id: loggedUser.user_type,
  });
  const getFrontDeskRoleId = await model.employeeDesignationModel.findOne({
    designation: "FRONTDESK EXECUTIVE",
  });

  if (getRole) {
    if (getRole.user_type === "TENANT" || getRole.user_type === "RESIDENT") {
      payload.assigned_to_designation = getFrontDeskRoleId._id;
    }
  }

  payload.service_seq_no = lastRecord ? lastRecord.lastSeqNo + 1 : lastSeqNo;
  payload.date = moment
    .tz(payload.date, "Asia/Kuala_Lumpur")
    .startOf("day")
    .toDate();
  if (payload.startDate) {
    payload.startDate = moment
      .tz(payload.startDate, "Asia/Kuala_Lumpur")
      .format();
  }
  if (payload.endDate) {
    payload.endDate = moment.tz(payload.endDate, "Asia/Kuala_Lumpur").format();
  }

  let amount_charged = 0;

  if (payload.checklist_code === "RENV-LETR") {
    console.log(payload.checklist_data, "===payload");
    console.log(payload.checklist_data[19], "===payload");
    console.log(payload.checklist_data[19].field_value, "===payload");
    if (Number(payload.checklist_data[19].field_value) <= 1) {
      amount_charged = 200 + 2000; // deposit 2000
    } else if (
      Number(payload.checklist_data[19].field_value) > 1 &&
      Number(payload.checklist_data[19].field_value) <= 3
    ) {
      amount_charged = 200 + 2000;
    } else if (Number(payload.checklist_data[19].field_value) > 3) {
      amount_charged = 500 + 2000;
    }
  }

  if (payload.checklist_code === "FUNC-FAC-BK") {
    switch (payload.checklist_data[18].field_value) {
      case "BBQ1":
        amount_charged = 200;
        break;
      case "BBQ2":
        amount_charged = 200;
        break;
      case "BBQ3":
        amount_charged = 200;
        break;
      case "BBQ4":
        amount_charged = 200;
        break;
      case "Meeting Room I":
        amount_charged = 500;
        break;
      case "Meeting Room II":
        amount_charged = 500;
        break;
      case "Multi-Purpose Room I":
        amount_charged = 500;
        break;
      case "Multi-Purpose Room II":
        amount_charged = 500;
        break;
      case "Function Room":
        amount_charged = 500;
        break;
      default:
        amount_charged = 0;
    }
    const plasticChairprice = payload.checklist_data[19].field_value * 1;
    const tableprice = payload.checklist_data[20].field_value * 5;
    const tableClothPrice = payload.checklist_data[21].field_value * 6;
    const banquetChairPrice = payload.checklist_data[22].field_value * 3;
    const banquetRoundTablePrice_10seater =
      payload.checklist_data[23].field_value * 10;
    const banquetRoundTablePrice_5seater =
      payload.checklist_data[24].field_value * 10;
    const rollableWhiteBoardPrice = payload.checklist_data[25].field_value * 30;
    amount_charged =
      amount_charged +
      plasticChairprice +
      tableprice +
      tableClothPrice +
      banquetChairPrice +
      banquetRoundTablePrice_10seater +
      banquetRoundTablePrice_5seater +
      rollableWhiteBoardPrice;
  }

  if (payload.checklist_code === "MOVE-IN-OUT") {
    amount_charged = 1000 + 100;
  }

  payload.amount_charged = amount_charged;

  const data = await model.submitCheckListModel.create({ ...payload });
  return data;
};
module.exports = { createChecklistSubmit };
