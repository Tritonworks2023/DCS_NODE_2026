const apartmentService = require("./apartment");
const userManagementService = require("./userManagement");
const roleService = require("./role");
const authService = require("./auth");
const communityService = require("./community");
const userTypeService = require("./usertype");
const terminologyService = require("./terminology");
const emergencyContactService = require("./emergencycontact");
const houseTypeServce = require("./housetype");
const regularVisitorsService = require("./regularvisitors");
const languageService = require("./language");
const communityTypeService = require("./communitytype");
const fmcService = require("./fmc");
const flatManagementService = require("./flatManagement");
const visitorManagementService = require("./visitor");
const uploadService = require("./upload");
const employeeManagementService = require("./employeeManagement");
const parkingService = require("./parking");
const visitorTypeService = require("./visitortype");
const dropDownService = require("./dropdown");
const gateManagementService = require("./gateManagement");
const noticeService = require("./notice");
const ticketservice = require("./ticket");
const vendorManagementService = require("./vendorManagement");
const vehicleManagementService = require("./vehicleManagement");
const petManagementService = require("./petManagement");
const amenityservice = require("./ameneties");
const bannerService = require("./banner");
const categoryService = require("./categories");
const billService = require("./bills");
const billCategoriesService = require("./billcategory");
const advertisementService = require("./advertisement");
const committeeService = require("./committee");
const meetingService = require("./meeting");
const assetCategoriesService = require("./assetCategory");
const communityLocationService = require("./communityLocations");
const assetService = require("./assetService");
const assetsManagementService = require("./assets");
const inventoryService = require("./inventory");
const securityManagementService = require("./securityManagement");
const folderManagementService = require("./folderManagement");
const propertyManagementService = require("./propertManagement");
const homeMaintanenceService = require("./homeMaintanence");
const taxSettingsService = require("./taxSettings");
const budgetService = require("./budget");
const budgeAccountsService = require("./budgetAccounts");
const purchaseManagementService = require("./purchaseManagement");
const expenceManagementService = require("./expenceManagement");
const invoiceTemplateManagement = require("./invoiceManagement");
const taxFilingService = require("./taxFiling");
const invoiceService = require("./invoice");
const accountService = require("./accounts");
const attendanceService = require("./attendance");
const dashBoardService = require("./dashboard");
const superAdminService = require("./superadmin");
const inventoryTrackingService = require("./inventoryTracking");
const currencyService = require("./currency");
const shoppingTypeService = require("./shoppingTypes");
const subShoppingTypeService = require("./subShoppingtype");
const nearByCategoryService = require("./nearByCategory");
const nearBySubCategoryService = require("./nearBySubCategory");
const nearByPlaceService = require("./nearByPlaces");
const alertCategoryService = require("./alertCategory");
const alertSubCategoryService = require("./alertSubCategory");
const securityAlertService = require("./securityAlert");
const accessContrlService = require("./accessControl");
const newEnquiryService = require("./newEnquiry");
const userStoryService = require("./userStrory");
const importantcontact = require("./importantcontact");
const userParkingService = require("./userParking");
const checkListCategoryService = require("./checklistCategory");
const checkListSubCategoryService = require("./checklistSubCategory");
const shiftmeetingDcsService = require("./shiftmeetingDcs");
const adminAccessControlService = require("./adminAccessControl");
const checkListTitleSerivce = require("./checklistTitle");
const checkListService = require("./checklist");
const checkListSubmitService = require("./checklistSubmit");
const employeeTrackingService = require("./employeeTracking");
const notificationService = require("./notification");
const visitorCategoryservice = require("./visitorCategory");
const visitorParkingBookingService = require("./visitorParkingBooking");
const leaveBalanceService = require("./leaveBalance");
const hrService = require("./hr");
const holidayService = require("./holiday");
const changeAddressFormSerivce = require("./changeaddress");
const debitCreditService = require("./debitCredit");
const shoprentalInvoiceService = require("./shopRentalInvoice");
const WaterMeterReadingService = require("./meterReading");
const residentAdvanceService = require("./residentAdvance");
const paymentvoucherService = require("./paymentVoucher");
const bankAccountService = require("./bankAccount");
const chargeSetupservice = require("./chargeSetupConfig");
const voucherAllocationService = require("./voucherAllocation");
const taskService = require("./task");
const ebillingService = require("./ebilling");
const ticketCommentsService = require("./ticketComments");
const taskCommentsService = require("./taskComments");

const doorService = require("./doors")

module.exports = {
  taskCommentsService,
  ticketCommentsService,
  ebillingService,
  taskService,
  voucherAllocationService,
  chargeSetupservice,
  bankAccountService,
  paymentvoucherService,
  residentAdvanceService,
  changeAddressFormSerivce,
  apartmentService,
  userManagementService,
  roleService,
  authService,
  communityService,
  userTypeService,
  terminologyService,
  emergencyContactService,
  houseTypeServce,
  regularVisitorsService,
  languageService,
  communityTypeService,
  fmcService,
  flatManagementService,
  visitorManagementService,
  uploadService,
  employeeManagementService,
  parkingService,
  visitorTypeService,
  dropDownService,
  gateManagementService,
  noticeService,
  ticketservice,
  vendorManagementService,
  vehicleManagementService,
  petManagementService,
  amenityservice,
  bannerService,
  categoryService,
  billService,
  billCategoriesService,
  advertisementService,
  committeeService,
  meetingService,
  assetCategoriesService,
  communityLocationService,
  assetService,
  assetsManagementService,
  inventoryService,
  securityManagementService,
  folderManagementService,
  propertyManagementService,
  homeMaintanenceService,
  taxSettingsService,
  budgetService,
  budgeAccountsService,
  purchaseManagementService,
  expenceManagementService,
  invoiceTemplateManagement,
  taxFilingService,
  invoiceService,
  accountService,
  attendanceService,
  dashBoardService,
  superAdminService,
  inventoryTrackingService,
  currencyService,
  shoppingTypeService,
  subShoppingTypeService,
  nearByCategoryService,
  nearBySubCategoryService,
  nearByPlaceService,
  alertCategoryService,
  alertSubCategoryService,
  securityAlertService,
  accessContrlService,
  newEnquiryService,
  userStoryService,
  importantcontact,
  userParkingService,
  checkListCategoryService,
  checkListSubCategoryService,
  shiftmeetingDcsService,
  adminAccessControlService,
  checkListTitleSerivce,
  checkListService,
  checkListSubmitService,
  employeeTrackingService,
  notificationService,
  visitorCategoryservice,
  visitorParkingBookingService,
  leaveBalanceService,
  hrService,
  holidayService,
  debitCreditService,
  shoprentalInvoiceService,
  WaterMeterReadingService,
  doorService
};
