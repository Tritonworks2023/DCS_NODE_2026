const apartmentModel = require("./apartment.model");
const userMangemnetModel = require("./user_management.model");
const roleModel = require("./role.model");
const terminologyModel = require("./terminology.model");
const countryModel = require("./country.model");
const stateModel = require("./state.model");
const cityModel = require("./city.model");
const currencyModel = require("./currency.model");
const languageModel = require("./language.model");
const houseTypeModel = require("./house_type.model");
const communityTypeModel = require("./community_type.model");
const communityManagementModel = require("./community_management.model");
const userTypeModel = require("./usertype.model");
const emergencyContactModel = require("./emergency_contact.model");
const regularVisitorsModel = require("./regular_visitor.model");
const communityGateType = require("./community_gates.model");
const facilityManagementCompanyModel = require("./facility_management_company.model");
const flatManagementModel = require("./flat_management.model");
const documentsModel = require("./documents.model");
const visitorManagementModel = require("./visitor_management.model");
const employeeManagementModel = require("./employee_management.model");
const parkingModel = require("./parking.model");
const visitorTypeModel = require("./visitor_type.model");
const noticeModel = require("./notice.model");
const ticketModel = require("./tickets.model");
const vendorManagementModel = require("./vendor_management.model");
const vehicleManagementModel = require("./vehicle_management.model");
const petManagementModel = require("./pet_management.model");
const amenitiesModel = require("./ameneties.model");
const amenitySlotsSheduleModel = require("./amenity_slot_shedule.model");
const bannerModel = require("./banner.model");
const amenityBookingModel = require("./amenity_booking.model");
const amenityAvailabilityModel = require("./amenity_availability.model");
const categoryModel = require("./categories.model");
const billModel = require("./bill.model");
const billCategoriesModel = require("./billcategories.model");
const advertisementModel = require("./advertisement.model");
const commiteeMembersModel = require("./committee.model");
const meetingModel = require("./meeting.model");
const assetCategoryModel = require("./asset_category.model");
const communityLocationsModel = require("./community_locations.model");
const assetServiceModel = require("./asset_service.model");
const assetManagementModel = require("./asset.model");
const inventoryModel = require("./inventory.model");
const securityManagementModel = require("./security_management.model");
const folderManagementModel = require("./folder_management_model");
const propertyManagementModel = require("./property_management.model");
const homeMaintanenceModel = require("./home_maintanence.model");
const taxSettingsModel = require("./tax_settings.model");
const budgetModel = require("./budget.model");
const budgetAccountsModel = require("./budget_accounts.model");
const purchaseModel = require("./purchase.model");
const expenceManagementModel = require("./expence_management.model");
const invoiceTemplateModel = require("./invoice_tempelate.model");
const notificationsModel = require("./notifications.model");
const taxFilingModel = require("./tax_filing.model");
const invoiceModel = require("./invoice.model");
const attendanceModel = require("./attendance.model");
const assignGateModel = require("./assigngate.model");
const superAdminModel = require("./super_admin.model");
const inventoryTrackingModel = require("./inventory_tracking.model");
const shoppingTypesModel = require("./shopping_types.model");
const subShoppingTypesModel = require("./sub_shopping_type.model");
const userProfileModel = require("./userProfile/user.profile.model");
const nearByCategoryModel = require("./nearByCategory.model");
const nearBySubCategoryModel = require("./nearBySubCategory.model");
const nearByPlaceModel = require("./nearByPlace.model");
const alertCategoryModel = require("./alertCategory.model");
const alertSubCategoryModel = require("./alertSubCategory.model");
const securityAlertModel = require("./securityAlert.model");
const accessControlModel = require("./accessControl.model");
const newEnquiryModel = require("./newEnquiry.model");
const otpModel = require("./otpModel");
const StoryModel = require("./story.model");


// for clientSite
const clientSite = require("./clientSite.model");

const pointtrack = require("./pointtrack.model");

const pointtrackrecord = require("./pointtrackrecord.model");

const importantcontact = require("./importantContacts.model");

const userParkingModel = require("./user_parking.model");

const minutesmeetingModel = require("./minutesmeeting.model");

const balanceSheetModel = require("./balanceSheet.model");

const subtermologyModel = require("./subTerminology.model");

const employeeDesignationModel = require("./employeeDesignation");

// CHECK LIST

const checklistCategoryModel = require("./checklistCategory.model");

const checkListSubCategoryModel = require("./checklistSubCategory.model");

const checklistModel = require("./checklist.model");

const checkListTitleModel = require("./checklist_title_code.model");

const submitCheckListModel = require("./submitCheckList.model");

const manualTypeModel = require("./manualType.model");

const manualModel = require("./manual.model");

const adminAccessControlModel = require("./admin_access_control.model");

const employeeTrackingModel = require("./employeeTracking.model");

const visitorCategoryModel = require("./visitorCategory.model");

//************* DCS MODEL ******************* */

const mapUsersModel = require("./dcs/mapusers.model");

const masterAttendanceModel = require("./attendance_master.model");

const emailModel = require("./email_tickets.model");
const visitorParkingModel = require("./visitor_parking");
const visitorParkingBookingModel = require("./visitor_parking_booking.model");
const leaveBalanceModel = require("./leave_balance.model");
const leaveDetails = require("./leaveDetails.model");
const permissionModel = require("./permission.model");
const billplzCollectionModel = require("./billplz_collection.model");
const holidayModel = require("./holiday.model");
const changeAddressFormModel = require("./change_address.model");
const billplzCallbackModel = require("./billplz_callback.model");
const createPayslipModel = require("./payslip.model");
const transactionCodeModel = require("./transactioncode.model");
const debit_credit_entryModel = require("./credit_debit_entry.model");
const shop_rental_entryModel = require("./shop_rental_invoice_data.model");
const waterMeterReadingModel = require("./meter_reading.model");
const payroll_detailsModel = require("./payroll_details.model");
const resident_advanceModel = require("./resident_advance.model");
const payment_voucherModel = require("./payment_voucher.model");
const supplierTransactionCodeModel = require("./supplier_transaction_code");
const bankAccountModel = require("./bank_account.model");
const bankAccountNumberModel = require("./bank_account_number.model");
const chargeSetupModel = require("./charge_setup_config.model");
const voucherAllocationModel = require("./voucher_allocation.model");
const taskModel = require("./task.model");
const ebillingModel = require("./ebilling.model");
const ticketCommentModel = require("./ticket_comments.model");
const taskCommentModel = require("./task_comments.model");

const WebLocationQr = require("./web_location_qr.model")

module.exports = {
  taskCommentModel,
  ticketCommentModel,
  ebillingModel,
  taskModel,
  voucherAllocationModel,
  chargeSetupModel,
  bankAccountNumberModel,
  bankAccountModel,
  payment_voucherModel,
  resident_advanceModel,
  apartmentModel,
  roleModel,
  communityTypeModel,
  houseTypeModel,
  languageModel,
  currencyModel,
  cityModel,
  stateModel,
  countryModel,
  terminologyModel,
  communityManagementModel,
  userTypeModel,
  emergencyContactModel,
  regularVisitorsModel,
  communityGateType,
  facilityManagementCompanyModel,
  userMangemnetModel,
  flatManagementModel,
  documentsModel,
  visitorManagementModel,
  employeeManagementModel,
  parkingModel,
  visitorTypeModel,
  noticeModel,
  ticketModel,
  vendorManagementModel,
  vehicleManagementModel,
  petManagementModel,
  amenitiesModel,
  amenitySlotsSheduleModel,
  bannerModel,
  amenityBookingModel,
  amenityAvailabilityModel,
  categoryModel,
  billModel,
  billCategoriesModel,
  advertisementModel,
  commiteeMembersModel,
  meetingModel,
  assetCategoryModel,
  communityLocationsModel,
  assetManagementModel,
  assetServiceModel,
  inventoryModel,
  securityManagementModel,
  folderManagementModel,
  propertyManagementModel,
  homeMaintanenceModel,
  taxSettingsModel,
  budgetModel,
  budgetAccountsModel,
  purchaseModel,
  expenceManagementModel,
  invoiceTemplateModel,
  notificationsModel,
  taxFilingModel,
  invoiceModel,
  attendanceModel,
  assignGateModel,
  superAdminModel,
  inventoryTrackingModel,
  shoppingTypesModel,
  subShoppingTypesModel,
  userProfileModel,
  nearByCategoryModel,
  nearBySubCategoryModel,
  nearByPlaceModel,
  alertCategoryModel,
  alertSubCategoryModel,
  securityAlertModel,
  accessControlModel,
  newEnquiryModel,
  otpModel,
  StoryModel,
  clientSite,
  pointtrack,
  pointtrackrecord,
  importantcontact,
  userParkingModel,
  minutesmeetingModel,
  balanceSheetModel,
  subtermologyModel,
  employeeDesignationModel,
  checklistCategoryModel,
  checkListSubCategoryModel,
  manualTypeModel,
  manualModel,
  checklistModel,
  mapUsersModel,
  adminAccessControlModel,
  checkListTitleModel,
  submitCheckListModel,
  employeeTrackingModel,
  masterAttendanceModel,
  emailModel,
  visitorCategoryModel,
  visitorParkingModel,
  visitorParkingBookingModel,
  leaveBalanceModel,
  billplzCollectionModel,
  leaveDetails,
  permissionModel,
  holidayModel,
  changeAddressFormModel,
  billplzCallbackModel,
  createPayslipModel,
  transactionCodeModel,
  debit_credit_entryModel,
  shop_rental_entryModel,
  waterMeterReadingModel,
  payroll_detailsModel,
  supplierTransactionCodeModel,
  WebLocationQr
};
