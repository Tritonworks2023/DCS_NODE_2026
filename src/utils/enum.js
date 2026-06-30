const ticketStatus = {
  completed: "Completed",
  pending: "Pending",
  inProgress: "In Progress",
  closed: "Close",
  Open: "Open",
  waiting_on_customer: "Waiting On Customer",
};

const priority = {
  low: "low",
  medium: "medium",
  high: "high",
};

const bookingStatus = {
  booked: "Booked",
  cancelled: "Cancelled",
  waiting: "Waiting",
};

const paymentStatus = {
  paid: "Paid",
  approved: "Approved",
  rejected: "Rejected",
  not_paid: "Not Paid",
  pending: "Pending",
};

const folderType = {
  personal: "Personal",
  community: "Community",
};

const budgetPeriodType = {
  annual: "Annual",
  quarterly: "Quarterly",
  halfYearly: "Half Yearly",
  monthly: "Monthly",
};

const invoiceIssuePeriod = {
  monthly: "Monthly",
  quarterly: "Quarterly",
  halfYearly: "Half Yearly",
  weekly: "Weekly",
  annual: "Annual",
};

const purchaseStatus = {
  pending: "pending",
  approved: "approved",
  rejected: "rejected",
};

const billplzCollection = {
  OVER_NIGHT_PARKING: "OVER NIGHT PARKING",
  MAINTENANCE: "MAINTENANCE",
  RENOVATION: "RENV-LETR",
  MOVE_IN_MOVE_OUT: "MOVE-IN-OUT",
  FACILITY_BOOKING: "FUNC-FAC-BK",
};

const service_account = {
  MANAGER: "hive-manager-7bd11-firebase-adminsdk-fbsvc-14c3fe9c70",
  CONNECT: "hive-connect-8a75d-firebase-adminsdk-fbsvc-a4cee211eb",
};

module.exports = {
  service_account,
  priority,
  ticketStatus,
  bookingStatus,
  paymentStatus,
  folderType,
  budgetPeriodType,
  invoiceIssuePeriod,
  purchaseStatus,
  billplzCollection,
};
