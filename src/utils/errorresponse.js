const { errorMsg } = require("./message");

const errorResponse = (msg) => {
  let response = {
    Code: 500,
    Message: "Internal Server Error",
  };

  switch (msg) {
    case errorMsg.FAILED_TO_CREATE_APARTMENT:
      response = {
        Message: errorMsg.FAILED_TO_CREATE_APARTMENT,
        Code: 400,
      };
      break;
    case errorMsg.USER_NOT_FOUND:
      response = {
        Message: errorMsg.USER_NOT_FOUND,
        Code: 404,
      };
      break;
    case errorMsg.RECORD_NOT_FOUND:
      response = {
        Message: errorMsg.RECORD_NOT_FOUND,
        Code: 404,
      };
      break;
    case errorMsg.INCORRECT_PASSWORD:
      response = {
        Message: errorMsg.INCORRECT_PASSWORD,
        Code: 401,
      };
      break;
    case errorMsg.NUMBER_ALREADY_EXIST:
      response = {
        Message: errorMsg.NUMBER_ALREADY_EXIST,
        Code: 401,
      };
      break;
    case errorMsg.NO_FILE_FOUND_TO_DELETE:
      response = {
        Message: errorMsg.NO_FILE_FOUND_TO_DELETE,
        Code: 404,
      };
      break;
    case errorMsg.FLAT_ALREADY_REGISTERED:
      response = {
        Message: errorMsg.FLAT_ALREADY_REGISTERED,
        Code: 400,
      };
      break;
    case errorMsg.NO_SLOTS_AVAILABLE_TO_BOOK:
      response = {
        Message: errorMsg.NO_SLOTS_AVAILABLE_TO_BOOK,
        Code: 404,
      };
      break;
    case errorMsg.FOLDER_ALREADY_EXIST:
      response = {
        Message: errorMsg.FOLDER_ALREADY_EXIST,
        Code: 404,
      };
      break;
    case errorMsg.INVALID_CHECKIN_OR_CHECKOUT:
      response = {
        Message: errorMsg.INVALID_CHECKIN_OR_CHECKOUT,
        Code: 400,
      };
      break;
    case errorMsg.GATE_ALREADY_ASSIGNED:
      response = {
        Message: errorMsg.GATE_ALREADY_ASSIGNED,
        Code: 400,
      };
      break;
    case errorMsg.ACCESS_EXIST_FOR_COMMUNITY_AND_ROLE:
      response = {
        Message: errorMsg.ACCESS_EXIST_FOR_COMMUNITY_AND_ROLE,
        Code: 400,
      };
      break;
    case errorMsg.ACCESS_EXIST_FOR_COMMUNITY_AND_USER:
      response = {
        Message: errorMsg.ACCESS_EXIST_FOR_COMMUNITY_AND_USER,
        Code: 400,
      };
      break;
    case errorMsg.ATTENDANCE_OUTSIDE_PERMISES:
      response = {
        Message: errorMsg.ATTENDANCE_OUTSIDE_PERMISES,
        Code: 401,
      };
      break;
    case "Invalid OTP":
      response = {
        Message: "Invalid OTP",
        Code: 400,
      };
      break;
    case errorMsg.DATA_ALREADY_EXISTS:
      response = {
        Message: errorMsg.DATA_ALREADY_EXISTS,
        Code: 400,
      };
      break;
    case errorMsg.DEFAULTERS_FACILITY_BOOKING_MSG:
      response = {
        Message: errorMsg.DEFAULTERS_FACILITY_BOOKING_MSG,
        Code: 401,
      };
      break;
    case errorMsg.FAILED_TO_TURN_UP_AFTER_BOOKING:
      response = {
        Message: errorMsg.FAILED_TO_TURN_UP_AFTER_BOOKING,
        Code: 401,
      };
      break;
    case errorMsg.OVERNIGHT_PARKING_ALREADY_BOOKED:
      response = {
        Message: errorMsg.OVERNIGHT_PARKING_ALREADY_BOOKED,
        Code: 400,
      };
      break;
    case errorMsg.LEAVE_ALREADY_APPLIED:
      response = {
        Message: errorMsg.LEAVE_ALREADY_APPLIED,
        Code: 400,
      };
      break;
    case errorMsg.NOT_AUTHORIZED_TO_UPDATE_LEAVE:
      response = {
        Message: errorMsg.NOT_AUTHORIZED_TO_UPDATE_LEAVE,
        Code: 400,
      };
      break;
    case errorMsg.NOT_AUTHORIZED_TO_UPDATE_PERMISSION:
      response = {
        Message: errorMsg.NOT_AUTHORIZED_TO_UPDATE_PERMISSION,
        Code: 400,
      };
      break;
    case errorMsg.LEVEL1_APPROVAL_IS_NOT_COMPLETED_YET:
      response = {
        Message: errorMsg.LEVEL1_APPROVAL_IS_NOT_COMPLETED_YET,
        Code: 400,
      };
      break;
    case errorMsg.APPROVED_LEAVE_CANT_CANCELLED:
      response = {
        Message: errorMsg.APPROVED_LEAVE_CANT_CANCELLED,
        Code: 400,
      };
      break;
    case errorMsg.APPROVED_PERMISSION_CANT_CANCELLED:
      response = {
        Message: errorMsg.APPROVED_PERMISSION_CANT_CANCELLED,
        Code: 400,
      };
      break;
    case errorMsg.APPROVER_CONFIGURATION_MISSING_FOR_THIS_EMPLOYEE:
      response = {
        Message: errorMsg.APPROVER_CONFIGURATION_MISSING_FOR_THIS_EMPLOYEE,
        Code: 400,
      };
      break;
    case errorMsg.NOT_HAVE_ENOUGH_LEAVE:
      response = {
        Message: errorMsg.NOT_HAVE_ENOUGH_LEAVE,
        Code: 400,
      };
      break;
  }
  return response;
};

module.exports = { errorResponse };
