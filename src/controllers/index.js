const { Router } = require("express");

const apiRouter = Router();

const authController = require("./auth");
const apartmentController = require("./apartment");
const userManagementController = require("./userMangement");
const roleController = require("./role");
const communityController = require("./community");
const userTypeController = require("./usertype");
const emergencycontactController = require("./emergencycontact");
const importantController = require("./importantcontact");
const terminologyController = require("./terminology");
const houseTypeController = require("./housetype");
const regularVisitorsController = require("./regularvisitors");
const languageController = require("./language");
const visitorsController = require("./visitors");
const uploadController = require("./upload");
const flatManagementController = require("./flatManagement");
const fcmController = require("./fcm");
const communityTypeController = require("./communityType");
const employeeManagementController = require("./employeeManagement");
const parkingController = require("./parking");
const visitorTypecontroller = require("./visitortype");
const dropDownController = require("./dropdown");
const communityGateController = require("./gateManagement");
const noticeController = require("./notice");
const ticketController = require("./ticket");
const vendorManagementController = require("./vendorManagement");
const vehicleManagementController = require("./vehicleManagement");
const petManagementController = require("./petManagement");
const amenityManagementController = require("./amenity");
const bannerController = require("./banner");
const categoryController = require("./categories");
const billController = require("./bills");
const billCategoryController = require("./billcategories");
const advertisementController = require("./advertisement");
const committeController = require("./committee");
const meetingController = require("./meeting");
const assetCategoriesController = require("./assetcategory");
const communityLocationController = require("./communityLocations");
const assetManagementController = require("./assets");
const assetServicesController = require("./assetService");
const inventoryController = require("./inventory");
const securityManagementController = require("./securityManagement");
const folderManagementController = require("./folderManagement");
const propertyManagementController = require("./propertyManagement");
const homeMaintanenceController = require("./homeMaintanence");
const budgetController = require("./budget");
const budgetAccountController = require("./budgetAccounts");
const purchaseManagementController = require("./purchaseManagement");
const expenceManagementcontroller = require("./expenceManagement");
const invoiceManagementController = require("./invoiceManagement");
const taxFilingController = require("./taxFiling");
const invoiceController = require("./invoice");
const accountsController = require("./accounts");
const attendanceController = require("./attendance");
const dashboardController = require("./dashboard");
const superAdminController = require("./superAdmin");
const inventoryTrackingController = require("./inventoryTracking");
const currencyController = require("./currency");
const shoppingTypeController = require("./shoppingTypes");
const subShoppingTypeController = require("./subShoppingType");
const userProfileController = require("./userProfile/index");
const nearByCategoryController = require("./nearBycategory");
const nearBySubCategoryController = require("./nearBySubCategory");
const nearByPlaceController = require("./nearByPlace");
const alertCategoryController = require("./alertCategory");
const alertSubCategoryController = require("./alertSubCategory");
const securityAlertController = require("./securityAlert");
const accessController = require("./accessControl");
const newEnquiryController = require("./newEnquiry");
const userStoryController = require("./userStory");
const clientSiteController = require("./clientSite");
const pointtrack = require("./pointTrack");
const pointtrackRecord = require("./pointtrackrecord");
const poolManagement = require("./pool");
const eventsManagement = require("./events");
const userParking = require("./userParking");
const minutesMeeting = require("./minutesMeeting");
const balanceSheet = require("./balanceSheet");
const incomeExpense = require("./incomeExpense");
const liabilities = require("./liability");

const outPersonsManagement = require("./outPersons");

const visitorRoleController = require("./visitorRole");

const subTerminologyController = require("./subterminology");

const employeeDesignation = require("./employeeDesignation");

const messageController = require("./message");

const checklistCategoryController = require("./checklistCategory");

const subChecklistCategoryController = require("./checklistSubCategory");

const adminAccess = require("./adminAccessControl");

const checklistTitleController = require("./checklistTitle");

const checkListController = require("./checklist");

const checkListSubmitController = require("./checklistsubmit");

const employeeTrackingController = require("./employeeTracking");

const notificationController = require("./notification");

const visitorCategoryController = require("./visitorCategory");
const visitorParkingBookingController = require("./visitorParkingBooking");
const leaveBalanceController = require("./leaveBalance");
const paymentGatewayController = require("./paymentGateway");
const hrController = require("./hr");
const holidayController = require("./holiday");
const changeAddressFormController = require("./changeaddress");
const debitCreditController = require("./debitCredit");

/****************** SHIFT MEETING DSCS********************/

const shiftMeetingDcsController = require("./shiftmetingDcs");
const shopRentalInvController = require("./shopRentalInvoice");
const waterMeterReadingController = require("./meterReading");
const residentAdvanceController = require("./residentAdvance");
const paymentVoucherController = require("./paymentVoucher");
const bankAccountController = require("./bankAccount");
const chargeSetupController = require("./chargeSetupConfig");
const dooraccessController = require("./doorAccess");
const voucherAllocationController = require("./voucherAllocation");
const taskController = require("./task");
const EbillingController = require("./ebilling");
const ticketCommentsController = require("./ticketComments");
const taskCommentsController = require("./taskComments");
const doorAccess = require("./doorlist");


const webLocationQr = require ("./webLocationQr")

const webTicket = require ("./webTicket")

apiRouter.use("/taskComments", taskCommentsController);
apiRouter.use("/ticketComments", ticketCommentsController);

apiRouter.use("/ebilling", EbillingController);
apiRouter.use("/task", taskController);
apiRouter.use("/voucher_allocation", voucherAllocationController);
apiRouter.use("/door_access", dooraccessController);

apiRouter.use("/chargesetup", chargeSetupController);
apiRouter.use("/bankaccount", bankAccountController);

apiRouter.use("/paymentvoucher", paymentVoucherController);

apiRouter.use("/residentAdvance", residentAdvanceController);

apiRouter.use("/meter_reading", waterMeterReadingController);

apiRouter.use("/auth", authController);
apiRouter.use("/apartment", apartmentController);
apiRouter.use("/user", userManagementController);
apiRouter.use("/role", roleController);
apiRouter.use("/community", communityController);
apiRouter.use("/usertype", userTypeController);
apiRouter.use("/emergencycontact", emergencycontactController);
apiRouter.use("/importantcontact", importantController);
apiRouter.use("/terminology", terminologyController);
apiRouter.use("/housetype", houseTypeController);
apiRouter.use("/regularvisitors", regularVisitorsController);
apiRouter.use("/language", languageController);
apiRouter.use("/visitors", visitorsController);
apiRouter.use("/upload", uploadController);
apiRouter.use("/flatmanagement", flatManagementController);
apiRouter.use("/fcm", fcmController);
apiRouter.use("/communitytype", communityTypeController);
apiRouter.use("/employee", employeeManagementController);
apiRouter.use("/parking", parkingController);
apiRouter.use("/visitortype", visitorTypecontroller);
apiRouter.use("/dropdown", dropDownController);
apiRouter.use("/communitygate", communityGateController);
apiRouter.use("/notice", noticeController);
apiRouter.use("/ticket", ticketController);
apiRouter.use("/vendor", vendorManagementController);
apiRouter.use("/vehicle", vehicleManagementController);
apiRouter.use("/pet", petManagementController);
apiRouter.use("/amenity", amenityManagementController);
apiRouter.use("/banner", bannerController);
apiRouter.use("/category", categoryController);
apiRouter.use("/bill", billController);
apiRouter.use("/billcategory", billCategoryController);
apiRouter.use("/userad", advertisementController);
apiRouter.use("/committee", committeController);
apiRouter.use("/meeting", meetingController);
apiRouter.use("/assetcategory", assetCategoriesController);
apiRouter.use("/location", communityLocationController);
apiRouter.use("/asset", assetManagementController);
apiRouter.use("/assetservice", assetServicesController);
apiRouter.use("/inventory", inventoryController);
apiRouter.use("/securitymanagement", securityManagementController);
apiRouter.use("/foldermanagement", folderManagementController);
apiRouter.use("/propertymanagement", propertyManagementController);
apiRouter.use("/homemaintanence", homeMaintanenceController);
apiRouter.use("/budget", budgetController);
apiRouter.use("/budgetaccount", budgetAccountController);
apiRouter.use("/purchasemanagement", purchaseManagementController);
apiRouter.use("/expencemanagement", expenceManagementcontroller);
apiRouter.use("/invoicemanagement", invoiceManagementController);
apiRouter.use("/taxfiling", taxFilingController);
apiRouter.use("/invoice", invoiceController);
apiRouter.use("/account", accountsController);
apiRouter.use("/attendance", attendanceController);
apiRouter.use("/dashboard", dashboardController);
apiRouter.use("/superadmin", superAdminController);
apiRouter.use("/inventorytrack", inventoryTrackingController);
apiRouter.use("/currency", currencyController);
apiRouter.use("/shoppingtype", shoppingTypeController);
apiRouter.use("/subshoppingtype", subShoppingTypeController);
apiRouter.use("/userProfile", userProfileController);
apiRouter.use("/nearbycat", nearByCategoryController);
apiRouter.use("/nearbysubcat", nearBySubCategoryController);
apiRouter.use("/nearbyplace", nearByPlaceController);
apiRouter.use("/alertcat", alertCategoryController);
apiRouter.use("/alertsubcat", alertSubCategoryController);
apiRouter.use("/securityalert", securityAlertController);
apiRouter.use("/access", accessController);
apiRouter.use("/newenquiry", newEnquiryController);
apiRouter.use("/story", userStoryController);

// for client site
apiRouter.use("/clientsite", clientSiteController);
apiRouter.use("/pointtracking", pointtrack);
apiRouter.use("/pointrecord", pointtrackRecord);

//for pool
apiRouter.use("/pool", poolManagement);

apiRouter.use("/events", eventsManagement);
apiRouter.use("/userparking", userParking);

// for minutes meeting
apiRouter.use("/minutesmeeting", minutesMeeting);

apiRouter.use("/balancesheet", balanceSheet);

apiRouter.use("/expense", incomeExpense);

apiRouter.use("/liability", liabilities);

apiRouter.use("/outPersons", outPersonsManagement);

apiRouter.use("/visitorRole", visitorRoleController);

apiRouter.use("/subterminology", subTerminologyController);

apiRouter.use("/employeeDesignation", employeeDesignation);

apiRouter.use("/message", messageController);

apiRouter.use("/notification", notificationController);

// checklist

apiRouter.use("/checklistCategory", checklistCategoryController);
apiRouter.use("/subChecklistCategory", subChecklistCategoryController);
apiRouter.use("/checklistTitle", checklistTitleController);
apiRouter.use("/checklist", checkListController);
apiRouter.use("/checklistSubmit", checkListSubmitController);

apiRouter.use("/adminaccess", adminAccess);
apiRouter.use("/employeetracking", employeeTrackingController);
apiRouter.use("/visitorcategory", visitorCategoryController);
apiRouter.use("/parkingBooking", visitorParkingBookingController);
apiRouter.use("/leaves", leaveBalanceController);
apiRouter.use("/hr", hrController);
apiRouter.use("/holiday", holidayController);
apiRouter.use("/changeaddress", changeAddressFormController);

//payment

apiRouter.use("/payment", paymentGatewayController);

// dcs

apiRouter.use("/shiftmeetingDcs", shiftMeetingDcsController);
apiRouter.use("/debit_credit", debitCreditController);
apiRouter.use("/shop_inv", shopRentalInvController);



// door access

apiRouter.use("/dooraccess", doorAccess);

apiRouter.use("/web_locationqr",webLocationQr)

apiRouter.use ("/web_ticket",webTicket)

module.exports = apiRouter;
