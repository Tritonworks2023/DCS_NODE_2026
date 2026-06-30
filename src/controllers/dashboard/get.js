const {
  invoiceModel,
  billModel,
  userMangemnetModel,
  employeeManagementModel,
  billCategoriesModel,
  inventoryModel,
  purchaseModel,
  budgetModel,
  budgetAccountsModel,
} = require("../../model");
const billcategoriesModel = require("../../model/billcategories.model");
const user_managementModel = require("../../model/user_management.model");
const {
  dashBoardService,
  accessContrlService,
  accountService,
} = require("../../services/index");
const utils = require("../../utils/index");

const dashboardCount = async (req, res, next) => {
  try {
    const data = await dashBoardService.dashboardCount(
      req.query.community_id,
      req.query.fromDate,
      req.query.toDate
    );

    const income = await accountService.dashBoardList(
      req.query.community_id,
      req.query.fromDate,
      req.query.toDate
    );

    (income.totalIncome = income.IncomePaid + income.PaidUsingInvoice),
      (income.totalExpense = income.ExensePaid),
      (data.income = income);

    // calaculate profit and loss using income and expense

    const profitLoss = await utils.profitLossCalculator(
      income.totalIncome,
      income.totalExpense
    );

    income.profitLoss = profitLoss;

    return res.json({
      Status: "Success",
      Message: utils.successMsg.DATA_RETRIVED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

const getfullinvoice = async (req, res, next) => {
  try {
    const communityId = req.params.id;
    const { fromDate, toDate } = req.query;

    let dateFilter = {}; // Default: no date filter

    if (fromDate && toDate) {
      const from = new Date(fromDate);
      const to = new Date(toDate);

      if (!isNaN(from.getTime()) && !isNaN(to.getTime())) {
        dateFilter = {
          createdAt: { $gte: from, $lte: to },
        };
      }
    }

    const invoices = await invoiceModel
      .find({
        community_id: communityId,
        ...dateFilter,
      })
      .lean();

    const bills = await billModel
      .find({
        community_id: communityId,
        ...dateFilter,
      })
      .lean();

    const invoice_pending = invoices.filter((i) => i.status === "Not Paid");
    const invoice_received = invoices.filter((i) => i.status === "Paid");

    const bill_pending = bills.filter((b) => b.status === "Not Paid");
    const bill_received = bills.filter((b) => b.status === "Paid");

    const pending_count = invoice_pending.length + bill_pending.length;
    const pending_amount =
      invoice_pending.reduce((sum, i) => sum + (i.total_amount || 0), 0) +
      bill_pending.reduce((sum, b) => sum + (b.amount || 0), 0);

    const received_count = invoice_received.length + bill_received.length;
    const received_amount =
      invoice_received.reduce((sum, i) => sum + (i.total_amount || 0), 0) +
      bill_received.reduce((sum, b) => sum + (b.payment_amount || 0), 0);

    // ----------- Build invoice_received_list -------------
    const userIds = invoice_received.map((i) => i.user_id);
    const billUserIds = bill_received.map((b) => b.user_id);

    const allUserIds = [...new Set([...userIds, ...billUserIds])];

    const users = await userMangemnetModel
      .find({
        _id: { $in: allUserIds },
      })
      .lean();

    const employees = await employeeManagementModel
      .find({
        _id: { $in: allUserIds },
      })
      .lean();

    const billCategories = await billCategoriesModel.find({}).lean();

    const getUserInfo = (user_id) => {
      const user = users.find((u) => String(u._id) === String(user_id));
      if (user)
        return {
          name: user.resident_name,
          phone: user.resident_contact_no,
          country_code: user.country_code,
        };

      const staff = employees.find((e) => String(e._id) === String(user_id));
      if (staff)
        return {
          name: staff.staff_name,
          phone: staff.phone_number,
          country_code: staff.country_code,
        };

      return { name: "-", phone: "-", country_code: "-" };
    };

    const invoiceReceivedList = invoice_received.map((inv) => {
      const userInfo = getUserInfo(inv.user_id);
      return {
        name: userInfo.name,
        phone: userInfo.phone,
        country_code: userInfo.country_code,
        category: inv.template_name,
        amount: inv.total_amount,
        date: inv.createdAt,
      };
    });

    const billReceivedList = bill_received.map((bill) => {
      const userInfo = getUserInfo(bill.user_id);
      const category = billCategories.find(
        (c) => String(c._id) === String(bill.bill_type_id)
      );
      return {
        name: bill.first_name + (bill.last_name ? " " + bill.last_name : ""),
        phone: bill.phone_number,
        country_code: bill.country_code,
        category: category?.type || "-",
        amount: bill.payment_amount || 0,
        date: bill.createdAt,
      };
    });

    const fullReceivedList = [...invoiceReceivedList, ...billReceivedList];

    // Final Response
    return res.json({
      Status: "Success",
      Message: utils.successMsg.DATA_RETRIVED_SUCCESSFULLY,
      Code: 200,
      Data: {
        pending: {
          Total_count: pending_count,
          Total_amount: pending_amount,
        },
        received: {
          Total_count: received_count,
          Total_amount: received_amount,
        },
        invoice_received_list: fullReceivedList,
      },
    });
  } catch (error) {
    console.error("getFullInvoiceSummary Error:", error);
    next(error);
  }
};

const invoicePending = async (req, res, next) => {
  try {
    const communityId = req.params.id;
    const { status, fromDate, toDate, name } = req.query;

    let dateFilter = {};
    if (fromDate && toDate) {
      const from = new Date(fromDate);
      const to = new Date(toDate);
      if (!isNaN(from.getTime()) && !isNaN(to.getTime())) {
        dateFilter.createdAt = { $gte: from, $lte: to };
      }
    }

    const statusFilter = status ? { status } : {};

    // Fetch invoices
    const invoices = await invoiceModel
      .find({
        community_id: communityId,
        ...statusFilter,
        ...dateFilter,
      })
      .lean();

    // Fetch bills
    const bills = await billModel
      .find({
        community_id: communityId,
        ...statusFilter,
        ...dateFilter,
      })
      .lean();

    const userIds = [
      ...invoices.map((i) => i.user_id),
      ...bills.map((b) => b.user_id),
    ];

    const users = await userMangemnetModel
      .find({
        _id: { $in: userIds },
      })
      .lean();

    const employees = await employeeManagementModel
      .find({
        _id: { $in: userIds },
      })
      .lean();

    const billTypeIds = bills.map((b) => b.bill_type_id);
    const billTypes = await billcategoriesModel
      .find({
        _id: { $in: billTypeIds },
      })
      .lean();

    const getUserInfo = (user_id) => {
      const user = users.find((u) => String(u._id) === String(user_id));
      if (user)
        return {
          name: user.resident_name,
          phone: user.resident_contact_no,
          country_code: user.country_code,
        };

      const staff = employees.find((e) => String(e._id) === String(user_id));
      if (staff)
        return {
          name: staff.staff_name,
          phone: staff.phone_number,
          country_code: staff.country_code,
        };

      return { name: "-", phone: "-", country_code: "-" };
    };

    let responseList = [];

    // Map invoices
    for (const inv of invoices) {
      const userInfo = getUserInfo(inv.user_id);
      responseList.push({
        name: userInfo.name,
        phone: userInfo.phone,
        country_code: userInfo.country_code,
        status: inv.status,
        category: inv.template_name,
        amount: inv.total_amount,
        date: inv.createdAt,
      });
    }

    // Map bills
    for (const bill of bills) {
      const userInfo = getUserInfo(bill.user_id);
      const billType = billTypes.find(
        (bc) => String(bc._id) === String(bill.bill_type_id)
      );
      responseList.push({
        name: userInfo.name,
        phone: userInfo.phone,
        country_code: userInfo.country_code,
        status: bill.status,
        category: billType?.type || "-",
        amount: bill.amount || bill.payment_amount || 0,
        date: bill.createdAt,
      });
    }

    // Optional name filter
    if (name) {
      const nameRegex = new RegExp(name, "i");
      responseList = responseList.filter((i) => nameRegex.test(i.name));
    }

    // Group by name+phone
    const groupedByName = {};
    for (const item of responseList) {
      const key = item.name + "|" + item.phone;
      if (!groupedByName[key]) {
        groupedByName[key] = {
          name: item.name,
          phone: item.phone,
          country_code: item.country_code,
          paid_amount: 0,
          not_paid_amount: 0,
          records: [],
        };
      }
      groupedByName[key].records.push({
        status: item.status,
        category: item.category,
        amount: item.amount,
        date: item.date,
      });

      if (String(item.status).toLowerCase() === "paid") {
        groupedByName[key].paid_amount += item.amount || 0;
      } else {
        groupedByName[key].not_paid_amount += item.amount || 0;
      }
    }

    const finalList = Object.values(groupedByName);

    return res.json({
      Status: "Success",
      Code: 200,
      Data: finalList,
    });
  } catch (error) {
    console.log("error", error);
    console.error("invoicePending Error:", error);
    next(error);
  }
};

const paymentAging = async (req, res, next) => {
  try {
    const communityId = req.params.id;
    const { days } = req.query;

    const filterDays = parseInt(days || "30"); // default to 30 days
    const now = new Date();
    const fromDate = new Date(now.getTime() - filterDays * 24 * 60 * 60 * 1000); // N days ago

    // Fetch invoices where status = Not Paid and due_date <= dueBeforeDate
    const invoices = await invoiceModel
      .find({
        community_id: communityId,
        status: "Not Paid",
        due_date: { $gte: fromDate, $lte: now },
      })
      .lean();

    const bills = await billModel
      .find({
        community_id: communityId,
        status: "Not Paid",
        due_date: { $gte: fromDate, $lte: now },
      })
      .lean();

    const userIds = [
      ...invoices.map((i) => i.user_id),
      ...bills.map((b) => b.user_id),
    ];

    const users = await userMangemnetModel
      .find({ _id: { $in: userIds } })
      .lean();
    const employees = await employeeManagementModel
      .find({ _id: { $in: userIds } })
      .lean();

    const getUserInfo = (user_id) => {
      const user = users.find((u) => String(u._id) === String(user_id));
      if (user)
        return { name: user.resident_name, phone: user.resident_contact_no };

      const staff = employees.find((e) => String(e._id) === String(user_id));
      if (staff) return { name: staff.staff_name, phone: staff.phone_number };

      return { name: "-", phone: "-" };
    };

    const results = [];

    for (const inv of invoices) {
      const user = getUserInfo(inv.user_id);
      results.push({
        name: user.name,
        phone: user.phone,
        due_date: inv.due_date,
        amount: inv.total_amount || 0,
        source: "invoice",
      });
    }

    for (const bill of bills) {
      const user = getUserInfo(bill.user_id);
      results.push({
        name: user.name,
        phone: user.phone,
        due_date: bill.due_date,
        amount: bill.amount || bill.payment_amount || 0,
        source: "bill",
      });
    }

    return res.json({
      Status: "Success",
      Code: 200,

      Data: results,
    });
  } catch (error) {
    console.error("paymentAging Error:", error);
    next(error);
  }
};

// const incomeExpenseSummary = async (req, res, next) => {
//   try {
//     const community_id = req.params.id;
//     const { fromDate, toDate, status } = req.query;

//     const dateFilter = {};
//     if (fromDate && toDate) {
//       const from = new Date(fromDate);
//       const to = new Date(toDate);
//       if (!isNaN(from.getTime()) && !isNaN(to.getTime())) {
//         dateFilter.createdAt = { $gte: from, $lte: to };
//       }
//     }

//     const statusFilter = status ? { status } : {};

//     // ------------------- INCOME --------------------
//     const invoices = await invoiceModel.find({
//       community_id,
//       ...statusFilter,
//       ...dateFilter,
//     }).lean();

//     const bills = await billModel.find({
//       community_id,
//       ...statusFilter,
//       ...dateFilter,
//     }).lean();

//     const billTypeIds = bills.map(b => b.bill_type_id);
//     const billTypes = await billCategoriesModel.find({
//       _id: { $in: billTypeIds },
//     }).lean();

//     const getBillType = (id) => {
//       return billTypes.find(bc => String(bc._id) === String(id))?.type || "-";
//     };

//     const incomeData = {};
//     const expenseData = {};

//     // Invoice income
//     for (const inv of invoices) {
//       const key = inv.template_name || "-";
//       incomeData[key] = (incomeData[key] || 0) + inv.total_amount;
//     }

//     // Bill income & expense (based on type field)
//     for (const bill of bills) {
//       const category = getBillType(bill.bill_type_id);
//       const amount = bill.payment_amount || bill.amount || 0;

//       if (bill.type === "INCOME") {
//         incomeData[category] = (incomeData[category] || 0) + amount;
//       } else if (bill.type === "EXPENSE") {
//         expenseData[category] = (expenseData[category] || 0) + amount;
//       }
//     }

//     // ------------------- EXPENSE (purchase model) --------------------
//     const purchases = await purchaseModel.find({
//       community_id,
//       ...dateFilter,
//     }).lean();

//     for (const pur of purchases) {
//       const category = pur.requestType || "-";
//       expenseData[category] = (expenseData[category] || 0) + (pur.totalCost || 0);
//     }

//     // ------------------- FORMAT --------------------
//     const formatMap = (obj) =>
//       Object.entries(obj).map(([category, total]) => ({ category, total }));

//     return res.json({
//       Status: "Success",
//       Code: 200,
//       Data: {
//         income: formatMap(incomeData),
//         expenses: formatMap(expenseData),
//       },
//     });
//   } catch (error) {
//     console.error("incomeExpenseSummary Error:", error);
//     next(error);
//   }
// };

const incomeExpenseSummary = async (req, res, next) => {
  try {
    const community_id = req.params.id;
    const { fromDate, toDate, status, month, financial_year } = req.query;

    const dateFilter = {};

    // ✅ Financial Year Filter: year=2024 → Apr 1, 2024 to Mar 31, 2025
    if (financial_year) {
      const fyStart = new Date(`${financial_year}-03-01T00:00:00.000Z`);
      const fyEnd = new Date(
        `${parseInt(financial_year) + 1}-04-31T23:59:59.999Z`
      );
      dateFilter.createdAt = { $gte: fyStart, $lte: fyEnd };
    } else if (month) {
      // Expected month format: "mm-yyyy" (e.g., "06-2025")
      const [mm, yyyy] = month.split("-").map(Number);

      const startOfMonth = new Date(yyyy, mm - 1, 1, 0, 0, 0, 0);
      const endOfMonth = new Date(yyyy, mm, 0, 23, 59, 59, 999);

      dateFilter.createdAt = { $gte: startOfMonth, $lte: endOfMonth };
    }

    // ✅ Monthly Filter (optional)
    else if (month && fromDate) {
      const startOfMonth = new Date(fromDate);
      const endOfMonth = new Date(fromDate);
      endOfMonth.setMonth(startOfMonth.getMonth() + 1);
      endOfMonth.setDate(0);
      endOfMonth.setHours(23, 59, 59, 999);

      dateFilter.createdAt = { $gte: startOfMonth, $lte: endOfMonth };
    }
    // ✅ Date Range Filter (optional)
    else if (fromDate && toDate) {
      const from = new Date(fromDate);
      const to = new Date(toDate);
      dateFilter.createdAt = { $gte: from, $lte: to };
    }

    const statusFilter = status ? { status } : {};

    const invoices = await invoiceModel
      .find({
        community_id,
        ...statusFilter,
        ...dateFilter,
      })
      .lean();

    const bills = await billModel
      .find({
        community_id,
        ...statusFilter,
        ...dateFilter,
      })
      .lean();

    const billTypeIds = bills.map((b) => b.bill_type_id);
    const billTypes = await billCategoriesModel
      .find({
        _id: { $in: billTypeIds },
      })
      .lean();

    const getBillType = (id) =>
      billTypes.find((bc) => String(bc._id) === String(id))?.type || "-";

    const incomeData = {};
    const expenseData = {};

    for (const inv of invoices) {
      const key = inv.template_name || "-";
      incomeData[key] = (incomeData[key] || 0) + inv.total_amount;
    }

    for (const bill of bills) {
      const category = getBillType(bill.bill_type_id);
      const amount = bill.payment_amount || bill.amount || 0;
      if (bill.type === "INCOME") {
        incomeData[category] = (incomeData[category] || 0) + amount;
      } else if (bill.type === "EXPENSE") {
        expenseData[category] = (expenseData[category] || 0) + amount;
      }
    }

    const purchases = await purchaseModel
      .find({
        community_id,
        ...dateFilter,
      })
      .lean();

    for (const pur of purchases) {
      const category = pur.requestType || "-";
      expenseData[category] =
        (expenseData[category] || 0) + (pur.totalCost || 0);
    }

    const formatMap = (obj) =>
      Object.entries(obj).map(([category, total]) => ({ category, total }));

    return res.json({
      Status: "Success",
      Code: 200,
      Data: {
        income: formatMap(incomeData),
        expenses: formatMap(expenseData),
      },
    });
  } catch (error) {
    console.error("incomeExpenseSummary Error:", error);
    next(error);
  }
};

const budgetSummaryByCategory = async (req, res, next) => {
  try {
    const community_id = req.params.id;
    const { fromDate, toDate } = req.query;

    const dateFilter = {};
    if (fromDate && toDate) {
      const from = new Date(fromDate);
      const to = new Date(toDate);
      if (!isNaN(from.getTime()) && !isNaN(to.getTime())) {
        dateFilter.createdAt = { $gte: from, $lte: to };
      }
    }

    // Get all budgets with optional date range
    const budgets = await budgetModel
      .find({
        community_id,
        ...dateFilter,
      })
      .lean();

    const budgetIds = budgets.map((b) => b._id);

    // Get budget expense accounts
    const expenseAccounts = await budgetAccountsModel
      .find({
        community_id,
        budget_id: { $in: budgetIds },
      })
      .lean();

    // Group by budget_category
    const grouped = {};
    for (const budget of budgets) {
      const category = budget.budget_category || "-";
      const relatedAccounts = expenseAccounts.filter(
        (acc) => String(acc.budget_id) === String(budget._id)
      );

      if (!grouped[category]) {
        grouped[category] = [];
      }

      for (const acc of relatedAccounts) {
        grouped[category].push({
          budget_name: budget.budget_name,
          budget_period_type: budget.budget_period_type,
          expance_account: acc.expance_account,
          budget_amount: acc.budget_amount,
          actual_budget: acc.actual_budget,
          variance: acc.variance,
        });
      }
    }

    // Format response
    const result = Object.entries(grouped).map(
      ([budget_category, records]) => ({
        budget_category,
        records,
      })
    );

    return res.json({
      Status: "Success",
      Code: 200,
      Data: result,
    });
  } catch (error) {
    console.error("budgetSummaryByCategory Error:", error);
    next(error);
  }
};

module.exports = {
  dashboardCount,
  getfullinvoice,
  invoicePending,
  paymentAging,
  incomeExpenseSummary,
  budgetSummaryByCategory,
};
